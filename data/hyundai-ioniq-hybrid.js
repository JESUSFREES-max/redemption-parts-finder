RPF_REGISTER("hyundai|ioniq hybrid", [
{
partId: 'radiator', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Radiator (Engine) — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM)', oemPart: '25310-G2000',
rows: [
{ brand: 'Go-Parts', part: '25310-G2000', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B09LC7CD3W?tag=redemptionm06-20' },
{ brand: 'Hyundai (OEM)', part: '25310-G2000', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/920195339719?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'The engine radiator — the big one in the cooling stack. Hyundai number <b>25310-G2000</b> (DPI 13678). Do not mix it up with the smaller hybrid inverter radiator in the same stack (<b>25308-G2000</b>, DPI 13677) — the numbers are close but they cool different systems and do not interchange. The Go-Parts row is the same radiator Redemption bought for this exact repair. Fits the Hybrid and Plug-In Hybrid; the all-electric Ioniq is a different setup.'
},
{
partId: 'grille-shutter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Grille Shutter / Active Air Flap — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM)', oemPart: '86951-G2050 / 86952-G2050 (flaps) · 86967-G2000 / 86967-G2050 (LH actuator) · 86968-G2000 / 86968-G2050 (RH actuator)',
splitWarning: '<b>PRODUCTION SPLIT — MAY 2018.</b> Check the build date on your driver-door jamb <b>BEFORE</b> you order. Built before 05/2018 → <b>G2000</b> flaps (86951 / 86952) and actuators (86967 LH / 86968 RH). Built 05/2018 or later → <b>G2050</b>. The wrong side of this split does not fit.',
rows: [
{ brand: 'Hyundai (OEM)', part: '86952-G2000EB (RH flap assembly, glossy black — GENUINE Hyundai part, eBay item 305986372612; $142.50 + shipping when checked 2026-12-23)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/305986372612?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Hyundai (OEM)', part: '86951-G2050 (LH flap assembly, 19MY — production 05/2018 and later)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '86968-G2000 (actuator motor, RH — cars built before 05/2018)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '86967-G2000 (actuator motor, LH — cars built before 05/2018)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '86968-G2050 (actuator motor, RH — 19MY, cars built 05/2018 and later)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '86967-G2050 (actuator motor, LH — 19MY, cars built 05/2018 and later)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The active air flap (grille shutter) behind the front bumper — the part behind DTC <b>U100800</b> (lost communication with the radiator shutter / active air flap, the fault De diagnosed on Patrick\'s 2018 Ioniq). <b>CRITICAL: this is NOT one assembly.</b> The shutter is <b>separate LH and RH flaps plus separate LH and RH actuator motors</b> — confirm which side is faulty AND the car\'s build date before ordering; there is a production split at <b>05/2018</b>. LH flap assemblies: <b>86951-G2100</b> (production 11/2016–09/2019), <b>86951-G2050</b> (19MY, 05/2018+), <b>86951-G2150</b> (06/2018+), <b>86951-G2000-CR</b> (chrome — $259.39 HyundaiPartsDeal), <b>86951-G2000-EB</b> (glossy black — $305.75 HyundaiPartsDeal). RH flap: <b>86952-G2050</b> (the genuine glossy-black RH flap 86952-G2000EB is the eBay row above). Actuator motors: <b>86968-G2000</b> RH — $214.80, <b>86967-G2000</b> LH — $214.07 (HyundaiPartsDeal; those are part prices — shipping is added at checkout). <b>⚠️ THE ACTUATORS SPLIT AT 05/2018 TOO — check the build date on the driver-door jamb before you order one.</b> Cars built <b>before 05/2018</b> take the G2000 motors above. Cars built <b>05/2018 and later</b> (19MY) take different motors: <b>86967-G2050</b> LH — $214.07, <b>86968-G2050</b> RH — $209.66 (HyundaiPartsDeal, part prices, shipping at checkout). Neither number supersedes the other — the build date is what decides, and ordering the wrong side of this split gets you a motor that does not fit your car. One cheaper route for the early LH motor: CRDI.online sells the new genuine <b>86967-G2000</b> at $50.84 — that is the part price only; shipping is quoted at their checkout, so the delivered total is unverified until then. Both actuators share ground <b>GE01</b> behind the left front bumper; power comes from the MEMORY 2 10A (hot always) and MODULE 4 10A (hot in run/start) fuses — check fuses, ground and the connector for a broken wire before condemning a motor (a documented field case was a broken wire inside the connector, no voltage on the pink wire). Add dielectric grease to the connector when reassembling.'
},
{
partId: 'inverter-radiator', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Hybrid Inverter Radiator — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM)', oemPart: '25308-G2000',
rows: [
{ brand: 'Cooling Direct', part: '25308-G2000', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0861W3P2X?tag=redemptionm06-20' },
{ brand: 'Hyundai (OEM)', part: '25308-G2000', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/198609190100?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'The separate, smaller radiator that cools the hybrid inverter and drive motor. It runs on its own coolant circuit with its own electric pump — separate from the engine cooling system. Hyundai number <b>25308-G2000</b> (DPI 13677, PartsLink HY3011100). Do not flip it with the engine radiator (25310-G2000 / DPI 13678). After the swap, the inverter circuit has to be bled with a scan tool running the electric pump — it will not bleed by hand.'
},
{
partId: 'ac-condenser', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'A/C Condenser — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM)', oemPart: '97606-G2000',
rows: [
{ brand: 'CSF', part: '10916 (each)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FHyundai%2FIoniq%2FCSF%2FA-fs-C_Condenser%2F2018%2FHybrid_SE%2F4_Cyl_1-dot-6L%2FCSF10916.html' }, 
{ brand: 'GPD', part: '30102C (each)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FHyundai%2FIoniq%2FGPD%2FA-fs-C_Condenser%2F2018%2FHybrid_SE%2F4_Cyl_1-dot-6L%2FGPD30102C.html' }, 
{ brand: 'TYC', part: '30102', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'TYC', part: '30102', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Hyundai number <b>97606-G2000</b>. The receiver-drier is built into this condenser — there is no separate drier to buy. The pick is the <b>TYC 30102</b> (about $52 through the parts catalogs). No verified Amazon or eBay listing for it when this entry was built, so the slots show <b>No Listing Yet</b> instead of a link. Two job notes: this car takes R-134a (600 g), and the high-voltage electric A/C compressor uses <b>POE oil, not PAG</b> — the wrong oil can damage it. The hybrid service plug comes out and the car sits 5 minutes before condenser or inverter work.'
},
{
partId: 'radiator-core-support', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Radiator Core Support — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM)', oemPart: '64101-G2000',
rows: [
{ brand: 'Sherman', part: 'HYIONI17-49AQ-0 (each)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FHyundai%2FIoniq%2FSherman%2FRadiator_Support%2F2018%2FSHMHYIONI1749AQ0.html' }, 
{ brand: 'Hyundai (OEM)', part: '64101-G2000', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/920006767513?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'JZPARTFIT', part: '64101-G2000', price: '—', where: 'Amazon', nolisting: true }
],
companion: 'The front panel the whole cooling stack bolts to (PartsLink HY1225216). Hyundai number <b>64101-G2000</b> — buy the CAPA-certified panel. It is a big, fragile piece and ships by freight, so compare the delivered price, not just the part price. The grey Amazon slot is the JZPARTFIT panel Redemption bought on Amazon for this exact repair; its listing could not be re-verified for the catalog, so the slot shows <b>No Listing Yet</b> rather than guess at a link.'
},
{
partId: 'cooling-fan', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Cooling Fan Assembly — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM)', oemPart: '25380-G2000',
rows: [
{ brand: 'AISIN', part: 'CFMAZ-00077 (each)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FHyundai%2FIoniq%2FAISIN%2FCooling_Fan_Assembly%2F2018%2FHybrid_SE%2F4_Cyl_1-dot-6L%2FASCCFMAZ00077.html' }, 
{ brand: 'TYC', part: '624770', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'TYC', part: '624770', price: '—', where: 'eBay', nolisting: true }
],
companion: 'One fan assembly cools the whole stack — engine radiator, inverter radiator and A/C condenser. Hyundai number <b>25380-G2000</b>; the pick is the <b>TYC 624770</b>, fan control module included. No verified Amazon or eBay listing when this entry was built, so the slots show <b>No Listing Yet</b>. Fits the Hybrid and Plug-In Hybrid only — the all-electric Ioniq takes a different fan.'
},
{
partId: 'upper-radiator-hose', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Radiator Hose — Upper — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM)', oemPart: '25414-G2300',
rows: [
{ brand: 'Gates', part: '51976', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '25414-G2300', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/920195339724?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Gates', part: '51976', price: '—', where: 'Amazon', nolisting: true }
],
companion: 'Watch the number: on US cars the upper hose is <b>25414-G2300</b> — not the 25414-G2000 some catalogs list (that hose only fits the first few weeks of Korean production and never reached US cars). The Gates number is <b>51976</b> in US catalogs (Gates\' European numbering for the same hose is 05-5286), from Gates application data for the Ioniq. No verified Amazon listing for it, so that slot shows <b>No Listing Yet</b>. <b>Amazon re-check 2026-12-14:</b> hunted again via the proven route (web-search ASIN discovery, CamelCamelCamel, mirror catalogs) — still no genuine listing; this grey slot is verified, not unsearched.'
},
{
partId: 'lower-radiator-hose', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Radiator Hose — Lower — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM)', oemPart: '25415-G2000',
rows: [
{ brand: 'Gates', part: '05-5261', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Gates', part: '05-5261', price: '—', where: 'Amazon', nolisting: true }
],
companion: 'Hyundai number <b>25415-G2000</b>; the Gates number is <b>05-5261</b>, from Gates application data for the Ioniq. No verified Amazon listing for it, so that slot shows <b>No Listing Yet</b>.'
},
{
partId: 'inverter-coolant-hoses', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2020,
title: 'Inverter Coolant Hoses — 2017–2020 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM)', oemPart: '25443-G2100 / 25443-G2900',
rows: [
{ brand: 'Hyundai (OEM)', part: '25443-G2100', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '25443-G2100', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '25443-G2900', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '25443-G2900', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The two molded hoses on the hybrid inverter coolant circuit: <b>25443-G2100</b> and <b>25443-G2900</b>, read off Hyundai\'s own inverter-cooling parts diagram. <b>Confirm both numbers against your VIN before ordering</b> — the numbers were verified on the 2020 diagram, and inverter hose numbers changed during production. Neither Amazon nor eBay carries them, so the slots show <b>No Listing Yet</b> — for now they are dealer-catalog parts.'
},
{
partId: 'electrical-connector', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2018, y1: 2018,
title: 'Connector Housing — TE GET .64, 18-Position — 2018 Hyundai Ioniq Hybrid',
oemBrand: 'TE Connectivity', oemPart: '2203663-5',
rows: [
{ brand: 'TE Connectivity', part: '2203663-5', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'TE Connectivity', part: '2203663-5', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The sealed 18-position plug housing identified on this car\'s front-end harness: TE Connectivity GET .64 housing <b>2203663-5</b> — the number is stamped on the housing itself. It takes GET .64 terminals: <b>1393367-1</b> (24–22 AWG) and <b>1393366-1</b> (20–18 AWG). A trap from a real repair: TE Generation Y 0.64 terminals look identical but have a different lock-to-tip length and will <b>not</b> seat in this housing. On the car this was identified on, only 7 of the 18 cavities carry wires; the empty ones take sealed plugs. The genuine TE housing is sold by electronics distributors (DigiKey, Newark) — Amazon and eBay do not carry it, so the slots show <b>No Listing Yet</b>.'
},
{
partId: 'coolant-antifreeze', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Coolant / Antifreeze — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (spec)', oemPart: 'Phosphate-based EG, 45–50% mix',
rows: [
{ brand: 'Zerex', part: '910236', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0G3C8KL1J?tag=redemptionm06-20' }
],
companion: 'Both circuits — engine and hybrid inverter — take the same coolant: a phosphate-based (P-HOAT) ethylene-glycol coolant made for Asian vehicles. Factory spec is a 45–50% antifreeze mix, and the two systems hold about 10.45 quarts of mixed coolant in total (engine 7.07 qt, inverter 3.38 qt). The row above is the exact jug Redemption buys for this job: <b>Zerex Asian Vehicle Blue Concentrate (910236)</b>. It is a <b>concentrate</b> — mix it 50/50 with distilled water before it goes in; one gallon makes two gallons of ready coolant. Do not substitute orange OAT (Dex-Cool type) coolant. The inverter circuit needs a scan tool to run its electric pump for bleeding.'
},
{
partId: 'oil-filter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oil Filter — 2017–2022 Hyundai Ioniq Hybrid (1.6L GDI)',
oemBrand: 'Hyundai (OEM)', oemPart: '26300-35505',
rows: [
{ brand: 'FRAM', part: 'PH9688', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B07BCFMXFN?tag=redemptionm06-20' },
{ brand: 'Hyundai (OEM)', part: '26300-35505', price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B077W4K176?tag=redemptionm06-20' },
{ brand: 'WIX', part: '51334', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/406487077225?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Spin-on filter. WIX\'s catalog data for the Ioniq 1.6L lists the OE number 26300-35503 — the chain runs -35503 / -35504 / current <b>26300-35505</b>. Same filter family as the Tucson / Sonata in this catalog. <b>Warning:</b> the shorter 26300-0250x can (WIX 51358) threads on but is a different, smaller filter — not this car\'s spec. The all-electric Ioniq has no engine oil filter.'
},
{
partId: 'engine-air-filter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Engine Air Filter — 2017–2022 Hyundai Ioniq Hybrid (1.6L GDI)',
oemBrand: 'Hyundai (OEM)', oemPart: '28113-G2700',
rows: [
{ brand: 'Hyundai (OEM)', part: '28113-G2700', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=2017+Hyundai+Ioniq+Hybrid+Engine+Air+Filter+28113-G2700+Hyundai&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'K&N', part: '33-3077', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/sch/i.html?_nkw=2017+Hyundai+Ioniq+Hybrid+Engine+Air+Filter+33-3077+K%26N&mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Panel filter, Hyundai <b>28113-G2700</b> — WIX and Baldwin catalog data both list this OE number for the Ioniq. The number most listings shout, 28113-G2100, is the <b>Kia</b> number for the identical element (the Kia Niro twin) — same part, but the Hyundai number is G2700. 28113-F2000 (Elantra/Kona) does NOT fit this car. The K&N row is their washable performance panel for this air box.'
},
{
partId: 'cabin-air-filter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Cabin Air Filter — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM)', oemPart: '97133-G2000',
rows: [
{ brand: 'Hyundai (OEM)', part: '97133-G2000', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/267216639658?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'WIX', part: 'WP2064', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/128235334532?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'FRAM', part: 'CF10889', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/187148547741?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' }
],
companion: 'Hyundai <b>97133-G2000</b> — WIX\'s catalog data lists this OE number for the Ioniq against their WP2064, and Bosch\'s catalog cross pairs it with the FRAM row shown. <b>Warning:</b> 97133-F2100 / F2200 is a different, later housing (Tucson/Kona) that some listings merge in — it does not fit the 2017–2022 Ioniq.'
},
{
partId: 'fuses-relays', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2018, y1: 2018,
title: 'Fuse Assortment (Micro2 / ATR, Long-Leg) — 2018 Hyundai Ioniq Hybrid (Road&Lord 100-pc Kit — De\'s Personal Pick)',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Micro2 (ATR) long-leg blade fuses — Hyundai 18790-05260 family',
rows: [
{ brand: 'Road&Lord', part: '100-pc Micro2 Fuse Kit A05M2CF20ARL', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B0D5HB924Q?tag=redemptionm06-20' },
{ brand: 'Road&Lord', part: '100-pc Micro2 Fuse Kit A05M2CF20ARL', price: '—', where: 'eBay', nolisting: true }
],
companion: 'This car\'s fuse boxes take <b>Micro2 (ATR) LONG-LEG blade fuses</b> — the Hyundai <b>18790-05260</b> fuse family. The verified assortment is the <b>Road&Lord 100-pc Micro2 kit (A05M2CF20ARL)</b> — the kit De bought himself on 2026-12-08, so both rows carry his Personal Pick badge. <b>WARNING — the trap that bites on this car:</b> cheap mixed fuse kits (the <b>JOREST</b> mixed kit is the known example) are <b>SHORT-leg</b> and contain <b>no true long-leg Micro2 at all</b> — they do not seat or fit this car\'s fuse boxes, whatever the kit\'s cover claims. Check the photo before you buy any assortment: the legs must be the long Micro2 legs, visibly longer than a mini/ATM fuse\'s. Match each fuse\'s amp rating to the fuse-box lid diagram — never fit a higher-rated fuse. Both rows are the same verified Road&Lord kit — Amazon first, then eBay.'
},
// Batch 623: Hyundai Ioniq Hybrid depth — built 2026-12-10.
{
partId: 'fuel', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Fuel — 2017–2022 Hyundai Ioniq Hybrid (87 Min, E15 Max, 11.9 gal)',
oemBrand: 'Hyundai spec', oemPart: 'Unleaded 87 (R+M)/2 or higher, max 15% ethanol — HEV tank 11.9 US gal (45 L)',
rows: [
{ brand: 'Hyundai spec', part: 'Fuel (87 min, no E85)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Fuel (87 min, no E85)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Hyundai owner manuals read: 2017 HEV and 2022 HEV/PHEV (Hyundai Motor America PDFs; 2022 internal AE HEV, PHEV HMA, copyright 2021), plus 2018/2019/2020 genuine manual text where stated. No manual publication code was visible in the extracted PDFs. Bracketed 2017 and 2022, F7-F8 and p.8-7; 2018/2019/2021 fuel pages not individually read. No methanol, no leaded, never E85; TOP TIER detergent gasoline recommended, MMT gasoline not recommended. <b>Trap: the 2022 combined manual lists the Plug-In at 11.4 gal (43 L) — the HEV is 11.9 gal.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'headlight-bulb', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2019,
title: 'Headlight Bulbs — 2017–2019 Hyundai Ioniq Hybrid (H7+HB3 Halogen or D3S HID)',
oemBrand: 'Hyundai (OEM)', oemPart: 'Type A: H7 low + HB3 high, W5W parking; Type B: D3S 35W HID low/high, LED parking; DRL LED',
rows: [
{ brand: 'Torchbeam', part: '9005/HB3 LED T6S (2-pack — HIGH BEAM LED UPGRADE, DE\'S OWN PICK from his cart 2026-12-23 at $9.99 in his Amazon Business cart: LED retrofits are not DOT-approved inside halogen headlight housings and Torchbeam markets these as fog/off-road bulbs; fan-cooled — check dust-cap clearance; a CANbus decoder may be needed if the car flags a bulb-out warning)', dePick: true, price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B0DQPX538C?tag=redemptionm06-20' },
{ brand: 'Mingrui test', part: 'MRH7LEDHUDRTN02 (H7 LED retainer adapter holders, 2-pack — REQUIRED FOR THE H7 LED SWAP ON THIS CAR: the factory H7 holder is a special retainer, not a plain twist socket; these adapters let an H7 LED bulb lock in securely — Lasfit TK117 type)', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B0BZPGMQZM?tag=redemptionm06-20' },
{ brand: 'SYLVANIA', part: 'H7XV.BP2 (H7 XtraVision, 2-pack)', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B0031HCR4G?tag=redemptionm06-20' },
{ brand: 'SYLVANIA', part: '9005XV.BP2 (9005 XtraVision, 2-pack)', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B0031HI0HY?tag=redemptionm06-20' },
{ brand: 'Philips', part: '42403C1 (D3S XenStart, single — buy 2 for a matched pair)', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B00F8ANFDQ?tag=redemptionm06-20' },
{ brand: 'Hyundai', part: 'H7/HB3 or D3S', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 and 2019 manual bulb charts p.8-3 read; 2018 bracketed. Turn signal 28/8W and side marker W5W 5W both types. <b>Wattage conflict disclosed: 2019 (and 2022) print H7 55W / HB3 60W; the 2017 extraction prints them transposed — bulb types H7+HB3 are the settled point.</b> Manuals label Type A/B, not trims: separate H7+HB3 bulbs = halogen, D3S unit with LED parking = HID. No fog-lamp bulb in the US charts read. Stocked 2026-12-23 with the verified SYLVANIA / Philips rows above (dated value records in the stocking batch). LED UPGRADE (2026-12-23): the high-beam LED is DE\'S OWN PICK — the Torchbeam 9005/HB3 LED pair in the purple row, picked by De himself from his cart; purple means his pick, and gold comes only after he has bought, installed and proved it. H7 LOW-BEAM LED: De has not picked one yet — that pick is OPEN, and no crew-chosen substitute is stocked in its place; the stock SYLVANIA H7 halogen row below stands until he picks. H7 LED SWAP CAVEAT: on this car the H7 LED swap needs the Hyundai/Kia retainer adapter (~$10) — the factory holder is not a plain twist socket. Detail (2017–2020): the H7 low-beam halogen is held by a special factory retainer/adapter holder, so a standard aftermarket H7 LED (including De\'s Surgephoenix pick) needs the Hyundai/Kia H7 retainer adapter (Lasfit TK117 type, ~$10/pair) to lock in securely, or a bulb with the adapter integrated (e.g. Lasfit Pro-HK5). The H7 electrical connector itself is standard. Fog lamps on this car are a factory LED unit with no replaceable bulb (2018 owner\'s manual bulb table), so there is no fog-bulb row. D3S HID cars: no quality-brand D3S LED is sold at a tracked store (GTR/Morimoto/Diode Dynamics D3S bulbs are HID, not LED; the one genuine D3S LED, Lucas Lighting H2L-D3/8S ~$299.95, sells only through specialty retailers) — the Philips D3S HID row below stays the D3S answer.'
},
{
partId: 'headlight-bulb', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2022, y1: 2022,
title: 'Headlight Bulbs — 2022 Hyundai Ioniq Hybrid (H7+HB3 Halogen or LED, NO D3S)',
oemBrand: 'Hyundai (OEM)', oemPart: 'Type A: H7 55W low + HB3 60W high; Type B: LED low/high, LED parking and side marker; DRL LED',
rows: [
{ brand: 'Torchbeam', part: '9005/HB3 LED T6S (2-pack — HIGH BEAM LED UPGRADE, DE\'S OWN PICK from his cart 2026-12-23 at $9.99 in his Amazon Business cart: LED retrofits are not DOT-approved inside halogen headlight housings and Torchbeam markets these as fog/off-road bulbs; fan-cooled — check dust-cap clearance; a CANbus decoder may be needed if the car flags a bulb-out warning)', dePick: true, price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B0DQPX538C?tag=redemptionm06-20' },
{ brand: 'Mingrui test', part: 'MRH7LEDHUDRTN02 (H7 LED retainer adapter holders, 2-pack — REQUIRED FOR THE H7 LED SWAP ON THIS CAR: the factory H7 holder is a special retainer, not a plain twist socket; these adapters let an H7 LED bulb lock in securely — Lasfit TK117 type)', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B0BZPGMQZM?tag=redemptionm06-20' },
{ brand: 'SYLVANIA', part: 'H7XV.BP2 (H7 XtraVision, 2-pack)', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B0031HCR4G?tag=redemptionm06-20' },
{ brand: 'SYLVANIA', part: '9005XV.BP2 (9005 XtraVision, 2-pack)', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B0031HI0HY?tag=redemptionm06-20' },
{ brand: 'Hyundai', part: 'H7/HB3 or LED assembly', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 manual p.8-3 directly verified. <b>2020-2021 US bulb charts were NOT read this pass, so this entry stays 2022 only</b> — Hyundai 2020 packaging material dates LED headlights to 2020 SEL/Limited, but exact 2020-2021 rows are held. <b>D3S HID is pre-facelift only; and halogen cars still exist in 2022, so facelift does not mean all-LED.</b> Turn signal 28/8W both types. Stocked 2026-12-23 with the verified SYLVANIA rows above (dated value records in the stocking batch). LED UPGRADE (2026-12-23): the high-beam LED is DE\'S OWN PICK — the Torchbeam 9005/HB3 LED pair in the purple row, picked by De himself from his cart; purple means his pick, and gold comes only after he has bought, installed and proved it. H7 LOW-BEAM LED: De has not picked one yet — that pick is OPEN, and no crew-chosen substitute is stocked in its place; the stock SYLVANIA H7 halogen row below stands until he picks. H7 LED SWAP CAVEAT: on this car the H7 LED swap needs the Hyundai/Kia retainer adapter (~$10) — the factory holder is not a plain twist socket. Detail (2017–2020): the H7 low-beam halogen is held by a special factory retainer/adapter holder, so a standard aftermarket H7 LED (including De\'s Surgephoenix pick) needs the Hyundai/Kia H7 retainer adapter (Lasfit TK117 type, ~$10/pair) to lock in securely, or a bulb with the adapter integrated (e.g. Lasfit Pro-HK5). The H7 electrical connector itself is standard. Fog lamps on this car are a factory LED unit with no replaceable bulb, so there is no fog-bulb row.'
},
{
partId: 'exterior-light-bulbs', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2019,
title: 'Exterior + Interior Bulbs — 2017–2019 Hyundai Ioniq Hybrid (Rear Type A/B Chart)',
oemBrand: 'Hyundai (OEM)', oemPart: 'Rear A: P21/5W tail-stop, PY27W turn, W5W tail, W16W backup; Rear B: LED except W16W backup; license W5W',
rows: [
{ brand: 'SYLVANIA', part: '921LED.BP2 (ZEVO 921 White LED, 2-pack)', dePick: true, price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B01CKQP830?tag=redemptionm06-20' },
{ brand: 'Hyundai', part: 'Bulb chart (see companion)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 and 2019 charts pp.8-3/8-4; 2018 bracketed. High-mounted stop LED, mirror repeater LED. <b>Side repeater conflict: 2017 prints W5W, 2019 prints WY5W — match the fitted bulb color.</b> Interior 2017: map W10W or LED, room FESTOON 8W or LED, vanity FESTOON 5W, luggage FESTOON 5W; manuals print no festoon length, so no mm size is claimed. Stocked 2026-12-23: the SYLVANIA ZEVO 921 LED row above is the De\'s Pick LED lead for the backup (W16W) position; other positions on this chart still have no verified specific listing — grey rows.'
},
{
partId: 'exterior-light-bulbs', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2022, y1: 2022,
title: 'Exterior + Interior Bulbs — 2022 Hyundai Ioniq Hybrid (LED Tail Still Takes PY27W)',
oemBrand: 'Hyundai (OEM)', oemPart: 'Rear A: P21/5W, PY27W turn, W5W, W16W backup; Rear B: LED tail-stop but PY27W turn + W16W backup; license W5W',
rows: [
{ brand: 'SYLVANIA', part: '921LED.BP2 (ZEVO 921 White LED, 2-pack)', dePick: true, price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B01CKQP830?tag=redemptionm06-20' },
{ brand: 'Hyundai', part: 'Bulb chart (see companion)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 manual pp.8-3/8-4 only; 2020-2021 charts held (not read). <b>Change from pre-facelift: a 2022 LED-tail car still takes replaceable PY27W rear turn and W16W backup bulbs — the rear lamp is not bulb-free.</b> Interior: map W10W/LED, room FESTOON 8W/LED, vanity FESTOON 5W, luggage FESTOON 10W (2017 was 5W; changeover year unknown, no festoon length printed). Stocked 2026-12-23: the SYLVANIA ZEVO 921 LED row above is the De\'s Pick LED lead for the backup (W16W) position; other positions on this chart still have no verified specific listing — grey rows.'
},
{
partId: 'tire', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Tires — 2017–2022 Hyundai Ioniq Hybrid (195/65R15 or 225/45R17, 36 psi)',
oemBrand: 'Hyundai spec', oemPart: '195/65 R15 on 6.0J x 15, or 225/45 R17 on 7.0J x 17 — 250 kPa (36 psi) front and rear, normal and max load',
rows: [
{ brand: 'Hyundai spec', part: 'Tire size by door label', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Tire size by door label', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017, 2020 and 2022 manuals p.8-5 read; other years bracketed. <b>Trap: 205/55 R16 in the combined manuals is footnoted Plug-In only — never the HEV.</b> Manuals do not map 15 vs 17 inch to trims and print no load index or speed rating for the fitments (a 91H in the text is an explicit sidewall example, not this car spec) — the driver center-pillar label governs. Cold note: plus 3 psi permissible if colder weather is expected soon. No verified specific listing yet — grey rows.'
},
{
partId: 'lug-nuts', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Lug Nuts / Wheel Torque — 2017–2022 Hyundai Ioniq Hybrid (79–94 lbf-ft)',
oemBrand: 'Hyundai spec', oemPart: 'Wheel lug-nut torque 11-13 kgf-m (79-94 lbf-ft, 107-127 N-m)',
rows: [
{ brand: 'Hyundai spec', part: 'Lug torque 79-94 lbf-ft', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'Lug torque 79-94 lbf-ft', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017, 2020 and 2022 manuals p.8-5 (2020 also repeats it pp.6-23/6-25/7-37); other years bracketed. It is a RANGE — pick a value inside it and torque evenly in a star pattern, recheck after the first miles. Lug nut thread and seat part number were not primary-verified this pass, so no buyable nut number is headlined. No verified specific listing yet — grey rows.'
},
{
partId: 'spare-tire', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Spare Tire / Mobility Kit — 2017–2022 Hyundai Ioniq Hybrid (Equipment-Dependent)',
oemBrand: 'Hyundai spec', oemPart: 'Compact spare if equipped (2017 HEV: T125/80 D15, 4.0T x 15, 60 psi); otherwise Tire Mobility Kit',
rows: [
{ brand: 'Hyundai spec', part: 'T125/80 D15 or TMK (check car)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'T125/80 D15 or TMK (check car)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017, 2020 and 2022 manuals: compact spare is if-equipped, and a car without one carries a Tire Mobility Kit (compressor + sealant; 2022 has TMK Type A and B procedures). <b>Manuals never say which US HEV years or trims got which — look under the luggage floor.</b> 2020/2022 combined manuals also list T125/80 D16 with an inconsistent 4.0T x 15 wheel and no HEV footnote, so D16 HEV fitment is HELD; only D15 is cleanly HEV-verified. Spare has no TPMS sensor. No verified specific listing yet — grey rows.'
},
{
partId: 'car-battery-12v', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: '12V Battery — 2017–2022 Hyundai Ioniq Hybrid (Integrated Lithium, NO Battery to Buy)',
oemBrand: 'Hyundai spec', oemPart: 'Lithium-ion polymer 12V integrated into the high-voltage battery — 12V Battery Reset switch, no conventional battery',
rows: [
{ brand: 'Hyundai spec', part: 'None (integrated lithium 12V)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'None (integrated lithium 12V)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 pp.6-4 to 6-7 and 2022 pp.6-5 to 6-8 verified; intervening years bracketed. Protection system cuts 12V draw before full discharge: press Reset, start within 15 seconds, then ready mode or drive 30 minutes total. Charger 13.3-14V under 60A, 13.8V recommended; do not jump-start another vehicle with this car. <b>The lead-acid battery sections in the combined manual are Plug-In only — a Group-size battery listing for this HEV is wrong.</b> No verified specific listing yet — grey rows.'
},
{
partId: 'key-fob-battery', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Key Fob Battery — 2017–2022 Hyundai Ioniq Hybrid (CR2032)',
oemBrand: 'Hyundai spec', oemPart: 'CR2032',
rows: [
{ brand: 'Hyundai spec', part: 'CR2032', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'CR2032', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 and 2022 manuals both print battery type CR2032 for the smart key; intervening years bracketed. Quantity per fob was not established from the extracted text, so this claims the type only. No verified specific listing yet — grey rows.'
},
{
partId: 'engine-oil', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Engine Oil — 2017–2022 Hyundai Ioniq Hybrid 1.6L GDI (0W-20, 4.0 qt)',
oemBrand: 'Hyundai spec', oemPart: 'SAE 0W-20, API SN or above or ACEA C2 — 4.0 US qt (3.8 L) drain and refill',
rows: [
{ brand: 'Castrol', part: 'EDGE Extended Performance 0W-20 — 5-quart jug', dePick: true, price: 'See today\'s price', where: 'Amazon',
url: 'https://www.amazon.com/dp/B0DGVBJFDW?tag=redemptionm06-20' },
{ brand: 'Castrol', part: 'EDGE Extended Performance 0W-20 — 5-quart jug', dePick: true, price: '—', where: 'CarParts.com', nolisting: true },
{ brand: 'Castrol', part: 'EDGE Extended Performance 0W-20 — 5-quart jug', dePick: true, price: '—', where: 'ECS Tuning', nolisting: true },
{ brand: 'Hyundai spec', part: '0W-20 API SN / ACEA C2', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: '0W-20 API SN / ACEA C2', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017, 2018, 2020 and 2022 manuals p.8-7/8-8 read and unchanged; 2019/2021 tables not read, bracketed. Footnote: if ACEA C2 unavailable, ILSAC GF-3 or above or ACEA A3 or above. Viscosity chart also shows 0/5W-20, 0/5W-30, 10W-30 (graphical temperature endpoints not recovered, not claimed). Tables say drain and refill without explicitly saying with filter. <b>Global-manual 5W-30 ACEA A5/B5 is NOT the US spec.</b> 2022 interval 7,500 mi normal, 3,750 mi severe. <b>De\'s Pick:</b> Castrol EDGE Extended Performance 0W-20 is the oil De prefers to install — the Amazon row above is the verified 5-quart jug. Castrol rates it up to 25,000 miles; that 25,000-mile figure is Castrol\'s claim, and De\'s interval is 6,000 miles. One 5-quart jug covers the 4.0 US qt drain and refill. Rows with no verified specific listing pinned stay grey.'
},
{
partId: 'transmission-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'DCT Transmission Fluid — 2017–2022 Hyundai Ioniq Hybrid (70W GL-4, 1.6–1.7 L)',
oemBrand: 'Hyundai spec', oemPart: 'API GL-4, SAE 70W DCTF — 1.69-1.79 US qt (1.6-1.7 L)',
rows: [
{ brand: 'Hyundai spec', part: '70W GL-4 DCTF', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: '70W GL-4 DCTF', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017, 2018, 2020 and 2022 manuals p.8-7; 2019/2021 bracketed. Named fills changed: 2017/2018 HK SYN DCTF 70W, SPIRAX S6 GHME 70W, GS DCTF HD 70W; 2020/2022 HK D DCTF TGO-10, SPIRAX S6 GHDE 70W and an S-OIL fill whose extracted name needs visual confirmation — the generic GL-4 70W spec is the settled point. Severe interval printed 75,000 mi (2020) vs 80,000 mi (2022), both 120,000 km, not harmonized here. <b>Gear oil only — not the separate clutch actuator fluid, and not ATF.</b> D6KF1 code is service-mirror sourced, not in the owner manuals. No verified specific listing yet — grey rows.'
},
{
partId: 'clutch-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Engine Clutch Actuator Fluid — 2017–2022 Hyundai Ioniq Hybrid (DOT3; 2022 DOT3/DOT4)',
oemBrand: 'Hyundai spec', oemPart: 'FMVSS116 DOT3 (2017/2018/2020); DOT3 or DOT4 (2022) — 0.08-0.13 US qt (80-120 cc)',
rows: [
{ brand: 'Hyundai spec', part: 'DOT3 (see year split)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'DOT3 (see year split)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Owner manuals p.8-7 read for 2017, 2018, 2020, 2022; <b>2021 not read, so the DOT4 wording transition year is unknown — a 2021 owner checks the manual or reservoir cap, and DOT4 is not backdated to early cars.</b> This is the small hydraulic engine-clutch actuator reservoir, neither DCT gear oil nor a clutch pedal system. 2022: inspect every 7,500 mi, replace every 22,500 mi — easy to miss, real interval. No verified specific listing yet — grey rows.'
},
{
partId: 'brake-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Brake Fluid — 2017–2022 Hyundai Ioniq Hybrid (DOT-3/4 Early, DOT-4LV Later)',
oemBrand: 'Hyundai spec', oemPart: '2017/2018: FMVSS116 DOT-3 or DOT-4; 2020/2022: SAE J1704 DOT-4LV, FMVSS116 DOT-4, ISO4925 Class 6 — 0.74-0.85 qt',
rows: [
{ brand: 'Hyundai spec', part: 'DOT-4LV / DOT-4 (see split)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'DOT-4LV / DOT-4 (see split)', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Manuals p.8-7 read 2017, 2018, 2020, 2022. <b>2019 was not read and cannot be assigned to either spec from this evidence — 2019 owners verify in their manual or on the cap before buying; 2021 bracketed between identical 2020/2022 wording.</b> Capacity 0.7-0.8 L. Low-viscosity DOT-4LV on later cars is the printed spec, not a generic DOT 3 substitution. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2020,
title: 'A/C Refrigerant — 2017–2020 Hyundai Ioniq Hybrid (R-134a, 600 g)',
oemBrand: 'Hyundai spec', oemPart: 'R-134a 21.16 +/- 0.88 oz (600 +/- 25 g); 2017 compressor lubricant POE 130 +/- 10 cc',
rows: [
{ brand: 'Hyundai spec', part: 'R-134a (600 g)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'R-134a (600 g)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2017 manual p.8-6 and 2020 A/C table identical on type and charge; 2018 manual states R-134a (charge table not read); 2019 bracketed between identical endpoints, not independently read. 2020 extraction did not preserve the lubricant classification, so POE is attributed to 2017 and the AE service mirror (electric scroll compressor, POE 130 cc). <b>Electric compressor — POE, never PAG.</b> Weighed charge, qualified service. 2022 cars are R-1234yf; 2021 unknown. No verified specific listing yet — grey rows.'
},
{
partId: 'ac-refrigerant', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2022, y1: 2022,
title: 'A/C Refrigerant — 2022 Hyundai Ioniq Hybrid (R-1234yf, 600 g; Oil Qty Flagged)',
oemBrand: 'Hyundai spec', oemPart: 'R-1234yf 21.16 +/- 0.88 oz (600 +/- 25 g), POE lubricant',
rows: [
{ brand: 'Hyundai spec', part: 'R-1234yf (600 g)', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai spec', part: 'R-1234yf (600 g)', price: '—', where: 'eBay', nolisting: true },
],
companion: '2022 Hyundai Motor America manual p.8-6 only. <b>Transition documented only at the years read: 2020 R-134a, 2022 R-1234yf, 2021 UNKNOWN — 2021 owners read the underhood label, never guess.</b> Oil quantity HELD: the 2022 table extracts 20 +/- 10 cc HEV (27 cc Plug-In) against 130 +/- 10 cc in 2017 and the service mirror, an unexplained discontinuity — do not use 20 cc as a total system-oil quantity until Hyundai service information explains it. No verified specific listing yet — grey rows.'
},
{
partId: 'front-brake-pads', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Front Brake Pads — 2017–2022 Hyundai Ioniq Hybrid (Wagner OEX1912 Ceramic)',
oemBrand: 'Wagner', oemPart: 'OEX1912 — ceramic, hardware included, FMSI 9143-D1912',
rows: [
{ brand: 'Wagner', part: 'OEX1912', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Akebono', part: 'ACT1912 (front axle set, hardware included)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fbrake-pad-set%2Fakebono%2Fakact1912' },
{ brand: 'Wagner', part: 'OEX1912', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV/Wagner maker application line: Hyundai Ioniq 2017-2022, front, qty 1. <b>Disclosure: DRiV pools the model as Ioniq with no visible HEV/Plug-In/EV separation — not printed HEV-only.</b> Akebono/Bosch/OE-number leads were retailer-only this pass and are not claimed. Rear pads HELD: the 2020 manual shows foot parking brake and EPB coexisting, so rear brakes never publish by year alone. Stocked 2026-12-23: Akebono ACT1912 at CarParts.com ($81.99 checked 2026-12-23) — value-flagged in the best-value remediation queue (beaten ~26% by non-tracked stores), so it is not a best-value claim.'
},
{
partId: 'wheel-hub-assembly', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Front Wheel Bearing & Hub — 2017–2022 Hyundai Ioniq Hybrid (DRiV 513420)',
oemBrand: 'DRiV', oemPart: '513420 — front, 27 spline, 5 stud, 114.3 mm bolt circle, ABS sensor not included',
rows: [
{ brand: 'DRiV', part: '513420', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'DRiV', part: '513420', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV maker line: Hyundai Ioniq 2017-2022 front, qty 2; pooled Ioniq disclosure as with the pads, and the consumer brand label was not spelled out in the indexed DRiV text, so it is listed as DRiV, not guessed as National or MOOG. <b>Trap: the same part is REAR AWD on the Kona — front on this car.</b> Rear Ioniq hub HELD (powertrain/ABS splits unresolved). No verified specific listing yet — grey rows.'
},
{
partId: 'tie-rod-end', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Front Outer Tie Rod Ends — 2017–2022 Hyundai Ioniq Hybrid (Left/Right Split)',
oemBrand: 'Hyundai (OEM)', oemPart: 'Left OE 56820-G2000 (MOOG ES801661, Sidem 87536); Right OE 56825-G2000 (Sidem 87537)',
rows: [
{ brand: 'MOOG / Sidem', part: 'ES801661 left / 87537 right', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MOOG / Sidem', part: 'ES801661 left / 87537 right', price: '—', where: 'eBay', nolisting: true },
],
companion: 'DRiV line ES801661 front left outer 2017-2022, plus Sidem AE catalog (03/2016-07/2022, clipped) left 87536 / right 87537 with the OE numbers above, M16x1.5. Pooled Ioniq/AE presentation disclosed. <b>MOOG ES801660 right is a retailer lead only — no DRiV maker line was obtained, so it is not published as verified and never inferred from sequence.</b> Alignment after. No verified specific listing yet — grey rows.'
},
{
partId: 'tie-rod-inner', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Inner Tie Rod — 2017–2022 Hyundai Ioniq Hybrid (Sidem 87414, OE 56540-F2000)',
oemBrand: 'Hyundai (OEM)', oemPart: 'OE 56540-F2000 — Sidem 87414 axial joint, M16x1.5, length 303',
rows: [
{ brand: 'Sidem', part: '87414', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Sidem', part: '87414', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Sidem manufacturer AE Ioniq catalog 03/2016-07/2022 clipped to 2017-2022; shared HEV/BEV diagram page, not printed US HEV-only. MOOG EV801489 was a retailer lead with no DRiV maker line — held. Check rack boot and clamp while in there; alignment after. No verified specific listing yet — grey rows.'
},
{
partId: 'sway-bar-link', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Front Stabilizer Bar Link — 2017–2022 Hyundai Ioniq Hybrid (MOOG K750890)',
oemBrand: 'MOOG', oemPart: 'K750890 — front, qty 2, M12x1.25 both ends, OE 54830-F2000 (Sidem 87663)',
rows: [
{ brand: 'MOOG', part: 'K750890', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'MOOG', part: 'K750890', price: '—', where: 'eBay', nolisting: true },
{ brand: 'MOOG', part: 'K750890', price: 'See today\'s price', where: 'CarParts.com',
url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2Fsway-bar-link%2Fmoog%2Fmok750890' }
],
companion: 'DRiV line 2017-2022 front qty 2, dust boot included, not greaseable; Sidem AE page agrees on OE 54830-F2000. <b>Length conflict disclosed and omitted: DRiV indexed center-to-center 137.5 mm vs Sidem L:295 — different definitions or an indexing error, recheck before quoting a length.</b> Rear link K750892 lead had no maker line — held. No verified specific listing yet — grey rows.'
},
{
partId: 'front-control-arm', make: 'Hyundai', model: 'Ioniq Hybrid', y0: 2017, y1: 2022,
title: 'Front Control Arms — 2017–2022 Hyundai Ioniq Hybrid (With Ball Joint, L/R)',
oemBrand: 'Hyundai (OEM)', oemPart: 'Left OE 54500-G2100 (Sidem 87972); Right OE 54501-G2100 (Sidem 87973) — with ball joint',
rows: [
{ brand: 'Sidem', part: '87972 left / 87973 right', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Sidem', part: '87972 left / 87973 right', price: '—', where: 'eBay', nolisting: true },
],
companion: 'Sidem AE catalog 03/2016-07/2022 clipped; pooled HEV/BEV page disclosed. Bushings on the same page: 887632 / OE 54551-3X000 and 887634 / OE 54584-G2000. <b>Sidem outranks retailer pages that reverse the sides: 54500 is left, 54501 is right.</b> No separate ball joint in the maker table — the with-arm path is the verified one; MOOG RK623888 retailer-only, held. Alignment after. No verified specific listing yet — grey rows.'
},
{
partId: 'timing-belt-kit', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Timing Belt Kit - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Timing Belt Kit - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Timing Belt Kit - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Timing Belt Kit - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this 1.6L GDI engine drives its camshafts with a timing chain, not a belt - there is no timing belt or belt kit to replace on this car. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'timing-chain', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Timing Chain - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Timing Chain - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Timing Chain - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Timing Chain - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a timing chain IS fitted (chain drive); its number was not verified in this build - chain work is condemned on stretch/guide/tensioner evidence and rattle diagnosis, not on mileage alone. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-chain-kit', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Timing Chain Kit - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Timing Chain Kit - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Timing Chain Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Timing Chain Kit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a timing chain kit (chain, guides, tensioner, sprockets as needed) IS the service form for this engine; the kit contents/number were not verified in this build - scope the job from the diagnosis before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-chain-tensioner', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Timing Chain Tensioner - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Timing Chain Tensioner - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Timing Chain Tensioner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Timing Chain Tensioner - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a chain tensioner IS fitted; its number was not verified in this build - tensioner condition is judged during chain diagnosis. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-mount', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Engine Mount - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Engine Mount - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Engine Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Engine Mount - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> engine mounts ARE fitted (positions differ); their numbers by position were not verified in this build - a mount is ordered by position and VIN, condemned on collapse/leak/vibration evidence. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'valve-cover-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Valve Cover Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Valve Cover Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Valve Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a valve cover gasket IS fitted; its number was not verified in this build - an oil leak at the cover is proven by cleaning and re-inspection before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-valve-springs', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Engine Valve Springs - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Engine Valve Springs - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Engine Valve Springs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Engine Valve Springs - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> valve springs ARE fitted; their number was not verified in this build - springs are normally replaced only during head work, matched by position. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'camshaft-position-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Camshaft Position Sensor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Camshaft Position Sensor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a camshaft position sensor IS fitted; its number was not verified in this build - a sensor fault is proven by scope/signal testing, not by code alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-position-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Crankshaft Position Sensor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Crankshaft Position Sensor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a crankshaft position sensor IS fitted; its number was not verified in this build - a sensor fault is proven by scope/signal testing, not by code alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temperature-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Coolant Temperature Sensor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Coolant Temperature Sensor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Coolant Temperature Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Coolant Temperature Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a coolant temperature sensor IS fitted; its number was not verified in this build - sensor readings are verified against actual temperature before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'knock-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Knock Sensor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Knock Sensor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Knock Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Knock Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a knock sensor IS fitted; its number was not verified in this build - a knock-sensor fault is proven by signal testing and by ruling out actual detonation/mechanical noise first. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mass-air-flow-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Mass Air Flow Sensor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Mass Air Flow Sensor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Mass Air Flow Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Mass Air Flow Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the air-metering form on this engine (MAF vs MAP-based metering) was not verified in a primary source read in this build, so no sensor form or number is printed - confirm the metering arrangement on the actual car before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'timing-cover-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Timing Cover Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Timing Cover Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Timing Cover Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Timing Cover Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a timing cover seal/gasket arrangement IS fitted; its form and number were not verified in this build - a cover leak is proven by cleaning and re-inspection before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-pan-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oil Pan Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Oil Pan Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Oil Pan Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Oil Pan Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an oil pan seal arrangement IS fitted; its form (gasket vs sealant) and number were not verified in this build - a pan leak is proven by cleaning and re-inspection before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'head-gasket-set', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Head Gasket Set - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Head Gasket Set - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Head Gasket Set - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Head Gasket Set - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a head gasket IS fitted; its number/set contents were not verified in this build - head work is scoped from compression/leak-down and overheating evidence before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intake-manifold-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Intake Manifold Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Intake Manifold Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Intake Manifold Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Intake Manifold Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> intake manifold gaskets ARE fitted; their numbers were not verified in this build - a vacuum leak is proven by smoke/propane testing before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbocharger', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Turbocharger - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Turbocharger - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Turbocharger - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Turbocharger - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this 1.6L GDI hybrid engine is naturally aspirated - there is no turbocharger on this car. The turbocharged Hyundai engines are separate applications. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'diverter-valve', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Diverter Valve (Turbo Bypass) - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Diverter Valve (Turbo Bypass) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> there is no turbocharger on this naturally aspirated car, so there is no turbo bypass/diverter valve. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'pcv-valve', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'PCV Valve - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'PCV Valve - number HELD',
rows: [
{ brand: 'Hyundai', part: 'PCV Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'PCV Valve - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a PCV valve IS fitted; its number was not verified in this build - a PCV fault is proven by vacuum/flow testing and oil-consumption evidence before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'purge-control-valve', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Purge Control Valve - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Purge Control Valve - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Purge Control Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Purge Control Valve - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an EVAP purge control valve IS fitted; its number was not verified in this build - a purge fault is proven by command/flow testing, not by code alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'evap-canister', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'EVAP Canister - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'EVAP Canister - number HELD',
rows: [
{ brand: 'Hyundai', part: 'EVAP Canister - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'EVAP Canister - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an EVAP canister IS fitted; its number was not verified in this build - a canister is condemned on proven saturation/leak evidence from an EVAP smoke/flow test first. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'canister-close-valve', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Canister Close Valve - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Canister Close Valve - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Canister Close Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Canister Close Valve - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a canister close valve IS fitted in the EVAP vent path; its number was not verified in this build - a vent fault is proven by command/flow testing before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pcv-hose', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'PCV Hose - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'PCV Hose - number HELD',
rows: [
{ brand: 'Hyundai', part: 'PCV Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'PCV Hose - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> PCV hose(s) ARE fitted; their molded forms/numbers were not verified in this build - a cracked hose is matched by its shape on the car and ordered by VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crank-position-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Crankshaft Position Sensor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Crankshaft Position Sensor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Crankshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this is the second tree listing for the crankshaft position sensor - the sensor itself is covered by the crankshaft-position-sensor entry in batch 1669; no second number is printed here so the sensor is not double-bought under two names. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-position-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Camshaft Position Sensor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Camshaft Position Sensor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Camshaft Position Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this is the second tree listing for the camshaft position sensor - the sensor itself is covered by the camshaft-position-sensor entry in batch 1669; no second number is printed here so the sensor is not double-bought under two names. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'throttle-body-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Throttle Body Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Throttle Body Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Throttle Body Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Throttle Body Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a throttle body gasket IS fitted; its number was not verified in this build - the gasket is renewed whenever the throttle body is removed, and matched before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-filter-housing-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oil Filter Bracket Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Oil Filter Bracket Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Oil Filter Bracket Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Oil Filter Bracket Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an oil filter bracket/housing seal arrangement IS fitted; its form and number were not verified in this build - a leak there is proven by cleaning and re-inspection before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-cooler-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oil Cooler Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Oil Cooler Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Oil Cooler Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Oil Cooler Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this engine carries a separate oil cooler and gasket in this application was not verified in this build, so no form or number is printed - confirm the arrangement on the actual car before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'crankshaft-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Crankshaft Front Seal - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Crankshaft Front Seal - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Crankshaft Front Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Crankshaft Front Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a crankshaft front seal IS fitted; its number was not verified in this build - a front-seal leak is proven by cleaning and re-inspection (and ruling out the cover/pan) before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-main-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Main Seal - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Rear Main Seal - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Rear Main Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Main Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a rear main seal IS fitted; its number was not verified in this build - a rear-main leak is proven only after the transaxle-side inspection rules out valve-cover and pan leaks running down. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-adjuster-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Cam Adjuster Magnet Seal - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Cam Adjuster Magnet Seal - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Cam Adjuster Magnet Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Cam Adjuster Magnet Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a cam adjuster (CVVT) seal arrangement IS fitted; its form and number were not verified in this build - an adjuster-area leak is proven by cleaning and re-inspection before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'vacuum-pump-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Vacuum Pump Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Vacuum Pump Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Vacuum Pump Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Vacuum Pump Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this engine carries a separate mechanical vacuum pump and gasket in this application was not verified in this build, so no form or number is printed - confirm the arrangement on the actual car before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dipstick-o-ring', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Dipstick Tube O-Ring - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Dipstick Tube O-Ring - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Dipstick Tube O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Dipstick Tube O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a dipstick tube O-ring IS fitted; its size/number was not verified in this build - the removed O-ring is matched by size before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-drain-plug', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oil Drain Plug & Washer - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Oil Drain Plug & Washer - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Oil Drain Plug & Washer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Oil Drain Plug & Washer - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an oil drain plug and washer ARE fitted; their thread/number were not verified in this build - the plug is matched by thread from the removed plug before ordering, and the washer is renewed at every oil change. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drain-plug-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oil Drain Plug Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this is the gasket listing for the drain plug washer covered in the oil-drain-plug entry in this batch - renew it at every oil change; no second number is printed here. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-pan-sealant', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oil Pan Sealant - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Oil Pan Sealant - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Oil Pan Sealant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Oil Pan Sealant - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether the oil pan on this engine is sealed with formed gasket, sealant, or both was not verified in this build, so no sealant product is printed - confirm the pan-sealing arrangement before ordering (see the oil pan gasket entry). Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-oil-feed-o-ring', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Turbo Oil Feed O-Ring - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Turbo Oil Feed O-Ring - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Turbo Oil Feed O-Ring - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Turbo Oil Feed O-Ring - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> there is no turbocharger on this naturally aspirated car, so there is no turbo oil feed line or O-ring. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'turbo-feed-washer', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Turbo Banjo Washer (12 mm) - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Turbo Banjo Washer (12 mm) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> there is no turbocharger on this naturally aspirated car, so there is no turbo banjo fitting or 12 mm washer. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'turbo-coolant-washer', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Turbo Coolant Banjo Washer (14 mm) - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Turbo Coolant Banjo Washer (14 mm) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> there is no turbocharger on this naturally aspirated car, so there is no turbo coolant banjo fitting or 14 mm washer. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'turbo-oil-return-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Turbo Oil Return Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Turbo Oil Return Gasket - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Turbo Oil Return Gasket - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Turbo Oil Return Gasket - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> there is no turbocharger on this naturally aspirated car, so there is no turbo oil return line or gasket. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'turbo-outlet-o-ring', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Turbo Outlet Pipe O-Ring - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Turbo Outlet Pipe O-Ring - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> there is no turbocharger on this naturally aspirated car, so there is no turbo outlet pipe or O-ring. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'breather-flange-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Breather Tube Flange Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Breather Tube Flange Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Breather Tube Flange Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Breather Tube Flange Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a crankcase breather arrangement IS fitted; its flange/gasket form and number were not verified in this build - a breather leak is proven by inspection/smoke test before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cv-axle', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'CV Axle - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'CV Axle - number HELD',
rows: [
{ brand: 'Hyundai', part: 'CV Axle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'CV Axle - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> CV axles ARE fitted (front, left and right differ); their numbers by side were not verified in this build - an axle is condemned on proven boot/joint failure and ordered by side and VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'half-shaft-drive-axle', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Half Shaft / Drive Axle - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Half Shaft / Drive Axle - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Half Shaft / Drive Axle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Half Shaft / Drive Axle - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this is the half-shaft listing for the same front drive axles covered in the CV axle entry in this batch - order once, by side and VIN; no second number is printed here. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clutch-kit', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Clutch Kit - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Clutch Kit - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Clutch Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Clutch Kit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this hybrid uses a 6-speed dual-clutch transaxle - a dual-clutch pack IS fitted (it is not a conventional manual clutch kit); its number was not verified in this build - clutch work is scoped from adaptation/slip diagnosis first, and is a specialist transaxle job. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-filter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Transmission Filter - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Transmission Filter - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Transmission Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Transmission Filter - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the transmission filter arrangement in this dual-clutch transaxle was not verified in this build, so no form or number is printed - confirm whether the filter is serviceable on the actual unit before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'torque-converter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Torque Converter - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Torque Converter - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Torque Converter - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Torque Converter - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> there is no torque converter on this car - drive goes through the 6-speed dual-clutch transaxle and the hybrid motor, with no fluid coupling. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'complete-transmission', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Complete Transmission - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Complete Transmission - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Complete Transmission - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Complete Transmission - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the complete transaxle IS a fitted assembly (6-speed dual-clutch hybrid transaxle); its assembly number was not verified in this build and a unit is never ordered from a general listing - internal faults are diagnosed first, and a replacement unit is ordered by VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'u-joint', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Universal Joint (U-Joint) - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Universal Joint (U-Joint) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Universal Joint (U-Joint) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Universal Joint (U-Joint) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a front-wheel-drive car with CV axles and no propshaft - there is no universal joint on this car. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'differential-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Differential Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Differential Fluid - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Differential Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Differential Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the front differential lives inside the dual-clutch transaxle and shares its fluid - there is no separate differential fluid product for this car; service fluid is ordered from the transmission fluid entry, never from a generic gear-oil listing. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1669-1673). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-differential-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Front Differential Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Front Differential Fluid - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Front Differential Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Front Differential Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the front differential lives inside the dual-clutch transaxle and shares its fluid - there is no separate front differential fluid product; service fluid is ordered from the transmission fluid entry, never from a generic gear-oil listing. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-differential-fluid-lsd', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Differential Fluid - LSD - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Rear Differential Fluid - LSD - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Rear Differential Fluid - LSD - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Differential Fluid - LSD - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a front-wheel-drive car with no rear differential - there is no rear differential and no LSD fluid to service. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'rear-transaxle-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Transaxle / e-Motor Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Transaxle / e-Motor Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this hybrid drives the front wheels only through the front transaxle - there is no rear transaxle or rear e-motor on this car. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'front-axle-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Front Axle Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Front Axle Fluid - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Front Axle Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Front Axle Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the front axle/differential lives inside the dual-clutch transaxle and shares its fluid - service fluid is ordered from the transmission fluid entry, never from a generic gear-oil listing. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-axle-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Axle Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Rear Axle Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Rear Axle Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Axle Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a front-wheel-drive car with no driven rear axle - there is no rear axle fluid to service. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'rear-differential-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Differential Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Rear Differential Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Rear Differential Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Differential Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a front-wheel-drive car with no rear differential - there is no rear differential fluid to service. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'transfer-case-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Transfer Case Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Transfer Case Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Transfer Case Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Transfer Case Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this is a front-wheel-drive car with no transfer case - there is no transfer case fluid to service. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'e-lsd-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'e-LSD Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'e-LSD Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'e-LSD Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'e-LSD Fluid - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this car has no electronic limited-slip differential - there is no e-LSD unit or fluid on this car. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'transmission-mount', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Transmission Mount - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Transmission Mount - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Transmission Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Transmission Mount - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a transmission/transaxle mount IS fitted; its number was not verified in this build - a mount is ordered by position and VIN, condemned on collapse/sag/vibration evidence. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-cable', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Shift Cable - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Shift Cable - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Shift Cable - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Shift Cable - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the shift linkage/cable arrangement on this dual-clutch car was not verified in this build, so no form or number is printed - confirm the arrangement on the actual car before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-axle-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Transmission Axle Seal (Front Diff) - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Transmission Axle Seal (Front Diff) - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Transmission Axle Seal (Front Diff) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front transaxle axle seals ARE fitted (left and right may differ); their numbers by side were not verified in this build - a seal is ordered by side and VIN, renewed whenever an axle is removed. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-output-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Transmission Output Shaft Seal - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Transmission Output Shaft Seal - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Transmission Output Shaft Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Transmission Output Shaft Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a transaxle output seal arrangement IS fitted; its form and number were not verified in this build - a leak there is proven by cleaning and re-inspection before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-pump-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Transmission Front Pump Seal - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Transmission Front Pump Seal - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Transmission Front Pump Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Transmission Front Pump Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this dual-clutch transaxle carries a separate front pump seal in this form was not verified in this build, so no form or number is printed - confirm the arrangement during transaxle work before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Water Pump - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Water Pump - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an engine water pump IS fitted; its number was not verified in this build - a pump is condemned on bearing/play/leak evidence, not on mileage alone. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'auxiliary-water-pump', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Auxiliary Water Pump - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Auxiliary Water Pump - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Auxiliary Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Auxiliary Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this car carries a separate auxiliary engine-coolant pump in this application was not verified in this build, so no form or number is printed - confirm the arrangement on the actual car before ordering (the hybrid inverter has its own electric pump, covered separately). Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'intercooler-water-pump', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Intercooler Water Pump - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Intercooler Water Pump - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Intercooler Water Pump - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Intercooler Water Pump - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this naturally aspirated engine has no turbocharger and no intercooler - there is no intercooler water pump on this car. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'intercooler-coolant', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Intercooler Coolant - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Intercooler Coolant - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Intercooler Coolant - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Intercooler Coolant - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this naturally aspirated engine has no intercooler circuit - there is no separate intercooler coolant to service. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'inverter-water-pump', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Inverter Water Pump - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Inverter Water Pump - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Inverter Water Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Inverter Water Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an electric inverter coolant pump IS fitted for the hybrid power electronics cooling circuit; its number was not verified in this build - a pump fault is proven by flow/temperature testing before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Thermostat - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Thermostat - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Thermostat - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Thermostat - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a thermostat IS fitted; its number and opening temperature were not verified in this build - overheating/overcooling is proven by temperature data before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-hoses', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Radiator Hoses - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Radiator Hoses - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Radiator Hoses - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Radiator Hoses - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> radiator hoses ARE fitted (upper and lower differ); their molded forms/numbers were not verified in this build - a hose is matched by its shape on the car and ordered by VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-cap', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Radiator Cap - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Radiator Cap - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Radiator Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Radiator Cap - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the coolant pressure cap arrangement (radiator vs reservoir cap and its pressure rating) was not verified in this build, so no cap or rating is printed - never substitute a generic cap; match the rating on the removed cap and order by VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-reservoir', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Coolant Reservoir - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Coolant Reservoir - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Coolant Reservoir - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Coolant Reservoir - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a coolant reservoir IS fitted; its number was not verified in this build - a reservoir is ordered by VIN and matched to the car (engine and inverter reservoirs differ on a hybrid). Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Coolant Flange - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Coolant Flange - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Coolant Flange - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Coolant Flange - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a coolant flange/outlet arrangement IS fitted; its form and number were not verified in this build - a leak there is proven by cleaning, pressure test and re-inspection before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-flange-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Coolant Flange O-Ring - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Coolant Flange O-Ring - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Coolant Flange O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Coolant Flange O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a coolant flange seal/O-ring IS fitted; its size/number was not verified in this build - the removed seal is matched by size before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-pipe', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Coolant Pipe - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Coolant Pipe - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Coolant Pipe - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Coolant Pipe - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> coolant pipe(s) ARE fitted; their forms/numbers were not verified in this build - a pipe is matched by its shape/routing on the car and ordered by VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coolant-temp-sensor-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Coolant Temp Sensor Seal & Clip - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Coolant Temp Sensor Seal & Clip - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Coolant Temp Sensor Seal & Clip - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a coolant temperature sensor seal/clip arrangement IS fitted; its form was not verified in this build - the removed seal is matched before ordering, and the sensor is renewed with its seal. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'thermostat-o-ring', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Thermostat O-Ring - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Thermostat O-Ring - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Thermostat O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Thermostat O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a thermostat seal/O-ring IS fitted; its size/number was not verified in this build - the seal is renewed whenever the thermostat housing is opened and matched by size before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-union-o-ring', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Water Pump Union O-Ring - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Water Pump Union O-Ring - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Water Pump Union O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Water Pump Union O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a water pump union O-ring arrangement IS fitted; its size/number was not verified in this build - the removed O-ring is matched by size before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pump-mounting-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Water Pump Mounting Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Water Pump Mounting Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Water Pump Mounting Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Water Pump Mounting Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a water pump mounting seal arrangement IS fitted; its form (gasket vs O-ring vs sealant) and number were not verified in this build - confirm the form on removal before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'radiator-hose-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Radiator Hose O-Ring - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Radiator Hose O-Ring - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Radiator Hose O-Ring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Radiator Hose O-Ring - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether the radiator hose connections on this car use separate O-ring seals was not verified in this build, so no form or number is printed - inspect the hose ends on removal before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-hose-connector', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Heater Hose Connector & Clip - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Heater Hose Connector & Clip - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Heater Hose Connector & Clip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Heater Hose Connector & Clip - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> heater hose connector/clip arrangements ARE fitted; their forms were not verified in this build - a brittle connector is matched on the car and ordered by VIN before it is disturbed. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-pads', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Brake Pads - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Rear Brake Pads - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Rear Brake Pads - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Brake Pads - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear brake pads ARE fitted (rear disc brakes); their number/shape was not verified in this build - pads are ordered by VIN after measuring rotor and pad wear, per axle set. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-brake-shoes', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Brake Shoes - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Rear Brake Shoes - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Rear Brake Shoes - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Brake Shoes - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this car carries separate parking-brake shoes inside the rear discs was not verified in this build, so no form or number is printed - inspect the parking brake arrangement on the car before ordering; the service brakes are rear pads, covered separately. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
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
partId: 'rear-brake-rotors', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Brake Rotors - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Rear Brake Rotors - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Rear Brake Rotors - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Brake Rotors - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear brake rotors ARE fitted; their number, diameter and thickness were not verified in this build - rotors are measured and ordered by VIN, per axle pair. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-caliper', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Brake Caliper - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Brake Caliper - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Brake Caliper - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Brake Caliper - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> brake calipers ARE fitted (positions differ); their numbers by position were not verified in this build - a caliper is condemned on proven seizure/leak/piston evidence and ordered by position and VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-hose', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Brake Hose - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Brake Hose - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Brake Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Brake Hose - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> flexible brake hoses ARE fitted (positions differ); their numbers by position were not verified in this build - a hose is condemned on cracking/leak evidence and ordered by position and VIN. Quality floor matters on brake hydraulics - no house-brand hose. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-master-cylinder', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Brake Master Cylinder - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Brake Master Cylinder - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Brake Master Cylinder - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Brake Master Cylinder - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a brake master cylinder IS fitted; its number was not verified in this build - a master cylinder is condemned only after ruling out air, hoses and calipers with a proven pressure/pedal test. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-booster', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Brake Booster - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Brake Booster - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Brake Booster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Brake Booster - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the brake booster arrangement on this hybrid (vacuum vs electro-hydraulic) was not verified in this build, so no form or number is printed - confirm the arrangement on the actual car before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'abs-wheel-speed-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'ABS Wheel Speed Sensor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'ABS Wheel Speed Sensor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'ABS Wheel Speed Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'ABS Wheel Speed Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> ABS wheel speed sensors ARE fitted (positions differ); their numbers by position were not verified in this build - a sensor fault is proven by signal/wiring testing, not by code alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'electric-parking-brake-actuator', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Electric Parking Brake Actuator - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Electric Parking Brake Actuator - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Electric Parking Brake Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Electric Parking Brake Actuator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this model year range uses an electric parking brake actuator or a cable/foot parking brake was not verified in this build, so no form or number is printed - confirm the parking brake arrangement on the actual car before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shock-absorber', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Shock Absorber - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Shock Absorber - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Shock Absorber - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Shock Absorber - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> shock absorbers ARE fitted at the rear; their numbers were not verified in this build - a shock is condemned on proven leak/damping evidence and ordered by position, in pairs. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-assembly', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Strut Assembly - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Strut Assembly - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Strut Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Strut Assembly - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front strut assemblies ARE fitted; their numbers by side were not verified in this build - a strut is condemned on proven leak/damping/bearing evidence and ordered by side, in pairs. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'control-arm', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Control Arm - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Control Arm - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Control Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Control Arm - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> control arms ARE fitted; their numbers by position/side were not verified in this build - an arm is condemned on proven bushing/ball-joint play and ordered by side and VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ball-joint', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Ball Joint - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Ball Joint - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Ball Joint - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Ball Joint - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> ball joints ARE fitted (whether serviced separately or with the control arm was not verified in this build); no number is printed - confirm the service form on the car before ordering, and condemn on proven play, not age. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sway-bar-bushing', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Sway Bar Bushing - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Sway Bar Bushing - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Sway Bar Bushing - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Sway Bar Bushing - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> sway bar bushings ARE fitted; their size/numbers were not verified in this build - bushings are matched by bar diameter on the car before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'strut-mount', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Strut / Shock Mount - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Strut / Shock Mount - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Strut / Shock Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Strut / Shock Mount - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> strut/shock mounts ARE fitted; their numbers by position were not verified in this build - a mount is condemned on proven bearing/noise/collapse evidence and ordered by position. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-suspension-strut', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Front Suspension Strut - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Front Suspension Strut - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Front Suspension Strut - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Front Suspension Strut - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this is the front strut listing for the same front struts covered in the strut assembly entry in this batch - order once, by side and VIN; no second number is printed here. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-shock-absorber', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Shock Absorber - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Rear Shock Absorber - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Rear Shock Absorber - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Shock Absorber - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this is the rear shock listing for the same rear shocks covered in the shock absorber entry in this batch - order once, by position and VIN; no second number is printed here. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-shock-mount', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Shock Mount - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Rear Shock Mount - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Rear Shock Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Shock Mount - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> rear shock mounts ARE fitted; their numbers were not verified in this build - a mount is condemned on proven noise/collapse evidence and ordered by position. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1675-1679). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'power-steering-pump', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Power Steering Pump - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Power Steering Pump - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Power Steering Pump - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Power Steering Pump - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this car uses electric (motor-driven) power steering - there is no hydraulic power steering pump, belt drive or fluid reservoir on this car. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'steering-rack', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rack & Pinion Steering Gear - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Rack & Pinion Steering Gear - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Rack & Pinion Steering Gear - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rack & Pinion Steering Gear - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an electric rack-and-pinion steering gear IS fitted; its number was not verified in this build - a gear is condemned on proven play/leak/assist-motor evidence and ordered by VIN. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'alternator', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Alternator - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Alternator - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Alternator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Alternator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this hybrid carries a conventional belt-driven alternator or charges only through its hybrid starter-generator / DC-DC converter arrangement was not verified in this build, so no form or number is printed - confirm the charging arrangement on the actual car before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'starter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Starter Motor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Starter Motor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Starter Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Starter Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the engine-cranking arrangement on this hybrid (conventional starter vs hybrid starter-generator) was not verified in this build, so no form or number is printed - prove a no-crank by signal and supply testing before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'battery-cable-set', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Battery Cables - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Battery Cables - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Battery Cables - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Battery Cables - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> battery cables ARE fitted; their forms/numbers by position were not verified in this build - a cable is condemned on proven voltage-drop evidence under load, not on appearance. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ignition-switch', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Ignition Switch - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Ignition Switch - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Ignition Switch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Ignition Switch - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the ignition/start switching arrangement (key vs push-button by trim) was not verified in this build, so no form or number is printed - confirm the trim arrangement on the actual car before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-lock-actuator', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Door Lock Actuator - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Door Lock Actuator - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Door Lock Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Door Lock Actuator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> door lock actuators ARE fitted (positions differ); their numbers by door were not verified in this build - an actuator is condemned on proven lock/unlock failure with good power and ground. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ground-strap', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Ground Strap - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Ground Strap - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Ground Strap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Ground Strap - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> engine/body ground straps ARE fitted; their forms were not verified in this build - a strap is condemned on proven voltage-drop evidence, and every ground connection is cleaned and protected on refit. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spark-plugs', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Spark Plugs - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Spark Plugs - number HELD',
rows: [
{ brand: 'NGK', part: 'ILKR7B8 (Laser Iridium, NGK stock 1989, single — buy 4 for the job)', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B003B3ECWU?tag=redemptionm06-20' },
{ brand: 'Hyundai', part: 'Spark Plugs - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> spark plugs ARE fitted (job takes 4); their number, gap and thread spec were not verified in this build - plugs are ordered by VIN from the underhood emissions label spec, never from a generic iridium listing. Counterfeit risk is real on plug listings - buy only from a verified seller. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Stocked 2026-12-23 with a verified tracked row above (dated value record in the stocking batch); the remaining grey rows are placeholders only.'
},
{
partId: 'ignition-coils', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Ignition Coils - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Ignition Coils - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Ignition Coils - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Ignition Coils - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> coil-on-plug ignition coils ARE fitted (one per cylinder, job takes 4); their number was not verified in this build - a coil fault is proven by swap testing before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spark-plug-wires', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Spark Plug Wire Set - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Spark Plug Wire Set - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Spark Plug Wire Set - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Spark Plug Wire Set - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this engine is coil-on-plug - each coil sits directly on its plug, so there are no spark plug wires on this car. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'distributor-cap-rotor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Distributor Cap & Rotor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Distributor Cap & Rotor - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Distributor Cap & Rotor - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Distributor Cap & Rotor - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this engine uses electronic coil-on-plug ignition - there is no distributor, cap or rotor on this car. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'ignition-control-module', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Ignition Control Module - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Ignition Control Module - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Ignition Control Module - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Ignition Control Module - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> ignition control on this car is handled by the engine ECU and coil drivers; whether a separate ignition control module in this form exists was not verified in this build, so no form or number is printed. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fuel Pump - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fuel Pump - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fuel Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fuel Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an in-tank low-pressure fuel pump/module IS fitted; its number was not verified in this build - a pump is condemned on proven pressure/volume testing, never on a code alone. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-filter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fuel Filter - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fuel Filter - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fuel Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fuel Filter - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the fuel filter arrangement on this car (in-tank serviceable vs lifetime module filter) was not verified in this build, so no form or number is printed - confirm the service form before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-injector', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fuel Injector - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fuel Injector - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fuel Injector - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fuel Injector - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> direct (GDI) fuel injectors ARE fitted (one per cylinder); their number was not verified in this build - an injector fault is proven by balance/leak testing before ordering, and injector seals are renewed on refit. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pressure-regulator', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fuel Pressure Regulator - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fuel Pressure Regulator - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fuel Pressure Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fuel Pressure Regulator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the fuel pressure regulation arrangement on this GDI system (in-tank regulator vs rail/HPFP control) was not verified in this build, so no form or number is printed - prove pressure readings against spec before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'throttle-body', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Throttle Body - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Throttle Body - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Throttle Body - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Throttle Body - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an electronic throttle body IS fitted; its number was not verified in this build - a throttle fault is proven by sweep/signal testing, and an idle relearn follows any replacement. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'maf-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Mass Air Flow (MAF) Sensor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Mass Air Flow (MAF) Sensor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Mass Air Flow (MAF) Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Mass Air Flow (MAF) Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this engine meters air with a MAF sensor or a MAP-based (speed-density) arrangement was not verified in this build, so no form or number is printed - the engine entry already carries a HELD mass-air-flow-sensor record from the engine batch; confirm the metering arrangement on the actual car before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-level-sending-unit', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fuel Level Sending Unit - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fuel Level Sending Unit - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fuel Level Sending Unit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fuel Level Sending Unit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel level sender IS fitted (part of or alongside the tank module); its number was not verified in this build - a sender fault is proven by sweep/resistance testing before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-tank', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fuel Tank - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fuel Tank - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fuel Tank - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fuel Tank - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel tank IS fitted; its number was not verified in this build - a tank is ordered by VIN and only condemned on proven leak/damage evidence. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'high-pressure-fuel-pump', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'High-Pressure Fuel Pump - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'High-Pressure Fuel Pump - number HELD',
rows: [
{ brand: 'Hyundai', part: 'High-Pressure Fuel Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'High-Pressure Fuel Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a cam-driven high-pressure fuel pump IS fitted on this GDI engine; its number was not verified in this build - a pump fault is proven by rail-pressure testing against spec before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cam-follower', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'HPFP Cam Follower - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'HPFP Cam Follower - number HELD',
rows: [
{ brand: 'Hyundai', part: 'HPFP Cam Follower - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'HPFP Cam Follower - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an HPFP cam follower/tappet arrangement IS fitted under the high-pressure pump; its form and number were not verified in this build - the follower is inspected for wear whenever the pump is removed and renewed on scoring evidence. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'injector-seal-kit', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fuel Injector Seal Kit - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fuel Injector Seal Kit - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fuel Injector Seal Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fuel Injector Seal Kit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> GDI injector seals ARE fitted (one kit per injector service); their number was not verified in this build - seals are one-time-use and are renewed every time an injector is removed. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hpfp-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'HPFP Mounting Seal - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'HPFP Mounting Seal - number HELD',
rows: [
{ brand: 'Hyundai', part: 'HPFP Mounting Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'HPFP Mounting Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an HPFP mounting seal arrangement IS fitted; its form and number were not verified in this build - the seal is renewed whenever the pump is removed and matched on removal before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-pump-flange-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fuel Pump Flange Seal - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fuel Pump Flange Seal - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fuel Pump Flange Seal - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel pump module flange seal IS fitted; its number was not verified in this build - the seal is renewed whenever the module is removed and matched on removal before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'catalytic-converter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Catalytic Converter - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Catalytic Converter - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Catalytic Converter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Catalytic Converter - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> catalytic converter(s) ARE fitted; their number/form (manifold-integrated vs underfloor) was not verified in this build - a converter is condemned only on proven efficiency/backpressure testing after ruling out sensors and misfire. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oxygen (O2) Sensor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Oxygen (O2) Sensor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Oxygen (O2) Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Oxygen (O2) Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> oxygen sensors ARE fitted (upstream and downstream positions are covered in their own entries in this batch); no number is printed here - order by position from those entries. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor-upstream', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oxygen Sensor - Upstream (Air/Fuel) - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Oxygen Sensor - Upstream (Air/Fuel) - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Oxygen Sensor - Upstream (Air/Fuel) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Oxygen Sensor - Upstream (Air/Fuel) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an upstream air/fuel sensor IS fitted ahead of the catalyst; its number was not verified in this build - a sensor fault is proven by response testing, not by code alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oxygen-sensor-downstream', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oxygen Sensor - Downstream - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Oxygen Sensor - Downstream - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Oxygen Sensor - Downstream - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Oxygen Sensor - Downstream - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a downstream oxygen sensor IS fitted behind the catalyst; its number was not verified in this build - a sensor fault is proven by response testing, not by code alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'muffler', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Muffler - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Muffler - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Muffler - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Muffler - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a muffler IS fitted; its number/form was not verified in this build - a muffler is condemned on proven corrosion/noise evidence and ordered by VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-manifold', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Exhaust Manifold - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Exhaust Manifold - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Exhaust Manifold - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Exhaust Manifold - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an exhaust manifold IS fitted (whether the catalyst is integrated with it was not verified in this build); its number is not printed - a manifold is condemned on proven crack/leak evidence. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-pipe', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Exhaust Pipe / Resonator - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Exhaust Pipe / Resonator - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Exhaust Pipe / Resonator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Exhaust Pipe / Resonator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> exhaust pipe/resonator sections ARE fitted; their forms were not verified in this build - sections are matched by shape/routing on the car and ordered by VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'egr-valve', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'EGR Valve - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'EGR Valve - number HELD',
rows: [
{ brand: 'Hyundai', part: 'EGR Valve - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'EGR Valve - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this engine carries an external EGR valve or handles recirculation through cam timing (internal EGR) was not verified in this build, so no form or number is printed - confirm the arrangement on the actual car before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-manifold-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Exhaust Manifold Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Exhaust Manifold Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Exhaust Manifold Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Exhaust Manifold Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an exhaust manifold gasket IS fitted; its number/material was not verified in this build - the gasket is renewed whenever the manifold is removed and matched on removal before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turbo-outlet-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Turbo-to-Catalyst Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'Turbo-to-Catalyst Gasket - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'Turbo-to-Catalyst Gasket - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Turbo-to-Catalyst Gasket - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> this naturally aspirated engine has no turbocharger - there is no turbo-to-catalyst joint or gasket on this car. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'oil-drain-plug-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oil Drain Plug Gasket - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Oil Drain Plug Gasket - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Oil Drain Plug Gasket - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an oil drain plug gasket/washer IS fitted; its size/number was not verified in this build - the washer is renewed at every oil change and matched by size on removal. (The engine batch already carries oil-drain-plug and drain-plug-gasket records; this Filters & Fluids record is the service-interval cross-reference - order once.) Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-cabin-air-filter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Cabin Air Filter - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Rear Cabin Air Filter - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Rear Cabin Air Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Cabin Air Filter - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this car carries a separate rear cabin air filter in addition to the front cabin filter was not verified in this build, so no form or number is printed - confirm on the actual car before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'engine-specs', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Engine Specifications - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Engine Specifications - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Engine Specifications - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Engine Specifications - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this is a specification record, not a buyable part: capacities, plug gap, torque and fluid specs for this engine are taken from the underhood labels and the Hyundai service data for the exact VIN - no spec is printed here because none was verified in a primary Hyundai source in this build. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ev-system-coolant', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'EV System Coolant - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'EV System Coolant - number HELD',
rows: [
{ brand: 'Hyundai', part: 'EV System Coolant - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'EV System Coolant - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the hybrid/inverter cooling circuit coolant spec for this car was not verified in this build, so no product or spec is printed - use only the coolant the Hyundai service data names for this VIN; never mix coolant families. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-fluid-manual', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Manual Transmission Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Manual Transmission Fluid - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Manual Transmission Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Manual Transmission Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this car has no manual transmission - it uses a dual-clutch automatic transaxle whose service fluid is covered in the transmission fluid entry; no manual-transmission fluid product applies, and no number is printed here. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'reduction-gear-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Reduction Gear Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Reduction Gear Fluid - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Reduction Gear Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether this hybrid transaxle carries a separately serviced reduction-gear fluid apart from its transaxle fluid was not verified in this build, so no product or number is printed - service fluid is ordered from the transmission fluid entry unless Hyundai service data for the VIN says otherwise. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'chassis-lubrication', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Chassis Lubrication (Spec) - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Chassis Lubrication (Spec) - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Chassis Lubrication (Spec) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Chassis Lubrication (Spec) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this is a specification record, not a buyable part: chassis lubrication points and grease spec for this car were not verified in a primary Hyundai source in this build, so no spec is printed - most joints on a car of this era are sealed for life; confirm on the actual car. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'power-steering-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Power Steering Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Power Steering Fluid - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Power Steering Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Power Steering Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this car uses electric (motor-driven) power steering with no hydraulic fluid circuit - there is no power steering fluid to service; this record exists so the spec slot is answered honestly, and no product is printed. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-fluid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Windshield Washer Fluid - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Windshield Washer Fluid - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Windshield Washer Fluid - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Windshield Washer Fluid - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> windshield washer fluid is a generic consumable; no Hyundai number applies and none is printed - any standard washer fluid serves, with a freeze-rated mix for winter. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-reservoir', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Washer Reservoir - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Washer Reservoir - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Washer Reservoir - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Washer Reservoir - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer reservoir IS fitted; its number was not verified in this build - a reservoir is ordered by VIN and condemned on proven crack/leak evidence. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-filler-cap', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fuel Filler Cap - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fuel Filler Cap - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fuel Filler Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fuel Filler Cap - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a fuel filler cap IS fitted; its number was not verified in this build - a cap fault is proven by EVAP sealing test, and the cap is matched on removal before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'liftgate-support-strut', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Liftgate Support Strut - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Liftgate Support Strut - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Liftgate Support Strut - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Liftgate Support Strut - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> liftgate support struts ARE fitted (job takes 2, replaced in pairs); their number was not verified in this build - a strut is condemned on proven sag evidence and ordered by VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1681-1685). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'serpentine-belt', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Serpentine Belt - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Serpentine Belt - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Serpentine Belt - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Serpentine Belt - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the accessory drive belt arrangement on this hybrid (which components it drives, including the hybrid starter-generator belt where separate) was not verified in this build - belts are matched by length/rib count on removal and ordered by VIN; a belt is renewed on proven cracking/glazing evidence, and tension is checked at the same time. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drive-belt', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Drive Belt - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Drive Belt - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Drive Belt - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Drive Belt - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> DUPLICATE VIEW caution: this is the general drive-belt view of the same belt system covered in the serpentine-belt entry - order once, from that entry, after matching the removed belt. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump-drive-belt', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Water Pump Drive Belt - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Water Pump Drive Belt - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Water Pump Drive Belt - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Water Pump Drive Belt - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> whether the engine water pump on this car is belt-driven by a separate belt, driven by the main drive belt, or electric was not verified in this build, so no belt form or number is printed - confirm the pump drive arrangement on the actual car before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'belt-tensioner', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Belt Tensioner - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Belt Tensioner - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Belt Tensioner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Belt Tensioner - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a belt tensioner arrangement IS fitted; its form/number was not verified in this build - a tensioner is condemned on proven bearing/pivot wear or weak spring evidence, and is renewed with the belt when either is proven. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'drive-belt-tensioner', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Drive Belt Tensioner - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Drive Belt Tensioner - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Drive Belt Tensioner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Drive Belt Tensioner - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> DUPLICATE VIEW caution: this is the drive-belt view of the tensioner covered in the belt-tensioner entry - order once, from that entry. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'idler-pulley', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Idler Pulley - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Idler Pulley - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Idler Pulley - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Idler Pulley - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> idler pulley(s) are fitted in the belt run; their count/numbers were not verified in this build - a pulley is condemned on proven bearing noise/wobble evidence. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-hose', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Heater Hose - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Heater Hose - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Heater Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Heater Hose - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> heater hoses ARE fitted (engine loop and, on this hybrid, additional coolant circuits); their forms were not verified in this build - hoses are matched by shape on removal and ordered by VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'vacuum-hose', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Vacuum Hose - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Vacuum Hose - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Vacuum Hose - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Vacuum Hose - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> vacuum hoses are fitted in standard sizes; no Hyundai number applies to bulk vacuum hose and none is printed - hose is matched by inside diameter on removal, and every disturbed connection is proven sealed on refit. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-blades', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Wiper Blades - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Wiper Blades - number HELD',
rows: [
{ brand: 'Bosch', part: '26A16A (ICON beam set, 26 in driver + 16 in passenger)', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B07VH2CXPS?tag=redemptionm06-20' },
{ brand: 'Hyundai', part: 'Wiper Blades - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front and rear wiper blades are covered in their own entries in this batch run (front-wiper-blades and rear-wiper-blade); this general view exists so the wiper-blades slot is answered - order from those position entries, by length and connector on the car. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Stocked 2026-12-23 with a verified tracked row above (dated value record in the stocking batch); the remaining grey rows are placeholders only.'
},
{
partId: 'wiper-blades-front', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Front Wiper Blades - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Front Wiper Blades - number HELD',
rows: [
{ brand: 'Bosch', part: '26A16A (ICON beam set, 26 in driver + 16 in passenger)', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B07VH2CXPS?tag=redemptionm06-20' },
{ brand: 'Hyundai', part: 'Front Wiper Blades - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front wiper blades ARE fitted (driver/passenger lengths differ); their lengths/numbers were not verified in this build - blades are matched by measured length and connector type on the car. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Stocked 2026-12-23 with a verified tracked row above (dated value record in the stocking batch); the remaining grey rows are placeholders only.'
},
{
partId: 'wiper-blades-rear', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Wiper Blade - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Rear Wiper Blade - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Rear Wiper Blade - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Rear Wiper Blade - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a rear wiper blade IS fitted on this hatchback; its length/number was not verified in this build - match by measured length and arm connector on the car. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-motor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Wiper Motor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Wiper Motor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Wiper Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Wiper Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> front (and rear) wiper motors ARE fitted; their numbers were not verified in this build - a motor is condemned on proven power/ground with no movement, after the linkage is proven free. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-linkage', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Wiper Linkage - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Wiper Linkage - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Wiper Linkage - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Wiper Linkage - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a wiper linkage/transmission IS fitted; its number was not verified in this build - linkage is condemned on proven binding/play evidence, and pivots are freed and lubricated before a motor is condemned. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-pump', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Windshield Washer Pump - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Windshield Washer Pump - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Windshield Washer Pump - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a windshield washer pump IS fitted (front/rear switching arrangement by trim not verified); its number was not verified in this build - a pump is condemned on proven power/ground with no spray after the reservoir and nozzles are proven clear. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Windshield - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: "86111-G2240",
rows: [
{ brand: 'Hyundai', part: 'Windshield - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Windshield - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> the windshield is a bonded glass panel (camera/sensor variants by trim differ); its number was not verified in this build - glass is ordered by VIN with the sensor/camera configuration from the actual car, and ADAS calibration follows replacement where fitted. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records. <b>Glass upgrade 2026-12-28 (glass-expansion merge):</b> the factory windshield number for this car is now verified from a primary catalog read in the 2026-12-27 glass-expansion build: <b>86111-G2240</b>. VERIFIED on the Hyundai OEM Parts Direct \'Glass – Windshield\' page, 2018 Ioniq Hybrid: 86111-G2240 WITHOUT lane departure · 86111-G2250 WITH lane departure. No solar-band, heated-wiper-park, or acoustic split is stated on the US page. Patrick\'s 2018 car must be matched by equipment (camera at the mirror) before ordering. NAGS FW04636 GBN (GlassRack: 2017-2023 Ioniq Hybrid windshield, green tint, solar coated, acoustic interlayer, condensation sensor) does NOT distinguish the lane-departure split — it is carried as a feature description, NOT mapped to either OE number. ⚠️ SPLIT — LANE DEPARTURE: 86111-G2240 without vs 86111-G2250 with. They do NOT interchange — the camera bracket differs. Match the car\'s equipment first. <b>Cross:</b> 86111-G2250 (WITH lane departure variant) <b>Cross:</b> NAGS FW04636 GBN — feature-described only; NOT mapped to G2240 vs G2250 and NOT OE-cross-verified'
},
{
partId: 'side-mirror', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Side Mirror - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Side Mirror - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Side Mirror - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Side Mirror - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> side mirrors ARE fitted (fold/heat/signal variants by trim differ, left/right differ); their numbers were not verified in this build - a mirror is ordered by side, trim features and paint code from the actual car. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Key Fob / Smart Key - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Key Fob / Smart Key - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Key Fob / Smart Key - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Key Fob / Smart Key - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a smart key fob IS fitted (button count/variant by trim differs); its number/frequency was not verified in this build - a fob is matched by FCC ID and part number off the original fob, and programming follows replacement. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'iccu', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'ICCU (Integrated Charging Control Unit) - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai', oemPart: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid',
rows: [
{ brand: 'Hyundai', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'ICCU (Integrated Charging Control Unit) - NOT EQUIPPED on the 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Not equipped:</b> the ICCU as a named unit belongs to Hyundai\'s E-GMP electric cars (IONIQ 5/6 family); this 2017-2022 Ioniq Hybrid is a hybrid with a separate inverter/converter arrangement, not an E-GMP ICCU - there is no ICCU to buy for this car in that form. Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Grey rows are placeholders only.'
},
{
partId: 'battery-terminal-ends', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Battery Terminal Ends - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Battery Terminal Ends - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Battery Terminal Ends - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Battery Terminal Ends - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this hybrid\'s 12V battery is integrated into the high-voltage battery pack (see the car-battery-12v entry), so conventional serviceable 12V terminal ends in the usual form were not verified in this build - no terminal form or number is printed; connections that are serviced are cleaned, proven tight, and protected on refit. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-pack', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Hybrid Battery Pack - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Hybrid Battery Pack - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Hybrid Battery Pack - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Hybrid Battery Pack - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a high-voltage hybrid battery pack IS fitted; its number was not verified in this build - a pack is condemned only on proven cell/module diagnosis by a qualified hybrid technician; high-voltage work is not a DIY job. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-fan', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Hybrid Battery Cooling Fan - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Hybrid Battery Cooling Fan - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Hybrid Battery Cooling Fan - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Hybrid Battery Cooling Fan - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a hybrid battery cooling fan IS fitted; its number was not verified in this build - a fan fault is proven by commanded operation and temperature evidence before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hybrid-battery-fan-filter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Hybrid Battery Fan Filter - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Hybrid Battery Fan Filter - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Hybrid Battery Fan Filter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Hybrid Battery Fan Filter - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a hybrid battery fan intake filter/screen IS fitted; its number was not verified in this build - the filter is inspected and cleaned first, and renewed when it will not clean; a clogged filter overheats the pack. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'battery-charger', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Battery Charger / Maintainer - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Battery Charger / Maintainer - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Battery Charger / Maintainer - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Battery Charger / Maintainer - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this is a generic accessory slot, not a Hyundai part: no Hyundai number applies and none is printed - use only a charger/maintainer whose maker rates it for this car\'s integrated 12V lithium arrangement and follow the car\'s jump/charge procedure in the owner\'s manual; a conventional lead-acid-only charger is not assumed safe here. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'A/C Compressor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'A/C Compressor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'A/C Compressor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'A/C Compressor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an electrically driven A/C compressor IS fitted on this hybrid (high-voltage driven, not belt-driven); its number was not verified in this build - a compressor is condemned on proven electrical/mechanical testing by a qualified hybrid A/C technician; use only the compressor oil the system specifies. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-desiccant', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'A/C Desiccant / Receiver-Drier - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'A/C Desiccant / Receiver-Drier - number HELD',
rows: [
{ brand: 'Hyundai', part: 'A/C Desiccant / Receiver-Drier - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'A/C Desiccant / Receiver-Drier - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> an A/C desiccant/receiver-drier element IS fitted (in-condenser or separate form not verified in this build); its number was not verified - the desiccant is renewed whenever the system is opened, and matched on removal before ordering. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blower-motor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Blower Motor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Blower Motor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Blower Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Blower Motor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a cabin blower motor IS fitted; its number was not verified in this build - a motor is condemned on proven power/ground and resistor/control testing before ordering. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'heater-core', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Heater Core - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Heater Core - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Heater Core - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Heater Core - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a heater core IS fitted; its number was not verified in this build - a core is condemned on proven leak/restriction evidence, and coolant is renewed on refit. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'blend-door-actuator', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Blend Door Actuator - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Blend Door Actuator - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Blend Door Actuator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Blend Door Actuator - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> blend/mode door actuators ARE fitted (positions differ); their numbers were not verified in this build - an actuator is condemned on proven scan/command testing by position. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-compressor-oil', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'A/C Compressor Oil - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'A/C Compressor Oil - number HELD',
rows: [
{ brand: 'Hyundai', part: 'A/C Compressor Oil - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'A/C Compressor Oil - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> this is a specification/consumable record: the A/C compressor oil type for this hybrid\'s electric compressor was not verified in a primary Hyundai source in this build, so no oil type is printed - using the wrong oil in a high-voltage electric compressor is an insulation hazard; take the oil spec from Hyundai service data for the VIN. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-o-ring', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'A/C O-Ring (by Size) - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'A/C O-Ring (by Size) - number HELD',
rows: [
{ brand: 'Hyundai', part: 'A/C O-Ring (by Size) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'A/C O-Ring (by Size) - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> A/C O-rings are sized seals, not a single Hyundai part number: no number is printed - O-rings are matched by size/material on removal and renewed whenever a joint is opened, with the system oil specified for this car. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headlight-assembly', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Headlight Assembly - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Headlight Assembly - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Headlight Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Headlight Assembly - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> headlight assemblies ARE fitted (halogen vs LED forms by trim/year differ, left/right differ); their numbers were not verified in this build - an assembly is ordered by side, year and lamp form from the actual car. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tail-light-assembly', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Tail Light Assembly - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Tail Light Assembly - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Tail Light Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Tail Light Assembly - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> tail light assemblies ARE fitted (bulb vs LED forms by trim/year differ, left/right differ); their numbers were not verified in this build - an assembly is ordered by side and lamp form from the actual car. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'turn-signal-bulb', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Turn Signal Bulb - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Turn Signal Bulb - number HELD',
rows: [
{ brand: 'SYLVANIA', part: '1157ALED.BP2 (ZEVO 1157 Amber LED, 2-pack)', dePick: true, price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B01A77TQ2S?tag=redemptionm06-20' },
{ brand: 'Hyundai', part: 'Turn Signal Bulb - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> turn signal bulbs are fitted where the lamp form is bulb-type (LED forms have no serviceable bulb); the bulb size by position/year was not verified in this build - match the bulb by the number printed on the removed bulb. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Stocked 2026-12-23 with a verified tracked row above (dated value record in the stocking batch); the remaining grey rows are placeholders only. The ZEVO LED row is the De\'s Pick LED lead; an LED turn signal can hyperflash — an LED-rated flasher or load equalizers may be needed.'
},
{
partId: 'brake-light-bulb', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Brake Light Bulb - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Brake Light Bulb - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Brake Light Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'SYLVANIA', part: '1157RLED.BP2 (ZEVO 1157 Red LED, 2-pack)', dePick: true, price: 'See today\'s price', where: 'eBay', url: 'https://www.ebay.com/itm/335736697774?campid=5339257663' },
],
companion: '<b>Held honestly:</b> brake/tail bulbs are fitted where the lamp form is bulb-type (LED forms have no serviceable bulb); the bulb size by position/year was not verified in this build - match by the number printed on the removed bulb. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Stocked 2026-12-23 with a verified tracked row above (dated value record in the stocking batch); the remaining grey rows are placeholders only. The ZEVO 1157R eBay row is value-flagged in the best-value remediation queue (beaten ~27% by non-tracked stores), so it is not a best-value claim.'
},
{
partId: 'fog-light', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fog Light - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Fog Light - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Fog Light - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Fog Light - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> fog lamps are fitted on equipped trims only (assembly and bulb forms differ); their numbers were not verified in this build - confirm the car is equipped and order by side/form from the actual car. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bulb', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'License Plate Bulb - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'License Plate Bulb - number HELD',
rows: [
{ brand: 'Hyundai', part: 'License Plate Bulb - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'License Plate Bulb - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> license plate bulbs ARE fitted (bulb size not verified in this build) - match by the number printed on the removed bulb; both bulbs are renewed together. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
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
partId: 'tpms-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'TPMS Sensor - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'TPMS Sensor - number HELD',
rows: [
{ brand: 'Hyundai', part: 'TPMS Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'TPMS Sensor - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> TPMS sensors ARE fitted (one per road wheel); their number/frequency was not verified in this build - a sensor is matched by frequency and form off the removed sensor, and relearned after replacement. When assembling any electrical connection, add dielectric grease to prevent corrosion. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spare-tire-kit', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Spare Tire & Jack Kit - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Spare Tire & Jack Kit - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Spare Tire & Jack Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Spare Tire & Jack Kit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> DUPLICATE VIEW caution: spare equipment on this car is covered in the spare-tire entry (compact spare if equipped, otherwise the Tire Mobility Kit) - this kit view is answered from that entry; order once. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-repair-kit', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Tire Repair Kit - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Tire Repair Kit - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Tire Repair Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Tire Repair Kit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> a tire repair kit (sealant/inflator) is supplied on cars without a compact spare (see the spare-tire entry); the kit\'s Hyundai number was not verified in this build - sealant has an expiry date, which is checked and the canister renewed when expired. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-mobility-kit', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Tire Mobility Kit - 2017-2022 Hyundai Ioniq Hybrid 1.6L GDI Hybrid (HELD)',
oemBrand: 'Hyundai', oemPart: 'Tire Mobility Kit - number HELD',
rows: [
{ brand: 'Hyundai', part: 'Tire Mobility Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai', part: 'Tire Mobility Kit - number HELD', price: '—', where: 'eBay', nolisting: true },
],
companion: '<b>Held honestly:</b> DUPLICATE VIEW caution: the Tire Mobility Kit is the same equipment covered in the tire-repair-kit entry on cars without a compact spare - order once, from that entry. Held honestly: no number for this part was verified in a primary Hyundai source read in this build (the 2026-12-21 whole-car research for batches 1686-1690). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'grille', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2019,
title: 'Grille — 2017–2019 Hyundai Ioniq Hybrid (AEB radar split — read the red banner)',
oemBrand: 'Hyundai (OEM)', oemPart: '86350-G2000-EB / 86350-G2000-PG4 / 86350-G2000-CR (without AEB) · 86350-G2100 / 86350-G2110 (with AEB)',
splitWarning: '<b>FITMENT SPLIT — AEB / SMART-CRUISE RADAR.</b> Check the car BEFORE you order. Cars WITH automatic emergency braking have the radar behind a <b>solid smooth center panel</b> in the grille: they take <b>86350-G2100</b> (built before 11/2017) or <b>86350-G2110</b> (built 11/2017 or later — check the build date on the driver-door jamb). Cars WITHOUT AEB have a fully open mesh center and take the <b>86350-G2000</b> grilles. The wrong side of this split does not work — a no-AEB grille blocks the radar on an AEB car.',
rows: [
{ brand: 'Replacement', part: 'RH07010044Q (CAPA certified — WITHOUT intelligent cruise / AEB; dark gray insert; replaces Hyundai 86350-G2000-PG4, PartsLink HY1200223; $146.49 at CarParts when checked 2026-12-23)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FHyundai%2FIoniq%2FReplacement%2FGrille_Assembly%2F2017%2FHybrid_SEL%2FRH07010044Q.html' },
{ brand: 'Replacement', part: 'RH07010043Q (CAPA certified — WITHOUT intelligent cruise / AEB; textured black insert; replaces Hyundai 86350-G2000-EB, PartsLink HY1200222; $166.33 at CarParts when checked 2026-12-23)', price: 'See today\'s price', where: 'CarParts.com', url: 'https://click.linksynergy.com/deeplink?id=OsxjxD8Dok8&mid=53571&murl=https%3A%2F%2Fwww.carparts.com%2Fdetails%2FHyundai%2FIoniq%2FReplacement%2FGrille_Assembly%2F2017%2FHybrid_SEL%2FRH07010043Q.html' },
{ brand: 'Hyundai (OEM)', part: '86350-G2000-EB (GENUINE Hyundai grille, glossy black, WITHOUT AEB — eBay item 176169768431; US $263.14 + $18.87 shipping from South Korea when checked 2026-12-23)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/176169768431?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Replacement', part: 'RH07010045 (WITH intelligent cruise / AEB; chrome shell, black insert; replaces Hyundai 86350-G2110, PartsLink HY1200226 — OUT OF STOCK at CarParts when checked 2026-12-23, so this slot is a search, not a listing)', price: '—', where: 'CarParts.com', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '86350-G2110 (WITH AEB, built 11/2017 or later — no verified listing when stocked 2026-12-23)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '86350-G2100 (WITH AEB, built before 11/2017 — no verified listing when stocked 2026-12-23)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '86350-G2000-PG4 (WITHOUT AEB — no verified Amazon listing when stocked 2026-12-23)', price: '—', where: 'Amazon', nolisting: true }
],
companion: 'The upper front grille (factory name: GRILLE ASSY-RADIATOR). It comes off <b>with the front bumper cover</b> — the same disassembly as the active-air-flap job in the <b>Grille Shutter</b> entry for this car, written up in full on the U100800 active-air-flap manual page. The active air flap (grille shutter) sits <b>directly behind this grille</b> — if you are in there chasing a shutter fault (DTC <b>U100800</b>), inspect both while the cover is off. <b>Which grille your car takes follows the EQUIPMENT, not the trim badge</b> — check the car itself: a solid smooth center panel in the grille means an AEB car; a fully open mesh center means no AEB; AEB cars also show Forward Collision-Avoidance in the cluster settings and carry the smart-cruise distance button on the steering wheel. WITHOUT AEB: <b>86350-G2000-EB</b> (glossy black, PartsLink HY1200222), <b>86350-G2000-PG4</b> (PartsLink HY1200223), <b>86350-G2000-CR</b> (chrome coat — 2019 cars, production 11/2018–09/2019). WITH AEB: <b>86350-G2100</b> (production 11/2016–11/2017), then <b>86350-G2110</b> (production 11/2017–09/2019, PartsLink HY1200226); the panel-only piece (86351-G2100 / 86351-G2110) splits at the same 11/2017 date. Factory part prices at HyundaiPartsDeal (part price — shipping is added at checkout): G2000-EB $348.73, G2000-PG4 $340.04, G2000-CR $318.32, G2100 $1,000.39, G2110 $1,210.04 — the genuine AEB grilles are dealer-money, which is why the aftermarket RH07010045 and the used market matter for AEB cars; on a used AEB grille, confirm the solid center panel in the photos before you pay. Aftermarket cross-check (Replacement brand, from the parts catalogs): AP 143468-03401878 = G2000-EB, AP 143468-03746864 = G2000-PG4, AP 143468-03466681 = G2110. The Plug-In Hybrid wears these same grille numbers in the factory catalog; the all-electric Ioniq has a different closed front panel and is NOT this entry. Stocked 2026-12-23.'
},
{
partId: 'grille', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2020, y1: 2022,
title: 'Grille — 2020–2022 Hyundai Ioniq Hybrid Facelift (adaptive-cruise split — read the red banner)',
oemBrand: 'Hyundai (OEM)', oemPart: '86350-G2500 (without adaptive cruise) · 86350-G2600 (with adaptive cruise)',
splitWarning: '<b>FITMENT SPLIT — ADAPTIVE CRUISE (SCC).</b> Cars WITH adaptive cruise take <b>86350-G2600</b> — its center panel is the radar window for the sensor behind the grille. Cars WITHOUT adaptive cruise take <b>86350-G2500</b>. Tell them apart: an adaptive-cruise car has the vehicle-distance button on the steering wheel and the Smart Cruise Control menu in the cluster. The wrong side of this split does not work — a non-SCC grille blocks the radar.',
rows: [
{ brand: 'Hyundai (OEM)', part: '86350-G2500 (WITHOUT adaptive cruise — GENUINE Hyundai grille, eBay item 177704901287; US $302.36 with free shipping from South Korea when checked 2026-12-23)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/177704901287?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Hyundai (OEM)', part: '86350-G2600 (WITH adaptive cruise — GENUINE Hyundai grille, eBay item 305901970018; US $245.65 + $17.62 shipping from South Korea when checked 2026-12-23)', price: 'See today\'s price', where: 'eBay',
url: 'https://www.ebay.com/itm/305901970018?mkcid=1&mkrid=711-53200-19255-0&siteid=0&campid=5339257663&toolid=10001&mkevt=1' },
{ brand: 'Hyundai (OEM)', part: '86350-G2500 (no verified CarParts listing when stocked 2026-12-23)', price: '—', where: 'CarParts.com', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '86350-G2600 (no verified Amazon listing when stocked 2026-12-23)', price: '—', where: 'Amazon', nolisting: true }
],
companion: 'The 2020-facelift front end — the 2017–2019 grilles in the other Grille entry do NOT fit these cars. Factory numbers: <b>86350-G2500</b> without adaptive cruise, <b>86350-G2600</b> with it (production 09/2019–01/2022). Factory part prices at HyundaiPartsDeal (part price — shipping added at checkout): G2500 $505.73, G2600 $510.34 — both eBay rows above are genuine Hyundai grilles at roughly half the dealer part price; they ship from South Korea, so allow extra delivery time. The SCC unit cover behind the grille is its own part, <b>86367-G2500</b> ($403.23 at HyundaiPartsDeal). Same job as the pre-facelift car: the grille comes off <b>with the front bumper cover</b>, and the active air flap (grille shutter) sits directly behind it — see the <b>Grille Shutter</b> entry and the U100800 active-air-flap manual page. The Plug-In Hybrid wears these same grille numbers in the factory catalog; the all-electric Ioniq has a different closed front panel and is NOT this entry. Stocked 2026-12-23.'
},
{
partId: 'front-bumper-bracket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2019,
title: 'Front Bumper Bracket — 2017–2019 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM)', oemPart: '86513-G2000 (Bracket-Front Bumper Side, LH) · 86555-G2000 (Bracket-Front Bumper Side Support, LH)',
rows: [
{ brand: 'Hyundai (OEM)', part: '86513-G2000 (Bracket-Front Bumper Side, LH — factory number verified 2026-12-23 in the HyundaiPartsDeal factory catalog: $16.14 there, MSRP $20.85; part price, shipping added at checkout — no verified tracked listing yet)', price: '—', where: 'eBay', nolisting: true },
{ brand: 'Hyundai (OEM)', part: '86555-G2000 (Bracket-Front Bumper Side Support, LH — factory number verified 2026-12-23 in the HyundaiPartsDeal factory catalog: $15.77 there; part price, shipping added at checkout — no verified tracked listing yet)', price: '—', where: 'eBay', nolisting: true }
],
companion: 'The small brackets that locate and hold the sides of the front bumper cover — the hardware in your hands whenever the cover comes off, which on this car is the same disassembly as the <b>Grille</b> and <b>Grille Shutter / Active Air Flap</b> jobs (see those entries — the shutter fault DTC <b>U100800</b> is written up in full on the Ioniq active-air-flap manual page). A cracked or bent side bracket is why a refitted cover sits crooked or keeps popping its corner loose. <b>86513-G2000</b> is the factory Bracket-Front Bumper Side, LH; the related <b>86555-G2000</b> is the Bracket-Front Bumper Side Support, LH — two different pieces, both left side. Both numbers were pinned from the Hyundai factory catalog (HyundaiPartsDeal) on 2026-12-23, during the price hunt for the shutter job on a 2018 Ioniq: 86513-G2000 at $16.14 (MSRP $20.85) and 86555-G2000 at $15.77 — part prices; shipping is added at checkout. The RH mirror numbers were NOT verified in that check, so they are not printed here — confirm the right side by VIN before ordering it. Stocked 2026-12-23 as a research entry: the numbers are factory-verified, tracked buy listings are still owed.'
},
{
partId: 'glow-plugs', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Glow Plugs — 2017–2022 Hyundai Ioniq Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Glow Plugs - NOT EQUIPPED',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Glow Plugs - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> every Ioniq Hybrid engine is a gasoline 1.6L GDI - there are no glow plugs on this car; ignition is by spark plugs (see the spark-plugs entry). (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'oil-pump', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oil Pump — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Oil Pump - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Oil Pump - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Oil Pump - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil pumps split by engine form; a pump is condemned on measured oil pressure evidence, not on a warning light alone. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'oil-gallery-gasket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Oil Gallery Gasket — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Oil Gallery Gasket - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Oil Gallery Gasket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Oil Gallery Gasket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. oil gallery gaskets split by engine form and position; a gallery leak is proven by pressure and dye evidence before the gasket alone is condemned. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dipstick', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Engine Oil Dipstick — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Engine Oil Dipstick - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Engine Oil Dipstick - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Engine Oil Dipstick - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the dipstick is matched by engine form and tube length; a broken or missing stick is read against the tube fitted - the level marks are only honest with the correct stick. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-oil-drain-plug', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Magnetic Oil Drain Plug — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Magnetic Oil Drain Plug - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Magnetic Oil Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Magnetic Oil Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a magnetic plug is matched by the oil pan thread size and pitch fitted; it replaces the standard drain plug (see the oil-drain-plug entry) and is renewed with its sealing washer at every oil change. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-drum', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Brake Drum — 2017–2022 Hyundai Ioniq Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Brake Drum - NOT EQUIPPED',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Brake Drum - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the service brakes on this car are discs front and rear - there is no service brake drum to buy; rear braking is the rear rotor and pads (see those entries), and the parking brake acts on the rear calipers. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'parking-brake-cable', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Parking Brake Cable — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Parking Brake Cable - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Parking Brake Cable - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. parking brake cables split by side and by model-year form (lever vs pedal/EPB forms differ across the run); a stretched or seized cable is proven at the caliper lever before the cable alone is condemned. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'brake-lines', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Steel Brake Line / Line Kit — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Steel Brake Line / Line Kit - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Steel Brake Line / Line Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. steel lines split by position and length; a line is matched by the run fitted - corroded lines are renewed in the affected run, never patched, and the system is pressure-tested and bled after. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-shaft', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Intermediate Steering Shaft — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Intermediate Steering Shaft - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Intermediate Steering Shaft - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. intermediate shafts split by model-year form; a clunk on steering input is the shaft joint, the column and the rack proven in that order before the shaft alone is condemned. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'coil-spring', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Coil Spring — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Coil Spring - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Coil Spring - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Coil Spring - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. coil springs split by front vs rear, side form and trim/weight form; springs are renewed in axle pairs and matched by the spring code fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'leaf-spring', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Leaf Spring — 2017–2022 Hyundai Ioniq Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Leaf Spring - NOT EQUIPPED',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Leaf Spring - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this car has coil springs at both ends on a multi-link rear suspension - there are no leaf springs fitted to this car. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'horn', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Horn — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Horn - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Horn - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Horn - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. horns split by tone (high/low forms) and bracket form; a dead horn is the horn, its fuse/relay and the clock spring circuit proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'backup-camera', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear View Camera — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Rear View Camera - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Rear View Camera - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Rear View Camera - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cameras split by model-year and trim form (guide-line content differs); a failed picture is the camera, its liftgate harness and the head unit proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'park-assist-sensor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Park Assist Sensor — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Park Assist Sensor - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Park Assist Sensor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. sensors split by position (corner vs centre) and bumper form, and are colour-matched on painted forms; a sensor fault is the sensor and its bumper harness proven before replacement. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'exhaust-hanger', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Exhaust Hanger / Insulator — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Exhaust Hanger / Insulator - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Exhaust Hanger / Insulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Exhaust Hanger / Insulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hangers split by position along the exhaust run; a sagging or knocking exhaust is the hangers inspected position by position before any pipe is condemned. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'flywheel-flexplate', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Flywheel / Flexplate — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Flywheel / Flexplate - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Flywheel / Flexplate - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Flywheel / Flexplate - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this hybrid DCT car couples the engine through its engine-clutch/flywheel assembly, splitting by engine and transaxle form; it is matched by VIN only - judder is the clutch assembly, mounts and software proven before the hardware is condemned. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'driveshaft', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Driveshaft / Prop Shaft — 2017–2022 Hyundai Ioniq Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Driveshaft / Prop Shaft - NOT EQUIPPED',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Driveshaft / Prop Shaft - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Driveshaft / Prop Shaft - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this is a front-wheel-drive transaxle car - there is no longitudinal driveshaft or prop shaft; drive reaches the front wheels through the half-shafts (see the half-shaft-drive-axle entry). (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'magnetic-transmission-drain-plug', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Magnetic Transmission Drain Plug — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Magnetic Transmission Drain Plug - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Magnetic Transmission Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a magnetic plug for the DCT transaxle is matched by the case thread size and pitch fitted; it replaces the standard drain plug and is renewed with its sealing washer at a fluid change. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'magnetic-differential-drain-plug', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Magnetic Differential Drain Plug — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Magnetic Differential Drain Plug - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Magnetic Differential Drain Plug - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the differential is integral to the DCT transaxle case on this car - a magnetic plug is matched by the case thread fitted, and the transaxle fluid entry governs the fill; there is no separate differential housing plug form beyond the case plugs. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'transmission-dipstick', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Transmission Dipstick — 2017–2022 Hyundai Ioniq Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Transmission Dipstick - NOT EQUIPPED',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Transmission Dipstick - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> the 6-speed dual-clutch transaxle on this car is a sealed unit with no dipstick - fluid level is set by the level-check procedure at the case plugs, never by a stick; there is no dipstick to buy for this car. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'hood-support-strut', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Hood Support Strut — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Hood Support Strut - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Hood Support Strut - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Hood Support Strut - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood support splits by form fitted (strut vs prop-rod forms differ by trim/year); a strut that will not hold the hood is renewed in the form fitted - never trust a weak strut over your head. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'interior-light-bulb', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Interior Light Bulbs — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Interior Light Bulbs - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Interior Light Bulbs - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. interior bulbs split by position (map, dome, vanity, cargo forms differ); an LED upgrade matched to the verified bulb size for each position is the house pick and is owed as the lead row for this entry - the stock bulb stays listed below it once hunted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wiper-arm', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Wiper Arm — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Wiper Arm - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Wiper Arm - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Wiper Arm - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. wiper arms split by side (driver vs passenger forms and lengths differ) and by rear form; an arm is matched by side and the blade fitting fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-evaporator', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'A/C Evaporator Core — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'A/C Evaporator Core - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'A/C Evaporator Core - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. evaporator cores split by model-year form; a core leak is proven by dye/electronic leak evidence at the drain before the dash comes out for the core. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'ac-expansion-valve', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'A/C Expansion Valve / Orifice Tube — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'A/C Expansion Valve / Orifice Tube - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'A/C Expansion Valve / Orifice Tube - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this car meters refrigerant with an expansion valve form splitting by model year; a valve fault is proven by gauge pressures before the valve alone is condemned. The hybrid A/C system uses the correct refrigerant oil only - the wrong oil can damage the electric compressor. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-center-cap', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Wheel Center Cap — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Wheel Center Cap - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Wheel Center Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. center caps split by wheel form (steel vs alloy wheel covers and cap diameters differ); a cap is matched by the wheel fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Hood — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Hood - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Hood - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Hood - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hoods split by model-year form and are matched by the panel fitted - on this hybrid the hood is a light panel; hinges, latch and alignment are judged with the panel, and paint is matched by the paint code. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-hinges', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Hood Hinges — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Hood Hinges - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Hood Hinges - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Hood Hinges - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood hinges split by side; a hinge is matched by side fitted - a sprung hinge shows as a hood that will not sit flush at the cowl. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-latch', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Hood Latch — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Hood Latch - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Hood Latch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Hood Latch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the latch splits by model-year form and cable content; a hood that will not catch is the latch, its cable and the alignment proven in that order. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-cover', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Front Bumper Cover — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Front Bumper Cover - number HELD',
rows: [
{ brand: 'BUMPERS THAT DELIVER - Painted to match (2017-2019, HY1000222) - paint code from your door-jamb label, picked at order', part: 'HY1000222.BTD.P painted', price: 'See today\'s price', where: 'Amazon', url: 'https://www.amazon.com/dp/B0DFCZFKQ9?tag=redemptionm06-20' },
{ brand: 'Hyundai (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Front Bumper Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front covers split by model-year facelift form and by sensor/trim content (park-sensor and radar forms differ); a cover is matched by the form and content fitted and painted by the paint code. Cars with automatic emergency braking carry content behind the cover - see the grille entry\'s AEB split before ordering front-end panels. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-cover', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Bumper Cover — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Rear Bumper Cover - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Rear Bumper Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear covers split by model-year form and sensor content; a cover is matched by the form fitted and painted by the paint code. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-bumper-reinforcement', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Front Bumper Reinforcement — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Front Bumper Reinforcement - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Front Bumper Reinforcement - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front reinforcements (bumper bars) split by model-year form; a bent bar is crash evidence - the bar, its absorbers and the core support are judged together, never straightened and reused. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-bumper-reinforcement', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Bumper Reinforcement — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Rear Bumper Reinforcement - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Rear Bumper Reinforcement - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear reinforcements split by model-year form; a bent bar is crash evidence and is renewed with its absorbers judged together. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-fender', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Front Fender — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Front Fender - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Front Fender - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Front Fender - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front fenders split by side and model-year form; a fender is matched by side and painted by the paint code fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-quarter-panel', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Quarter Panel — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Rear Quarter Panel - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Rear Quarter Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear quarter panels split by side; a quarter is a weld-on panel matched by side - this is body-shop work, judged with the inner structure behind it. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'front-door', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Front Door Shell — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Front Door Shell - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Front Door Shell - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Front Door Shell - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. front door shells split by side; a shell is matched by side and painted by the paint code - hinges, latch, regulator and glass transfer or renew judged piece by piece. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-door', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Door Shell — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Rear Door Shell - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Rear Door Shell - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Rear Door Shell - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rear door shells split by side; a shell is matched by side and painted by the paint code fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-handle-exterior', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Exterior Door Handle — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Exterior Door Handle - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Exterior Door Handle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. exterior handles split by door, side and content (smart-key button forms differ); a handle is matched by side and content fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-latch', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Door Latch — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Door Latch - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Door Latch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Door Latch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door latches split by door and side and carry the lock actuator content on most forms; a latch fault is the latch, its cables and the actuator circuit proven together. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-hinge', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Door Hinge — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Door Hinge - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Door Hinge - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Door Hinge - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door hinges split by door, side and upper vs lower form; a sagging door is the hinges and the check strap judged together. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-check', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Door Check Strap — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Door Check Strap - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Door Check Strap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Door Check Strap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door checks split by door and side; a door that will not hold its detent or cracks loudly is the check strap on that door. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-lid', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Trunk Lid — 2017–2022 Hyundai Ioniq Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Trunk Lid - NOT EQUIPPED',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Trunk Lid - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Trunk Lid - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this car is a 5-door hatchback - there is no separate trunk lid; the rear opening panel is the liftgate (see the liftgate entry). (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'liftgate', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Liftgate / Hatch — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Liftgate / Hatch - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Liftgate / Hatch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Liftgate / Hatch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the liftgate splits by model-year form and content (wiper, camera and spoiler forms differ); the panel is matched by content fitted and painted by the paint code, and its support struts are judged with it (see the liftgate-support-strut entry). (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tailgate', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Tailgate (Truck) — 2017–2022 Hyundai Ioniq Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Tailgate (Truck) - NOT EQUIPPED',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Tailgate (Truck) - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Tailgate (Truck) - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this is a hatchback car, not a pickup - there is no tailgate fitted; the rear panel is the liftgate (see the liftgate entry). (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'rocker-panel', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rocker Panel — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Rocker Panel - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Rocker Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Rocker Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. rocker panels split by side; a rocker is matched by side - rust or crush at the rocker is structural evidence judged with the pinch weld behind it. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'emblems', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Emblems & Nameplates — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Emblems & Nameplates - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Emblems & Nameplates - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. emblems split by position and nameplate form (hybrid badging differs by trim); an emblem is matched by position and the badge fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'fuel-door', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fuel Filler Door — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Fuel Filler Door - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Fuel Filler Door - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Fuel Filler Door - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. fuel doors split by model-year form; a door is matched by the form fitted and painted by the paint code - a door that will not open is the door, its cable/actuator and the release proven in that order. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cowl-panel', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Cowl Panel — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Cowl Panel - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Cowl Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Cowl Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. cowl panels split by model-year form; a cowl is matched by the form fitted - blocked cowl drains are the usual cause of water at the front footwells and are cleared before panels are blamed. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rear-window-glass', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Window Glass (Backlite) — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Rear Window Glass (Backlite) - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Rear Window Glass (Backlite) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the rear glass is the liftgate glass, splitting by content (defroster and wiper forms); glass is matched by the glass code fitted - glass work is matched to the content on the car. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-regulator', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Window Regulator — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Window Regulator - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Window Regulator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. regulators split by door and side; a slow or dropped window is the regulator, motor and run channel proven together before any one is condemned. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-motor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Window Motor — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Window Motor - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Window Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Window Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. window motors split by door and side; a motor is condemned on power-and-ground evidence at its connector, not on a dead switch alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-switch', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Power Window Switch — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Power Window Switch - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Power Window Switch - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Power Window Switch - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. switches split by position (master driver form vs single-door forms); a switch fault is the switch, the motor and the door harness proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-mirror-glass', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Side Mirror Glass — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Side Mirror Glass - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Side Mirror Glass - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirror glass splits by side and content (heated and indicator forms differ); glass is matched by side and content fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'rearview-mirror', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Interior Rearview Mirror — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Interior Rearview Mirror - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Interior Rearview Mirror - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. interior mirrors split by content (dimming and telematics forms differ); a mirror is matched by the content fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-glass', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Sunroof Glass Panel — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Sunroof Glass Panel - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Sunroof Glass Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunroof was an option form on this range - cars without the option have no sunroof glass to buy; on fitted cars the glass splits by sunroof form. The car fitted is the referee. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-motor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Sunroof Motor — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Sunroof Motor - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Sunroof Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Sunroof Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunroof was an option form on this range - cars without the option have no sunroof motor to buy; on fitted cars the motor splits by sunroof form and is condemned on power evidence at its connector. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'washer-nozzles', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Windshield Washer Nozzles — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Windshield Washer Nozzles - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Windshield Washer Nozzles - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. washer nozzles split by position (windshield vs rear forms differ); a weak spray is the nozzle, the hose check valves and the pump proven in that order. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Seat Belt Assembly — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Seat Belt Assembly - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Seat Belt Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat belts split by seat position, side and colour form and carry pretensioner content; this is a safety system part - matched by VIN, position and colour only, and deployed or fault-coded units are renewed never repaired. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-belt-buckle', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Seat Belt Buckle — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Seat Belt Buckle - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Seat Belt Buckle - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. buckles split by seat position and side and carry switch content; a buckle is matched by position and content fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-track', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Seat Track / Adjuster — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Seat Track / Adjuster - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Seat Track / Adjuster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. seat tracks split by seat (driver vs passenger) and by manual vs power form; a track is matched by seat and form fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-motor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Power Seat Motor — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Power Seat Motor - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Power Seat Motor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Power Seat Motor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. power seat motors split by seat and by function (slide, recline, height forms differ); a motor is condemned on power evidence at its connector. Cars with manual seats have no seat motor to buy - the seat fitted is the referee. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headrest', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Headrest — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Headrest - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Headrest - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Headrest - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headrests split by seat position and trim/colour form; a headrest is matched by position and the trim code fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'dashboard', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Dashboard / Instrument Panel — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Dashboard / Instrument Panel - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Dashboard / Instrument Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. dash panels split by colour/trim form; a panel is matched by the trim code fitted - dash work disturbs airbag content, so the battery is disconnected and the system discharged first. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'instrument-cluster', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Instrument Cluster — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Instrument Cluster - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Instrument Cluster - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Instrument Cluster - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. clusters split by model-year and trim form (display content differs); a cluster is matched by form fitted and is condemned on power and network evidence, not on a gauge complaint alone. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'center-console', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Center Console — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Center Console - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Center Console - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Center Console - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. consoles split by trim form and content; a console piece is matched by the trim code fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-panel', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Interior Door Panel — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Interior Door Panel - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Interior Door Panel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Interior Door Panel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door panels split by door, side and trim/colour form; a panel is matched by door, side and trim code fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'carpet', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Carpet / Floor Liner — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Carpet / Floor Liner - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Carpet / Floor Liner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. carpet and floor liner sets split by colour and trim form; a set is matched by colour code and the floor fitted - the trim code is the referee. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'headliner', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Headliner — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Headliner - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Headliner - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Headliner - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. headliners split by sunroof vs no-sunroof form and by colour; a headliner is matched by the roof fitted - a sagging liner is the board and its clips judged together. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sun-visor', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Sun Visor — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Sun Visor - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Sun Visor - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Sun Visor - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2138-2141). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. sun visors split by side and by mirror/light form; a visor is matched by side and the mirror content fitted. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'water-pump-union', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Water Pump Union Pipe — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Water Pump Union Pipe - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Water Pump Union Pipe - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Water Pump Union Pipe - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the union pipe/connector splits by engine form; on this engine the coolant outlet/union area is judged with the water pump and thermostat housing - a coolant leak is pressure-proven to the exact joint before any pipe is condemned, and O-rings at every disturbed joint are renewed, never reused. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'glove-box', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Glove Box Door / Assembly — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Glove Box Door / Assembly - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Glove Box Door / Assembly - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. glove box doors split by colour/trim form and damper form; a door is matched by the trim code fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Steering Wheel — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Steering Wheel - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Steering Wheel - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Steering Wheel - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. steering wheels split by trim form and content (controls, heating forms differ); a wheel is matched by content fitted - wheel work disturbs airbag content, so the battery is disconnected and the system discharged first. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'airbag-module', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Airbag Module — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Airbag Module - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Airbag Module - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Airbag Module - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. airbag modules split by position and model-year form; this is a safety system part - matched by VIN only, deployed or fault-coded units are renewed never repaired, and the system is discharged before work. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'clock-spring', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Clock Spring (SRS) — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Clock Spring (SRS) - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Clock Spring (SRS) - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. clock springs split by model-year and content form (steering controls/heating differ); a spring is condemned on circuit evidence through the wheel controls/horn/airbag circuit, and the wheels are centred before removal so the new spring is not pre-wound off-centre. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'shift-knob', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Shift Knob — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Shift Knob - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Shift Knob - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Shift Knob - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. this DCT car shifts by a conventional lever form splitting by trim; a knob is matched by the lever fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'pedal-pads', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Pedal Pads — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Pedal Pads - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Pedal Pads - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Pedal Pads - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. pedal pads split by pedal (brake vs accelerator forms differ); a pad is matched by pedal fitted - a worn smooth brake pad is a slip hazard and is renewed on sight. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'body-side-molding', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Body Side Molding — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Body Side Molding - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Body Side Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Body Side Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. body side moldings split by door/position and colour form; a molding is matched by position and painted by the paint code fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-trim-molding', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Window Surround / Belt Molding — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Window Surround / Belt Molding - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Window Surround / Belt Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. belt moldings split by door and side; a molding is matched by door and side fitted - lifting belt molding is the usual water path into the door. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'wheel-arch-molding', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Fender / Wheel Arch Molding — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Fender / Wheel Arch Molding - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Fender / Wheel Arch Molding - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. arch moldings split by front vs rear and side; a molding is matched by arch and side fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mud-guards', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Mud Guards / Splash Guards — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Mud Guards / Splash Guards - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Mud Guards / Splash Guards - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mud guards split by front vs rear and are sold in axle sets on most forms; a set is matched by the wheel/arch fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'side-step', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Running Boards / Side Steps — 2017–2022 Hyundai Ioniq Hybrid (NOT EQUIPPED)',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Running Boards / Side Steps - NOT EQUIPPED',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Running Boards / Side Steps - NOT EQUIPPED', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Running Boards / Side Steps - NOT EQUIPPED', price: '—', where: 'eBay', nolisting: true }
],
companion: '<b>Verified negative:</b> this is a low hatchback car with no factory running boards or side steps fitted - there is no side step to buy for this car. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Verified negative - counts as covered: this part type is not fitted to this car, so there is nothing to buy for it. Confirm by VIN before ordering. Grey rows are placeholders only.'
},
{
partId: 'roof-rack', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Roof Rails & Cross Bars — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Roof Rails & Cross Bars - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Roof Rails & Cross Bars - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. roof rails and cross bars split by roof form (sunroof vs plain roof forms differ); bars are matched by the roof fitted and their load rating is the rating of the system fitted, never assumed. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'license-plate-bracket', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'License Plate Bracket — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'License Plate Bracket - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'License Plate Bracket - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'License Plate Bracket - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. plate brackets split by front vs rear form; a bracket is matched by position fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'antenna', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Antenna Mast — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Antenna Mast - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Antenna Mast - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Antenna Mast - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. antennas split by roof form and content (shark-fin telematics/radio forms differ); a poor radio/GPS complaint is the antenna, its cable and the head unit proven in that order. When assembling any electrical connection, add dielectric grease to prevent corrosion. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'mirror-cap', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Side Mirror Cover / Cap — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Side Mirror Cover / Cap - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Side Mirror Cover / Cap - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. mirror caps split by side and content (indicator forms differ) and are painted by the paint code; a cap is matched by side and content fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'spoiler', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Rear Spoiler — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Rear Spoiler - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Rear Spoiler - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Rear Spoiler - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the rear spoiler is integral to the liftgate form on most trims, splitting by model-year form where separate; a spoiler piece is matched by the liftgate fitted and painted by the paint code. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'door-weatherstrip', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Door Weatherstrip Seal — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Door Weatherstrip Seal - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Door Weatherstrip Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. door weatherstrips split by door and side; a seal is matched by door and side fitted - wind noise/water is the seal, its clips and door alignment proven together. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'trunk-weatherstrip', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Trunk / Liftgate / Tailgate Weatherstrip — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Trunk / Liftgate / Tailgate Weatherstrip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. the liftgate weatherstrip is one seal form for the hatch opening; a leak is the seal, its seam and liftgate alignment proven together. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'window-channel-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Window Run Channel Seal — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Window Run Channel Seal - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Window Run Channel Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. run channel seals split by door; a seal is matched by door fitted - slow glass is the channel, regulator and motor proven together. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'windshield-weatherstrip', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Windshield Seal / Weatherstrip — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Windshield Seal / Weatherstrip - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Windshield Seal / Weatherstrip - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. windshield seals split by model-year form; glass work is matched to the seal form fitted - a windshield leak is the seal/bond proven by water test before glass is blamed. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'hood-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Hood Seal — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Hood Seal - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Hood Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Hood Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. hood seals split by position along the cowl/hood edge; a seal is matched by position fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunroof-seal', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Sunroof Seal — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Sunroof Seal - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Sunroof Seal - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Sunroof Seal - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. a sunroof was an option form on this range - cars without the option have no sunroof seal to buy; on fitted cars the seal splits by sunroof form and a leak is the seal and the drains proven together. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'floor-mats', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Floor Mats — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Floor Mats - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Floor Mats - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Floor Mats - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). floor mats are a custom-fit accessory for this car - no Hyundai OE part number is printed for a universal mat; a fitted set is matched by floor form (hybrid floor differs) and the driver mat is always clipped on its retainers, never loose over the pedals. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'seat-covers', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Seat Covers — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Seat Covers - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Seat Covers - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Seat Covers - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). seat covers are a custom-fit accessory - matched by seat form and airbag content: covers on seats with seat airbags must be airbag-compatible forms, never a universal cover over a seat-airbag seam. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'sunshade', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Windshield Sunshade — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Windshield Sunshade - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Windshield Sunshade - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). a sunshade is a universal/custom-fit accessory - no Hyundai OE part number exists for it; a shade is matched by windshield size fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'phone-mount', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Phone Mount — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Phone Mount - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Phone Mount - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Phone Mount - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). a phone mount is a universal accessory - no Hyundai OE part number exists for it; a mount is chosen so it never blocks the driver view, airbag zones or controls. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'jump-starter', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Portable Jump Starter — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Portable Jump Starter - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Portable Jump Starter - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). a portable jump starter is a universal 12V accessory - no Hyundai OE part number exists for it; this hybrid is jump-started only at the 12V battery/jump points in the manual, never at the hybrid battery. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'tire-inflator', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Portable Tire Inflator — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Portable Tire Inflator - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Portable Tire Inflator - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). a portable inflator is a universal 12V accessory - no Hyundai OE part number exists for it; tyre pressures are set to the door-jamb placard for the tyre fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'cargo-organizer', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Cargo Organizer / Net — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Cargo Organizer / Net - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Cargo Organizer / Net - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). cargo organizers/nets split by cargo-area form on fitted accessory forms; an organizer is matched by the cargo floor fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'steering-wheel-cover', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Steering Wheel Cover — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Steering Wheel Cover - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Steering Wheel Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). a steering wheel cover is a universal accessory - no Hyundai OE part number exists for it; a cover is matched by wheel diameter and must never slip on the rim. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'key-fob-cover', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Key Fob Cover / Case — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Key Fob Cover / Case - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Key Fob Cover / Case - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). a fob cover is a universal accessory case for this car smart key - no Hyundai OE part number exists for it; a cover is matched by the fob button form fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'roadside-kit', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Roadside Emergency Kit — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Roadside Emergency Kit - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Roadside Emergency Kit - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). a roadside kit is a universal accessory kit - contents, not a vehicle part number, are the specification; this car also carries its tyre mobility kit (see that entry). (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: 'car-cover', make: 'Hyundai', model: 'Ioniq Hybrid', motor: 'Hybrid', y0: 2017, y1: 2022,
title: 'Car Cover — 2017–2022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Car Cover - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Car Cover - number HELD', price: '—', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Car Cover - number HELD', price: '—', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no number for this part was verified in a primary Hyundai source read in this build (2026-12-25 Ioniq Hybrid research, batches 2142-2145). a car cover is a universal/custom-fit accessory - no Hyundai OE part number exists for it; a cover is matched by body form (hatchback) fitted. (2017-2022 Hyundai Ioniq Hybrid, AE generation, 1.6L G4FD GDI Atkinson-cycle GAS hybrid, 6-speed dual-clutch automatic, FWD 5-door hatchback - the vehicle fitted is the referee) Confirm fit before ordering. Grey rows are placeholders only - live rows owed behind the best-value gate with dated value records.'
},
{
partId: "front-door-glass-right", make: "Hyundai", model: "Ioniq Hybrid", y0: 2017, y1: 2022,
title: "Front Door Glass — Right (Passenger) — 2017–2022 Hyundai Ioniq Hybrid",
oemBrand: "Hyundai (OEM)", oemPart: "82420-G2050",
rows: [
{ brand: "JC Whitney (aftermarket)", part: "82420-G2050", price: '\u2014', where: "CarParts.com", nolisting: true },
{ brand: "Aftermarket", part: "82420-G2050", price: '\u2014', where: "Amazon", nolisting: true },
{ brand: "Hyundai OEM (used)", part: "82420-G2050", price: '\u2014', where: "eBay", nolisting: true }
],
companion: "VERIFIED on the Hyundai OEM Parts Direct 'Glass – Front Door' page, 2018 Ioniq Hybrid: 'Door Glass, Right — Hyundai' = 82420-G2050. The US page states NO tint/solar split for this number. (Non-US factory data shows a G2030 'FR DR GLASS – TINTED' variant for other markets — NOT the US number and not printed as one.) NAGS cross NOT FOUND. <b>Cross:</b> NAGS: NOT FOUND (hunt owed — glass-distributor cross-reference) ⚠️ SIDE: RIGHT (passenger) only — LEFT is 82410-G2050, a different part. REPLACES (part of) the legacy door-glass HELD entry. File under NEW partId front-door-glass-right. OE VERIFIED primary — single US-catalog number, no split stated. Rows grey — listing hunt owed. Glass entries carry no painted-to-match option — glass is tint/variant matched, never painted. Local glass shops are context only; buy rows here follow the normal verified-listing + best-value gate, and listing hunts for this entry are owed."
},
{
partId: "front-door-glass-left", make: "Hyundai", model: "Ioniq Hybrid", y0: 2017, y1: 2022,
title: "Front Door Glass — Left (Driver) — 2017–2022 Hyundai Ioniq Hybrid",
oemBrand: "Hyundai (OEM)", oemPart: "82410-G2050",
rows: [
{ brand: "JC Whitney (aftermarket)", part: "82410-G2050", price: '\u2014', where: "CarParts.com", nolisting: true },
{ brand: "Aftermarket", part: "82410-G2050", price: '\u2014', where: "Amazon", nolisting: true },
{ brand: "Hyundai OEM (used)", part: "82410-G2050", price: '\u2014', where: "eBay", nolisting: true }
],
companion: "VERIFIED on the Hyundai OEM Parts Direct 'Glass – Front Door' page, 2018 Ioniq Hybrid: 'Door Glass, Left — Hyundai' = 82410-G2050. No tint/solar split stated on the US page. NAGS cross NOT FOUND. <b>Cross:</b> NAGS: NOT FOUND (hunt owed) ⚠️ SIDE: LEFT (driver) only — RIGHT is 82420-G2050, a different part. REPLACES (part of) the legacy door-glass HELD entry. File under NEW partId front-door-glass-left. OE VERIFIED primary — single US number. Rows grey — listing hunt owed. Glass entries carry no painted-to-match option — glass is tint/variant matched, never painted. Local glass shops are context only; buy rows here follow the normal verified-listing + best-value gate, and listing hunts for this entry are owed."
},
{
partId: "rear-door-glass-right", make: "Hyundai", model: "Ioniq Hybrid", y0: 2017, y1: 2022,
title: "Rear Door Glass — Right (Passenger) — 2017–2022 Hyundai Ioniq Hybrid (HELD)",
oemBrand: "Hyundai", oemPart: "Rear Door Glass — Right (Passenger) - number HELD",
rows: [
{ brand: "Hyundai OEM (used)", part: "Rear Door Glass — Right (Passenger) - number HELD", price: '\u2014', where: "eBay", nolisting: true }
],
companion: "<b>Held honestly:</b> this glass IS fitted to this car, but its factory number was not verified in a primary catalog read for the 2026-12-27 glass-expansion build — no number is printed rather than guessed. Confirm by VIN at a dealer or glass shop (glass is ordered by NAGS number there) before ordering. Hunt owed: VIN-level Hyundai dealer lookup for the US 2018 Ioniq Hybrid movable rear door glass. This is exactly the trap the verified-only rule exists for: three plausible suffixes, no primary US source — the entry stays HELD until one is read. ⚠️ HELD: US OE number unverified — do not order from the non-US leads in the status field. ⚠️ SIDE: RIGHT — LEFT is a different part, own entry. HELD — the MOVABLE rear door glass does not appear on the US dealer catalog 'Glass – Rear Door' page read 2026-12-27 (the page runs clips/channels/division channels and the FIXED glass only). File under NEW partId rear-door-glass-right as grey HELD. Conflicting non-US leads exist (83420-G2010 tinted / 83420-G2020 solar-control in PartSouq factory data for other markets; 83420-G2070 on used AE donors) — NONE is a US-catalog verification and NONE is printed as the number. Glass entries carry no painted-to-match option — glass is tint/variant matched, never painted. Local glass shops are context only; buy rows here follow the normal verified-listing + best-value gate, and listing hunts for this entry are owed."
},
{
partId: "rear-door-glass-left", make: "Hyundai", model: "Ioniq Hybrid", y0: 2017, y1: 2022,
title: "Rear Door Glass — Left (Driver) — 2017–2022 Hyundai Ioniq Hybrid (HELD)",
oemBrand: "Hyundai", oemPart: "Rear Door Glass — Left (Driver) - number HELD",
rows: [
{ brand: "Hyundai OEM (used)", part: "Rear Door Glass — Left (Driver) - number HELD", price: '\u2014', where: "eBay", nolisting: true }
],
companion: "<b>Held honestly:</b> this glass IS fitted to this car, but its factory number was not verified in a primary catalog read for the 2026-12-27 glass-expansion build — no number is printed rather than guessed. Confirm by VIN at a dealer or glass shop (glass is ordered by NAGS number there) before ordering. Hunt owed: VIN-level Hyundai dealer lookup, US 2018 Ioniq Hybrid. ⚠️ HELD: US OE number unverified. ⚠️ SIDE: LEFT — RIGHT is a different part, own entry. HELD — same as the right: movable rear door glass absent from the US catalog page read; non-US leads conflict. File under NEW partId rear-door-glass-left as grey HELD. Glass entries carry no painted-to-match option — glass is tint/variant matched, never painted. Local glass shops are context only; buy rows here follow the normal verified-listing + best-value gate, and listing hunts for this entry are owed."
},
{
partId: "rear-door-quarter-glass-right", make: "Hyundai", model: "Ioniq Hybrid", y0: 2017, y1: 2022,
title: "Quarter Window Glass — Right (Rear Door Fixed Glass) — 2017–2022 Hyundai Ioniq Hybrid",
oemBrand: "Hyundai (OEM)", oemPart: "83427-G2020",
rows: [
{ brand: "JC Whitney (aftermarket)", part: "83427-G2020", price: '\u2014', where: "CarParts.com", nolisting: true },
{ brand: "Hyundai OEM (used)", part: "83427-G2020", price: '\u2014', where: "eBay", nolisting: true }
],
companion: "VERIFIED: the FIXED glass in the rear door = 83427-G2020 (RH) on the US catalog page. This is the small fixed pane behind the movable door glass — not the movable glass (whose US number is unverified, separate HELD entry). NAGS cross NOT FOUND. <b>Cross:</b> NAGS: NOT FOUND (hunt owed) ⚠️ FIXED rear-door pane — not the movable door glass. ⚠️ SIDE: RIGHT only — LEFT is 83417-G2020. NEW ENTRY. File under NEW partId quarter-window-glass-right. OE VERIFIED primary (Hyundai OEM Parts Direct 'Glass – Rear Door', 2018 Ioniq Hybrid). Rows grey — listing hunt owed. REPLACES (with the left entry) the legacy quarter-window-glass HELD entry. Glass entries carry no painted-to-match option — glass is tint/variant matched, never painted. Local glass shops are context only; buy rows here follow the normal verified-listing + best-value gate, and listing hunts for this entry are owed."
},
{
partId: "rear-door-quarter-glass-left", make: "Hyundai", model: "Ioniq Hybrid", y0: 2017, y1: 2022,
title: "Quarter Window Glass — Left (Rear Door Fixed Glass) — 2017–2022 Hyundai Ioniq Hybrid",
oemBrand: "Hyundai (OEM)", oemPart: "83417-G2020",
rows: [
{ brand: "JC Whitney (aftermarket)", part: "83417-G2020", price: '\u2014', where: "CarParts.com", nolisting: true },
{ brand: "Hyundai OEM (used)", part: "83417-G2020", price: '\u2014', where: "eBay", nolisting: true }
],
companion: "VERIFIED: fixed rear-door glass LH = 83417-G2020, Hyundai OEM Parts Direct 'Glass – Rear Door', 2018 Ioniq Hybrid. NAGS cross NOT FOUND. <b>Cross:</b> NAGS: NOT FOUND (hunt owed) ⚠️ FIXED rear-door pane — not the movable door glass. ⚠️ SIDE: LEFT only — RIGHT is 83427-G2020. NEW ENTRY. File under NEW partId quarter-window-glass-left. OE VERIFIED primary. Rows grey — listing hunt owed. Replaces (with the right entry) the legacy quarter-window-glass HELD entry. Glass entries carry no painted-to-match option — glass is tint/variant matched, never painted. Local glass shops are context only; buy rows here follow the normal verified-listing + best-value gate, and listing hunts for this entry are owed."
},
{
partId: 'engine-assembly', make: 'Hyundai', model: 'Ioniq Hybrid', engine: '1.6L', y0: 2017, y1: 2022,
title: 'Engine Assembly (Complete / Long Block) \u2014 2017\u20132022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Engine Assembly (Complete / Long Block) - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Engine Assembly (Complete / Long Block) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Hyundai source read in this build (2026-12-28 engine/transmission assembly stocking, batches 2516-2520). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. The catalogued car is the Ioniq Hybrid/PHEV: 1.6L Kappa GDI Atkinson-cycle I4 GAS hybrid, timing-chain driven. A complete-engine job is the long block only - the hybrid starter-generator, transaxle-mounted motor and battery are separate assemblies. The Ioniq Electric has NO engine (see its own entries).  Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
},
{
partId: 'transmission-assembly', make: 'Hyundai', model: 'Ioniq Hybrid', engine: '1.6L', y0: 2017, y1: 2022,
title: 'Transmission Assembly (Complete) \u2014 2017\u20132022 Hyundai Ioniq Hybrid',
oemBrand: 'Hyundai (OEM reference)', oemPart: 'Transmission Assembly (Complete) - number HELD',
rows: [
{ brand: 'Hyundai (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'Amazon', nolisting: true },
{ brand: 'Hyundai (OEM reference)', part: 'Transmission Assembly (Complete) - number HELD', price: '\u2014', where: 'eBay', nolisting: true }
],
companion: 'Held honestly: no assembly number for this part was verified in a primary Hyundai source read in this build (2026-12-28 engine/transmission assembly stocking, batches 2516-2520). Numbers in secondary/aftermarket sources are discovery only and are NOT printed. This car takes a 6-speed dual-clutch transmission (DCT, EcoShift) with the traction motor integrated into the transaxle - not a torque-converter automatic and not a CVT. A replacement carries a core charge and the job carries DCT clutch engagement relearn / TCM programming after install.  Both lanes are owed behind the best-value gate with dated value records: new/remanufactured AND used (yard-network) options. Confirm by VIN before ordering. Grey rows are placeholders only - live rows owed.'
}
], [203,204,205,206,207,208,209,210,211,212,213,400,401,402,4441,9829,9830,9831,9832,9833,9834,9835,9836,9837,9838,9839,9840,9841,9842,9843,9844,9845,9846,9847,9848,9849,9850,29269,29270,29271,29272,29273,29274,29275,29276,29277,29278,29279,29280,29281,29282,29283,29284,29285,29286,29287,29288,29289,29290,29291,29292,29293,29294,29295,29296,29297,29298,29299,29300,29301,29302,29303,29304,29305,29306,29307,29308,29309,29310,29311,29312,29313,29314,29315,29316,29317,29318,29319,29320,29321,29322,29323,29324,29325,29326,29327,29328,29329,29330,29331,29332,29333,29334,29335,29336,29337,29338,29339,29340,29341,29342,29343,29344,29345,29346,29347,29348,29349,29350,29351,29352,29353,29354,29355,29356,29357,29358,29359,29360,29361,29362,29363,29364,29365,29366,29367,29368,29369,29370,29371,29372,29373,29374,29375,29376,29377,29378,29379,29380,29381,29382,29383,29384,29385,29386,29387,29388,29389,29390,29391,29392,29393,29394,29395,29396,29397,29398,29399,29400,29401,29402,29403,29404,29405,29406,29407,29408,29409,29410,29411,29412,29413,29414,29415,29416,29417,29418,29419,29420,29421,29422,29423,29424,29425,29426,29427,29428,29429,29430,29431,29432,29433,29434,29435,29436,29437,29438,29439,29440,29441,29442,29443,29444,29445,29446,29447,29448,29449,29450,29451,29452,29453,29454,29455,29456,29457,31997,31998,31999,34925,34926,34927,34928,34929,34930,34931,34932,34933,34934,34935,34936,34937,34938,34939,34940,34941,34942,34943,34944,34945,34946,34947,34948,34949,34950,34951,34952,34953,34954,34955,34956,34957,34958,34959,34960,34961,34962,34963,34964,34965,34966,34967,34968,34969,34970,34971,34972,34973,34974,34975,34976,34977,34978,34979,34980,34981,34982,34983,34984,34985,34986,34987,34988,34989,34990,34991,34992,34993,34994,34995,34996,34997,34998,34999,35000,35001,35002,35003,35004,35005,35006,35007,35008,35009,35010,35011,35012,35013,35014,35015,35016,35017,35018,35019,35020,35021,35022,35023,35024,35025,35026,35027,50683,50684,50685,50686,50687,50688,53893,53894]);
