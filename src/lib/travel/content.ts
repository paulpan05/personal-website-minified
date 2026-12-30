/**
 * Researched prep content for every registry destination and
 * country source pack (Dec 30, 2026). Standard: every prep
 * field filled with real content (entry/visa generic and
 * passport-dependent, transport, payment, connectivity,
 * language/script, safety, seasonality, local source
 * ecosystem), 4-6 places, provenance + checked date on every
 * entry; time-sensitive items stay as explicit recheck todos,
 * never invented. Flagged destinations stay 'researching':
 * access/safety verification gates any trip, framing is not a
 * recommendation. Mirror of migration 0019 (prod D1).
 */
import type { Destination, Place } from './destinations'
import type { SourcePack } from './source-packs'

export type DestinationContent = Pick<
  Destination,
  | 'summary' | 'whyGo' | 'bestSeason' | 'entryVisa' | 'moneyPayment'
  | 'connectivity' | 'gettingAround' | 'stayAreas' | 'safety'
  | 'budgetNotes' | 'researchTodos' | 'source' | 'checkedOn' | 'recheck'
  | 'status'
>

export const DESTINATION_CONTENT: Record<string, DestinationContent> = {
  "accra": {
    "summary": "Ghana's Atlantic capital, a sprawling, comparatively relaxed West African city of markets, beaches and a growing arts and tech scene. It is the main gateway to Ghana's coast castles, Ashanti heartland and northern savanna.",
    "whyGo": "Independence Square, Jamestown and the lighthouse, Makola Market, Osu's Oxford Street food scene, Labadi Beach and galleries such as Gallery 1957 anchor a visit. Day trips reach Aburi hills and, farther, Cape Coast/Elmina castles.",
    "bestSeason": "November to March is dry and hot with Harmattan dust at times; April to July and September-October rains bring humidity and localised flooding. Coastal temperatures stay warm year-round, so season choice is mostly about rain and festivals.",
    "entryVisa": "Entry is passport-dependent: ECOWAS citizens enter visa-free, some nationalities qualify for visa on arrival, and most others need a visa in advance from a Ghanaian mission under the Ghana Immigration Service, often with invitation/host details. Confirm category, yellow-fever certificate and validity rules for the specific passport.",
    "moneyPayment": "The Ghana cedi (GHS) is used, and MTN MoMo mobile money is the dominant payment rail for taxis, markets and shops, with Telecel Cash and AirtelTigo Money as alternatives. Cards work in hotels, malls and larger restaurants; visitors without MoMo rely on cash, so small notes matter.",
    "connectivity": "MTN Ghana has the strongest coverage, with Telecel and AirtelTigo as alternatives; SIM registration rules tie lines to Ghana Card or passport-based registration for visitors, so buy through official shops. 4G is good in Accra, and power cuts (dumsor) occur periodically.",
    "gettingAround": "Bolt, Yango and Uber are the standard visitor options, with trotro minibuses as the local network and shared taxis on fixed routes. Traffic on the Accra-Tema motorway and around Kwame Nkrumah Circle is heavy at peak hours, and walking is limited by heat and missing pavements.",
    "stayAreas": "Osu and Cantonments offer central, restaurant-rich bases; Labone and East Legon are quieter and more residential with growing dining scenes. Airport Residential suits early flights, while Jamestown/central stays put visitors near markets but with fewer formal hotels.",
    "safety": "Accra is generally calmer than many regional capitals, but pickpocketing, phone snatching from vehicles, beach theft and road accidents are real risks. Use app-based rides at night, avoid isolated beach stretches after dark, and expect persistent but usually non-threatening touting at tourist spots.",
    "budgetNotes": "Relative tier: moderate, with international hotels, private drivers and December festive-season demand as cost drivers. Local food, trotro rides and markets are inexpensive, while imported goods and formal-sector services price at a premium.",
    "researchTodos": [
      "Recheck visa-on-arrival eligibility and yellow-fever requirements for the traveller's passport",
      "Recheck SIM registration rules for visitors (Ghana Card vs passport)"
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "addis-ababa": {
    "summary": "FLAGGED ACCESS/SAFETY FRAMING: Ethiopia's high-altitude capital (around 2,355 m) and seat of the African Union, a fast-changing city of museums, coffee culture and church heritage. Access conditions are shaped by periodic unrest in parts of Ethiopia, possible internet restrictions and altitude; this entry describes conditions, not a recommendation to go or not go.",
    "whyGo": "The National Museum (including the Lucy fossil cast/original display arrangements), Ethnological Museum, Holy Trinity Cathedral, Entoto hills and Merkato market anchor a visit, alongside Ethiopia's coffee ceremony culture and injera-based cuisine. It is the hub for onward travel to Lalibela, Gondar, Axum and the Danakil, subject to regional conditions.",
    "bestSeason": "October to May is generally dry with warm days and cold nights at altitude; June to September rains (kiremt) bring mud, flooding and flight disruption. Major festivals such as Timkat (January) and Meskel (September) fill hotels and close streets around Meskel Square.",
    "entryVisa": "Entry is passport-dependent: many nationalities use Ethiopia's official eVisa system in advance, some qualify for visa on arrival at Addis Ababa Bole airport, and others need embassy visas via the Immigration and Citizenship Service. Verify category, entry point restrictions (eVisa often tied to Bole arrival) and validity for the specific passport.",
    "moneyPayment": "The Ethiopian birr (ETB) is used and cash remains dominant for taxis, markets and small restaurants; telebirr (Ethio telecom) and M-Pesa Ethiopia are the main mobile-money systems but generally need local registration. Foreign cards work mainly in larger hotels and airlines, foreign-exchange rules are controlled, and small notes are essential.",
    "connectivity": "Ethio telecom and Safaricom Ethiopia provide mobile service; SIM purchase requires ID/passport registration, and data quality varies. Internet shutdowns or social-media restrictions have occurred during unrest, so offline maps and cash backups are practical.",
    "gettingAround": "Local ride-hailing apps RIDE, Feres and Yango are the standard visitor option (Uber/Bolt do not operate), usually paid in cash birr; blue-and-white minibus taxis and the Addis Ababa Light Rail serve local routes. Traffic is heavy, street addresses are landmark-based, and a local phone number helps drivers reach passengers.",
    "stayAreas": "Bole, near the airport and African Union, concentrates international hotels and restaurants; Kazanchis and the Meskel Square/Piazza area are more central for museums and old-city sights. Entoto-side areas are greener and higher, with colder nights and longer transfers.",
    "safety": "FLAGGED: Civil conflict and unrest in several Ethiopian regions, periodic states of emergency, road closures and communications blackouts have affected travel beyond (and occasionally within) the capital, and official advisories for Ethiopia are restrictive for many areas. In the city, petty theft, traffic hazards and altitude sickness are the everyday risks; current official advisory levels and regional conditions should be checked before any decision.",
    "budgetNotes": "Relative tier: low-to-moderate for local food, taxis and mid-range lodging, with international hotels, private drivers and domestic flights to historic circuits as cost drivers. Foreign-exchange rules and cash dependence mean budgeting needs a cash buffer rather than card reliance.",
    "researchTodos": [
      "Recheck current official travel-advisory levels and regional access conditions before any decision",
      "Recheck eVisa eligibility, Bole-arrival conditions and any internet-restriction reports"
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "researching"
  },
  "almaty": {
    "summary": "Kazakhstan's largest city and former capital, set against the snow-capped Zailiyskiy Alatau mountains, with wide tree-lined avenues, Soviet-era landmarks and a strong café culture. It is the main base for mountain, canyon and lake trips in the southeast.",
    "whyGo": "For Panfilov Park and Zenkov Cathedral, the Green Bazaar, Kok Tobe views and the Medeu/Shymbulak mountain area, plus day or multi-day trips to Charyn Canyon and the Kolsai and Kaindy lakes. It also offers a comparatively cosmopolitan food and nightlife scene for the region.",
    "bestSeason": "Late spring to early autumn (roughly May to September) suits both city and mountains, with autumn colour in the foothills. Winter is cold with snow and good skiing at Shymbulak, while spring can be rainy and summer hot in the city.",
    "entryVisa": "Passport-dependent: many nationalities are visa-free for short stays, some others can obtain an eVisa in advance (often requiring an invitation), and the remainder need a visa from a Kazakh mission. The authorities are the Ministry of Foreign Affairs of Kazakhstan and the official visa/eVisa channels linked from gov.kz.",
    "moneyPayment": "The tenge (KZT) is used; Visa and Mastercard are widely accepted in the city, and cash is useful for bazaars, smaller shops and mountain areas. Locals run daily life through Kaspi.kz QR payments and transfers, but Kaspi accounts generally require a Kazakh number and individual identification number, so visitors rely on cards and cash.",
    "connectivity": "Mobile coverage and speeds in the city are good, with 5G in central areas; coverage drops in mountain valleys and on canyon/lake routes, so offline maps matter. WhatsApp and Telegram are widely used, 2GIS is the strongest local map and directory, and Yandex Go is the main ride-hailing app.",
    "gettingAround": "Buses, trolleybuses and a single metro line cover the city, paid with the Onay card/app or contactless options where available; Yandex Go and inDrive handle most taxi trips. Intercity travel is by domestic flight or KTZ trains booked via the official bilet.railways.kz site, and mountain sights usually need a hired car or organised tour.",
    "stayAreas": "The central grid around Panfilov Park, Arbat (Zhibek Zholy) and Dostyk Avenue is most convenient for sights, cafés and the metro. Areas toward the foothills in the south are quieter and greener but less walkable, while the airport area suits only transit nights.",
    "safety": "Almaty is generally safe for visitors; main concerns are traffic, winter ice, air pollution in the colder months, earthquakes (the city is in a seismic zone) and standard nightlife caution. Mountain trips add weather, altitude and road risks, so reputable drivers and insurance matter.",
    "budgetNotes": "Low-to-mid-cost tier: local food, taxis and public transport are inexpensive in relative terms, while international hotels, ski costs and private mountain tours drive spend. Multi-day trips to Kolsai/Kaindy or Charyn with a driver are usually the largest single cost.",
    "researchTodos": [
      "Recheck visa-free list and any eVisa/invitation requirement with the Ministry of Foreign Affairs of Kazakhstan for the traveller's passport.",
      "Recheck KTZ station arrangements in Almaty before booking intercity trains."
    ],
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Kazakhstan, KTZ railways, 2GIS, Kaspi.kz, Yandex Go and Onay materials.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "auckland": {
    "summary": "Auckland (Tāmaki Makaurau) is a harbour city between the Waitematā and Manukau harbours, with a compact CBD around the Viaduct and Britomart, volcanic cones such as Maungawhau / Mount Eden, and ferry access to island communities. It is also the main international gateway to New Zealand and a practical base for day trips to Waiheke Island, the Waitākere Ranges and the Hauraki Gulf.",
    "whyGo": "Go for the combination of harbour, islands and Māori and Pacific culture: Auckland War Memorial Museum Tāmaki Paenga Hira, the waterfront, and food suburbs from Ponsonby and Dominion Road to Ōtāhuhu and South Auckland markets. Ferry trips to Waiheke, Devonport and Rangitoto make it easy to leave the city centre without a car.",
    "bestSeason": "Late spring to early autumn (roughly November–April) is warmest for harbour and island trips, with summer the busiest and most expensive period. Winter (June–August) is mild but wetter and windier, suiting museums and food-focused visits; weather can change quickly year-round, so layers and a rain jacket are sensible.",
    "entryVisa": "Entry is passport-dependent: many visa-waiver passport holders must hold an approved New Zealand Electronic Travel Authority (NZeTA) before travel and pay the International Visitor Conservation and Tourism Levy, while others need a Visitor Visa or another category in advance. Immigration New Zealand is the authoritative source, and NZeTA/visa approval should be confirmed before departure.",
    "moneyPayment": "The currency is the New Zealand dollar (NZD), and EFTPOS, contactless cards and mobile wallets are widely accepted in Auckland. Cash is seldom needed in the city, though markets and small vendors may prefer it; an AT HOP card or, where accepted, contactless payment covers Auckland Transport services.",
    "connectivity": "Spark, One NZ and 2degrees are the main mobile networks, with eSIM and prepaid SIM options at the airport and in city stores and good coverage across the urban area. Coverage thins in rural areas and on some islands and coastal tracks, so download offline maps before day trips beyond the city.",
    "gettingAround": "Auckland Transport runs buses, trains and contracted ferries, planned through its app and website and paid with AT HOP; the City Rail Link era network centres on Britomart/Waitematā Station downtown. Driving is on the left and traffic congestion is a real constraint at peak times, while the airport is linked to the CBD by SkyDrive and other bus services, taxi and rideshare.",
    "stayAreas": "The CBD, Viaduct Harbour and Britomart areas suit first-time visitors who want ferries, dining and transport on foot. Ponsonby, Grey Lynn and Parnell offer character streets, cafes and a more local feel, while staying near the airport suits only very early or late flights rather than sightseeing.",
    "safety": "Auckland is generally safe, with usual city precautions at night and extra care around water, cliffs and volcanic-cone tracks in wet weather. New Zealand has very high UV levels, so sun protection matters even on cloudy days, and visitors should know earthquake and tsunami guidance — if shaking is long or strong, move to higher ground once it stops.",
    "budgetNotes": "Relative tier: high for accommodation and dining by regional standards, though often below Sydney for comparable central stays. Main cost drivers are CBD hotels, ferry and island day trips, car rental and fuel for trips beyond the city, and paid attractions; supermarket self-catering (Woolworths NZ, Pak'nSave, New World) and free cone and coastal walks help.",
    "researchTodos": [
      "Recheck NZeTA eligibility, levy and processing times with Immigration New Zealand before booking.",
      "Check Auckland Transport and ferry operator alerts for engineering works or weather cancellations during the travel dates.",
      "Recheck biosecurity declaration rules for food, outdoor gear and other risk goods before packing."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "bangkok": {
    "summary": "Bangkok is Thailand's capital and Southeast Asia's great transit hub, where temple districts along the Chao Phraya, canal neighbourhoods, and a dense BTS/MRT-served commercial core coexist with some of the region's best street food. It works both as a destination and as the default gateway to Thailand's islands and north.",
    "whyGo": "Go for the Grand Palace and Wat Phra Kaew, Wat Pho, Wat Arun across the river, canal tours in Thonburi, and markets from Chatuchak to Yaowarat's Chinatown food streets. The city's malls, rooftop bars, Muay Thai stadiums, and neighbourhood eateries catalogued by Wongnai make eating and shopping as central as sightseeing.",
    "bestSeason": "November to February is the coolest and driest period and peak season. March to May is very hot, and June to October brings monsoon downpours and occasional flooding, though rain often falls in intense bursts; check the Thai Meteorological Department forecast and plan temple visits for early morning year-round.",
    "entryVisa": "Entry is passport-dependent: many nationalities receive visa-exempt entry for a set stay, others can apply for a Thailand eVisa or visa-on-arrival where eligible, and longer or non-tourist stays need the appropriate visa category in advance. The authoritative sources are Thailand's Ministry of Foreign Affairs and Immigration Bureau; confirm exemption length, arrival-card requirements, and any digital entry forms before travel.",
    "moneyPayment": "The currency is the Thai baht (THB). PromptPay QR payments are ubiquitous for residents with Thai bank accounts, cards are accepted in malls, hotels, and larger restaurants, and cash remains essential for street food, markets, tuk-tuks, and small shops. ATMs are everywhere, though foreign-card withdrawals typically carry a local fee.",
    "connectivity": "AIS, TrueMove H (True Corporation), and dtac networks provide fast coverage, with tourist SIMs and eSIMs sold at the airport and convenience stores against passport registration. Free Wi-Fi is common in malls and cafes, and mobile data is assumed by Grab, LINE MAN, and transit apps.",
    "gettingAround": "The BTS Skytrain and MRT metro are the fastest way through the commercial core, supplemented by Chao Phraya express boats, canal boats, buses, and the Airport Rail Link from Suvarnabhumi. Grab is the main ride-hailing app, metered taxis are plentiful if the meter is used, and platforms such as 12Go aggregate trains, buses, and ferries for onward travel; Hua Lamphong and Krung Thep Aphiwat handle rail services.",
    "stayAreas": "Sukhumvit (Asok, Phrom Phong, Thong Lo) suits BTS access, dining, and nightlife; Silom/Sathorn suits business and Lumpini Park. Riverside hotels offer views and boat access, the Old City near Khao San and the Grand Palace suits temple sightseeing, and Ari or Phaya Thai give a more local feel on the BTS line.",
    "safety": "Insist on taxi meters or use Grab, agree tuk-tuk fares in advance, and be wary of gem, tailor, and 'temple closed' scams near major sights. Heat, humidity, and traffic are the daily risks; dress respectfully for temples, watch belongings in crowds, and follow current Thai authority guidance during floods or large demonstrations.",
    "budgetNotes": "Bangkok spans low to high budget tiers in one city: street food, BTS/MRT rides, and guesthouses are inexpensive, while international hotels, rooftop venues, and imported goods price at global-city levels. Cost drivers are hotel class and location, private transfers in traffic, and shopping; eating locally keeps daily spend modest.",
    "researchTodos": [
      "Recheck visa-exemption length, eVisa rules, and any digital arrival-card requirement with Thailand's Immigration Bureau.",
      "Recheck BTS/MRT fare and payment changes and monsoon flood advisories close to travel."
    ],
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "beijing": {
    "summary": "China's capital, a vast, flat city organised around imperial landmarks, hutong alley neighbourhoods and wide ceremonial avenues. It is the gateway to the Great Wall sections near the capital and a centre of Chinese history, politics and universities.",
    "whyGo": "For the Forbidden City, Temple of Heaven, Summer Palace and hutong exploring, plus day trips to Great Wall sections such as Mutianyu or Jinshanling. Museums, Peking duck and regional Chinese cuisines, and contemporary art districts such as 798 add range beyond the imperial sights.",
    "bestSeason": "Spring (April to May) and autumn (September to October) are most comfortable, though spring can bring dust and wind. Summer is hot and humid with heavy rain at times, and winter is cold, dry and windy.",
    "entryVisa": "Passport-dependent: some nationalities qualify for unilateral visa-free entry, some for mutual visa exemption, some for visa-free transit with an onward ticket to a third country or region, and others need a visa in advance. The authorities are the National Immigration Administration and the Ministry of Foreign Affairs/Chinese consulates; categories and stay lengths change, so the official lists must be checked for the specific passport.",
    "moneyPayment": "The renminbi (CNY) is used in a largely cashless economy: Alipay and WeChat Pay dominate, and both now offer visitor onboarding with foreign cards, though acceptance and limits vary. Foreign bank cards work in hotels and larger merchants, and carrying some cash is a useful fallback for small vendors and transport.",
    "connectivity": "Mobile coverage is strong, but many foreign websites and apps are blocked or unreliable without arrangements made before arrival, and local services assume a Chinese phone number for verification. Amap (Gaode) and Baidu Maps are the main local map apps, Dianping is central for restaurant discovery, and Xiaohongshu and WeChat shape local recommendations.",
    "gettingAround": "The subway network is extensive and the fastest way across the city, paid via transport cards, QR codes in Alipay/WeChat or contactless options where available. Didi is the main ride-hailing app, taxis are metered, and high-speed trains from Beijing's several stations serve much of China; airport express trains link both Capital and Daxing airports.",
    "stayAreas": "Dongcheng and Xicheng near the Forbidden City, hutongs and major sights suit first visits; Sanlitun and Chaoyang offer dining and nightlife. Zhongguancun/Haidian suits university visits, while staying near a subway line matters more than the specific district given the city's scale.",
    "safety": "Street crime is low, but visitors should expect extensive surveillance, ID checks at some sights and stations, and strict rules around political sites and photography in sensitive places. Air pollution episodes, summer heat, winter cold and scams targeting tourists near major sights are the practical concerns.",
    "budgetNotes": "Mid-cost tier: local food, subway travel and domestic hotels are good value, while international hotels, private Great Wall transport and premium dining drive spend. Advance booking for major sights and high-speed trains affects both cost and availability.",
    "researchTodos": [
      "Recheck National Immigration Administration visa-free, mutual-exemption and transit categories for the traveller's passport.",
      "Recheck advance-booking and ID requirements for the Forbidden City and other major sights."
    ],
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "bishkek": {
    "summary": "Kyrgyzstan's capital, a low-rise, grid-planned city of wide boulevards, Soviet-era monuments and bazaars, with the Kyrgyz Ala-Too range visible to the south. Most visitors use it as the gateway to Issyk-Kul, Song-Köl and the Tian Shan.",
    "whyGo": "For Ala-Too Square, the State History Museum, Osh and Dordoi bazaars and a relaxed café scene, plus day trips to Ala Archa National Park. It is the organising point for treks, horse treks and community-based tourism across the country.",
    "bestSeason": "Late spring to early autumn (roughly May to September) is best for the city and especially for mountain travel, when high passes and jailoo pastures are accessible. Winter is cold with snow and city air pollution, and high-altitude routes close or become difficult.",
    "entryVisa": "Passport-dependent: many nationalities are visa-free for stays of up to about 60 days, others can obtain an eVisa in advance through the official e-visa portal, and the remainder need a visa from a Kyrgyz mission. The authorities are the Ministry of Foreign Affairs of the Kyrgyz Republic and the official e-visa system (evisa.e-gov.kg).",
    "moneyPayment": "The som (KGS) is used; cards work in hotels, supermarkets and mid-range restaurants in the capital, but cash is essential for bazaars, marshrutkas, homestays and almost everything outside Bishkek. Locals pay by QR through MBank, O!Dengi and similar wallets tied to Kyrgyz numbers and accounts, so visitors rely on cash and cards.",
    "connectivity": "Mobile coverage in Bishkek is good with operators such as O!, Beeline KG and MegaCom, and data is inexpensive in relative terms, but signal disappears on many mountain routes. WhatsApp is widely used, 2GIS gives the best city maps and marshrutka routes offline, and Yandex Go is the main taxi app.",
    "gettingAround": "Buses, trolleybuses and marshrutka minibuses cover the city for small cash or card fares, but taxis via Yandex Go or local Namba Taxi are cheap in relative terms and far simpler for visitors. Intercity travel is by shared taxi, marshrutka or domestic flight, and Manas Airport is a drive northwest of the city.",
    "stayAreas": "The centre around Ala-Too Square, Chuy Avenue and the oak-park area is most convenient for sights, cafés and tour companies. Quieter residential districts to the south suit longer stays, while staying near Osh Bazaar is practical but hectic.",
    "safety": "Bishkek is generally manageable for visitors, with petty theft, traffic and winter air pollution the main city concerns, and standard caution advised at night and around bazaars. Mountain travel adds altitude, weather and road risks, and political protests can occasionally disrupt the centre, so current advisories should be checked.",
    "budgetNotes": "Low-cost tier: food, taxis and accommodation in the capital are inexpensive in relative terms. Trekking, horse hire, private drivers and multi-day trips to Song-Köl or Issyk-Kul are the main cost drivers, usually paid in cash.",
    "researchTodos": [
      "Recheck visa-free stay length and eVisa eligibility on the official e-visa portal for the traveller's passport.",
      "Recheck current government travel advisory and any protest-related disruption in the capital."
    ],
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of the Kyrgyz Republic, official e-visa portal, 2GIS, Yandex Go, MBank and O!Dengi materials.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "bogota": {
    "summary": "Bogota is Colombia's high-altitude capital, a sprawling Andean city of museums, universities, markets and a major food and coffee scene. La Candelaria's colonial streets, Chapinero's restaurants and Monserrate's views anchor most visits.",
    "whyGo": "Go for the Gold Museum, Botero Museum, street art, markets, coffee and regional Colombian cooking, plus day trips to Zipaquira's salt cathedral or Guatavita. Altitude, traffic and neighbourhood choice shape the experience more than a single centre.",
    "bestSeason": "The city is cool year-round due to altitude, with drier periods roughly December to February and mid-year, and frequent rain at other times. Pack layers and rain protection in any month and allow time to acclimatise.",
    "entryVisa": "Entry is passport-dependent: many nationalities enter visa-free for tourism, others need a visa in advance, and an online Check-Mig form may be required before travel. Check Migracion Colombia and the Cancilleria for your passport and current pre-registration rules.",
    "moneyPayment": "The Colombian peso is used; cards are accepted in malls, hotels and many restaurants, but cash remains important for markets, small shops and transport top-ups. Nequi and Daviplata are the dominant local wallet apps tied to Colombian accounts and phone numbers, so visitors mainly use cards and cash.",
    "connectivity": "Coverage is good across the city and eSIM or local prepaid SIMs are common; WhatsApp is essential for restaurants, drivers and tours. Download offline maps and keep data for ride-hailing, as street addresses can be confusing without pins.",
    "gettingAround": "TransMilenio bus rapid transit and SITP buses use the TuLlave card, and a metro line is under construction; Google Maps and Waze help, but station crowding at peak hours is intense. Uber, DiDi, Cabify and taxis are widely used, and cycling infrastructure is extensive though traffic demands caution.",
    "stayAreas": "Chapinero, Zona G and Zona T suit dining and a central-north base; La Candelaria puts museums first but is quieter and needs care at night; Usaquen is calmer and village-like farther north. Stay near a TransMilenio trunk station or on main avenues for easier movement.",
    "safety": "Robbery, phone snatching and express scams are significant concerns, and safety varies sharply by district and hour. Use app-based transport, keep phones out of sight on the street, avoid withdrawing large cash amounts in public, and follow current local advice, especially around the centre and transport hubs at night.",
    "budgetNotes": "Low-to-mid-cost tier for visitors, driven by lodging in the north, upscale dining and private transport; markets, local restaurants and transit are comparatively inexpensive. Exchange-rate movements can change value quickly, so treat any budget as approximate.",
    "researchTodos": [
      "Recheck Check-Mig and entry rules, TransMilenio or metro works, protests or road closures, and altitude guidance before travel."
    ],
    "source": "Provenance: official Migracion Colombia, TransMilenio and Bogota city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "buenos-aires": {
    "summary": "Buenos Aires is Argentina's capital, a grid of grand avenues, cafes, bookshops, tango halls and football culture with strong European and immigrant influences. Recoleta, San Telmo, Palermo and La Boca each present a different face of the porteno city.",
    "whyGo": "Go for steak and wine, cafe culture, tango, museums, markets and neighbourhood wandering, plus day trips across the Rio de la Plata or to Tigre. Late dinners and late nights are part of the rhythm.",
    "bestSeason": "Spring and autumn are mildest; summer can be hot and humid, winter cool and grey with occasional cold snaps. Shoulder seasons suit walking and outdoor markets, while major football and festival dates raise demand.",
    "entryVisa": "Entry is passport-dependent: many nationalities enter visa-free for tourism, others need a visa in advance, and reciprocity or electronic authorization rules have changed over time. Check Argentina's Direccion Nacional de Migraciones for your passport before booking.",
    "moneyPayment": "The Argentine peso is used and exchange-rate and inflation conditions change frequently, affecting card versus cash value. Cards are widely accepted, Mercado Pago QR is the dominant local wallet, and cash in pesos remains useful; verify current official exchange and card rules close to travel rather than relying on old advice.",
    "connectivity": "Coverage is strong in the capital and eSIM or local prepaid SIMs are common. WhatsApp runs bookings and small businesses, while Rappi and PedidosYa handle delivery and Guia Oleo and Google Maps guide restaurant choices.",
    "gettingAround": "The Subte metro, colectivos buses, Metrobus corridors and suburban trains use the SUBE card, with contactless bank-card payment expanding on some modes; Google Maps and Transit plan routes well. Uber, Cabify and DiDi operate alongside taxis, and walking suits the central grid.",
    "stayAreas": "Recoleta and Palermo suit first visits for dining and walkability; San Telmo offers historic character and markets; Microcentro and Puerto Madero are central but can feel empty at night. Stay near a Subte line for easy cross-city movement.",
    "safety": "Robbery, phone snatching, distraction scams and counterfeit-note tricks are the main concerns, with risk varying by district and hour. Use app-based or radio taxis, keep phones discreet, avoid walking in quiet areas late at night, and take care around La Boca beyond the main visitor streets and on match days.",
    "budgetNotes": "Cost tier is volatile with exchange rates: lodging, dining and wine can range from good value to mid-cost depending on the rate visitors actually obtain. Private transfers, tango shows and upscale restaurants drive spend, while transit, cafes and markets are comparatively affordable.",
    "researchTodos": [
      "Recheck entry rules, exchange and card-payment conditions, SUBE or contactless transit payment, and strike or protest disruption before travel."
    ],
    "source": "Provenance: official Migraciones, SUBE/Argentina.gob.ar and Buenos Aires city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "cairo": {
    "summary": "Egypt's capital on the Nile, a dense megacity layering Pharaonic, Coptic, Islamic and modern Egyptian life, with the Giza plateau on its southwestern edge. Distances and traffic make it a city to plan by neighbourhood cluster rather than by checklist.",
    "whyGo": "The Pyramids and Sphinx at Giza, the Grand Egyptian Museum and Egyptian Museum collections, Islamic Cairo's mosques and Khan el-Khalili bazaar, and Coptic Cairo's early churches are the core draws. Food ranges from fuul and ta'ameya street stalls to Levantine and Nile-side restaurants.",
    "bestSeason": "October to April is the comfortable window, with mild days and cool evenings; May to September is very hot, especially at exposed sites like Giza. Ramadan shifts restaurant and site hours and daytime eating norms, so dates matter if travelling then.",
    "entryVisa": "Entry is passport-dependent: categories include visa-exempt, eVisa in advance, and visa on arrival for some nationalities, administered through Egypt's official eVisa portal and Ministry of Foreign Affairs / consulates. Check the category, validity and single- vs multiple-entry terms for the specific passport before booking.",
    "moneyPayment": "The Egyptian pound (EGP) is the currency; cash is essential for taxis, markets, tips (baksheesh) and small eateries, while cards work in hotels, malls and larger restaurants. Local mobile wallets (Vodafone Cash, Orange Cash) and InstaPay bank transfers are widely used domestically but generally require a local account or SIM, so visitors rely mainly on cash and cards.",
    "connectivity": "Vodafone Egypt, Orange, e& Egypt and WE sell prepaid SIMs and eSIMs, with passport registration at purchase; data coverage in Cairo is generally good. Hotel and cafe Wi-Fi is common but variable, and some calling/messaging features may be restricted, so test essential apps on arrival.",
    "gettingAround": "The Cairo Metro (Lines 1-3) is the fastest way across the centre, supplemented by Uber, Careem and inDrive ride-hailing and white metered taxis where the meter is used. Traffic congestion is severe at peak hours, so cross-city trips such as Zamalek to Giza need generous time buffers.",
    "stayAreas": "Zamalek (Gezira island) and Garden City offer calmer, central bases near the Nile; Downtown (Wust al-Balad) puts museums and the metro close but is noisy. Giza hotels suit an early plateau start but are far from the rest of the city, and New Cairo is modern and spacious yet car-dependent.",
    "safety": "Petty theft, persistent touting at major sights and taxi overcharging are the common visitor issues; agree prices in advance and use app-based rides where possible. Road traffic is hazardous for pedestrians, and security checkpoints and site screening are routine, so carry ID and follow official guidance on restricted areas.",
    "budgetNotes": "Relative tier: low-to-moderate for lodging and food by regional capital standards, with cost drivers being international-brand hotels, private drivers/guides, site entry fees (often card-only for foreigners at major sites) and peak-season demand. Local food, metro rides and ride-hailing are comparatively inexpensive.",
    "researchTodos": [
      "Recheck Grand Egyptian Museum opening/collection status and which museum holds specific exhibits",
      "Recheck official eVisa categories and site entry payment rules for the traveller's passport"
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "cape-town": {
    "summary": "South Africa's legislative capital between Table Mountain and the Atlantic, combining a compact city bowl, Atlantic seaboard suburbs and the Cape Peninsula. Weather and wind off the ocean shape daily plans.",
    "whyGo": "Table Mountain and Lion's Head, the V&A Waterfront, Bo-Kaap, Kirstenbosch Gardens, Boulders penguins and Cape Point, plus Winelands day trips, are the headline draws. Food ranges from Cape Malay cooking to a strong fine-dining and coffee scene.",
    "bestSeason": "November to March is warm, dry and windy, suiting beaches and hiking; April-May and September-October are milder with fewer crowds. June-August is cool and rainy, when Table Mountain's cableway and Robben Island ferries frequently stop for weather.",
    "entryVisa": "Entry is passport-dependent: many nationalities are visa-exempt for short tourist stays, others need a visitor's visa or qualify under South Africa's eVisa system, administered by the Department of Home Affairs. Verify exemption, permitted stay and passport validity/blank-page rules for the specific passport.",
    "moneyPayment": "The South African rand (ZAR) is used, and cards are accepted almost everywhere including small cafes; SnapScan and Zapper QR payments are common locally. Cash is still useful for parking attendants, markets and tips, and ATMs are widespread.",
    "connectivity": "Vodacom, MTN, Telkom and Cell C provide prepaid SIMs/eSIMs with passport-based RICA registration; coverage is strong in the city and along the peninsula. Load shedding (rotating power cuts) can affect Wi-Fi, traffic lights and cableway operations, so check schedules via apps such as EskomSePush.",
    "gettingAround": "Uber and Bolt are the default for visitors; MyCiTi buses cover the city bowl, Atlantic seaboard and airport route with a myconnect card. Rental cars suit the peninsula and Winelands (driving is on the left), while minibus taxis are the local workhorse but opaque for newcomers.",
    "stayAreas": "The City Bowl (Gardens, Tamboerskloof, De Waterkant) balances walkability and mountain access; Sea Point and Green Point offer promenade living near the Waterfront. Camps Bay and Clifton are scenic and pricey, and Muizenberg/Kalk Bay suit a slower False Bay base farther from the centre.",
    "safety": "Crime is a genuine constraint: muggings on some hiking trails, smash-and-grab theft from cars, and opportunistic robbery in quiet areas after dark are documented risks, so route and timing choices matter. Use app-based rides at night, hike in groups on established trails, and keep valuables out of sight in vehicles.",
    "budgetNotes": "Relative tier: moderate-to-high within the region, with peak summer (December-January) lodging, Winelands tours, cableway and Robben Island tickets as cost drivers. Eating out and ride-hailing remain cheaper than in many comparable coastal cities, but the spread between backpacker and luxury is wide.",
    "researchTodos": [
      "Recheck load-shedding stage/schedules and Robben Island ferry operation before travel",
      "Recheck Department of Home Affairs visa-exempt list / eVisa eligibility for the traveller's passport"
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "colombo": {
    "summary": "Colombo is Sri Lanka's commercial capital and main port, a coastal city where Fort's colonial buildings, Pettah's bazaars, and modern towers along Galle Road sit beside the Indian Ocean. Most international arrivals land at Bandaranaike International Airport near Negombo and use Colombo as a first or last night before the island's cultural triangle, hill country, or beaches.",
    "whyGo": "Go for Galle Face Green at sunset, the National Museum and Gangaramaya Temple, Pettah's markets and the Jami Ul-Alfar Mosque, and a food scene spanning rice and curry, hoppers, kottu roti, and seafood. Colombo also works as a logistics base: Fort station trains head to Kandy and the hill country, and expressways run south to Galle and the airport.",
    "bestSeason": "December to March is generally the driest, sunniest period for Colombo and the west and south coasts, while the southwest monsoon brings heavier rain roughly May to September. The city is hot and humid year-round, so plan outdoor sightseeing for mornings and evenings and check Sri Lanka's Department of Meteorology forecasts in monsoon months.",
    "entryVisa": "Entry is passport-dependent: most visitors need an Electronic Travel Authorization (ETA) or the successor eVisa arrangement approved before travel, a small number of passport holders are exempt, and some categories require a visa from a Sri Lankan mission in advance. The authoritative source is Sri Lanka's Department of Immigration and Emigration; confirm the current system, fees, and validity before booking.",
    "moneyPayment": "The currency is the Sri Lankan rupee (LKR). Cards are accepted in hotels, malls, and larger restaurants, while cash is needed for tuk-tuks, markets, and small eateries; local payment apps such as FriMi and bank QR systems (LANKAQR) serve residents. ATMs are widespread in Colombo, and money changers and banks handle major currencies.",
    "connectivity": "Dialog, Mobitel, Hutch, and Airtel are the main mobile operators, with tourist SIMs and eSIMs sold at the airport and city outlets against passport details. Coverage is strong in Colombo and along main tourist routes, weaker in remote areas; hotel and cafe Wi-Fi is common.",
    "gettingAround": "PickMe is the dominant local ride-hailing app for cars and tuk-tuks, with Uber also present; metered or app-priced tuk-tuks avoid fare disputes. Trains from Colombo Fort serve Kandy, Galle, and other lines (bookable through Sri Lanka Railways channels), buses are dense but crowded, and the airport expressway makes the Negombo–Colombo transfer far faster than the old road.",
    "stayAreas": "Fort and Galle Face suit business and harbour views; Kollupitiya (Colpetty) and Bambalapitiya along Galle Road balance restaurants, malls, and beach access. Cinnamon Gardens is leafy and upscale near the museum, while Negombo near the airport suits late arrivals and early departures rather than city sightseeing.",
    "safety": "Use app-based or metered transport, keep valuables secure in Pettah crowds and on buses, and swim only where conditions and lifeguard guidance allow, as ocean currents can be strong. Heat, humidity, and monsoon flooding are seasonal concerns; follow current Sri Lanka Tourism and local authority advisories.",
    "budgetNotes": "Colombo is low-to-mid budget tier, with costs driven by hotel class along Galle Road, private drivers for island touring, and imported goods. Local food, trains, and tuk-tuk rides are inexpensive relative to international hotels and fine dining; beach and hill-country extensions often cost more than the city itself.",
    "researchTodos": [
      "Recheck the current ETA/eVisa system, fees, and exemptions with Sri Lanka's Department of Immigration and Emigration.",
      "Recheck reserved-seat train booking channels for Kandy and southern lines before fixing an itinerary."
    ],
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "delhi": {
    "summary": "Delhi is India's capital territory and a layered city where Mughal Old Delhi, Lutyens-era New Delhi, and fast-growing metro suburbs sit side by side. It is a major air and rail hub and a practical base for Agra, Jaipur, and northern India, but distances, traffic, and air quality shape every day's plan.",
    "whyGo": "Go for the density of history in a small radius: Red Fort and Jama Masjid in Shahjahanabad, Humayun's Tomb and the Lodhi Gardens tombs, Qutub Minar in Mehrauli, and the museums and government architecture of New Delhi. The food scene runs from Chandni Chowk's old-city eateries to regional Indian and global restaurants in Hauz Khas, Khan Market, and Gurugram.",
    "bestSeason": "Late October to early March is generally the most comfortable window, with cool mornings and clearer sightseeing weather, though winter fog and poor air quality can disrupt flights and trains. April to June is very hot, and the July–September monsoon brings humidity, downpours, and waterlogging; check India Meteorological Department forecasts and air-quality readings close to travel.",
    "entryVisa": "Entry is passport-dependent: many nationalities can apply for an Indian e-Visa (tourist and other categories) through the official Indian e-Visa portal, some passport holders are visa-exempt or eligible for visa-on-arrival arrangements, and others need a regular visa from an Indian mission before travel. The authoritative sources are India's Bureau of Immigration and Ministry of Home Affairs; confirm category, validity, and entry-point rules before booking non-refundable travel.",
    "moneyPayment": "The currency is the Indian rupee (INR). UPI QR payments via apps such as PhonePe, Google Pay, and Paytm are ubiquitous for residents, but visitor access depends on having an eligible Indian bank account or a supported prepaid/UPI-for-visitors product, so carry cards and some cash as the reliable base. Cards work widely in hotels, malls, and larger restaurants; small vendors, autos, and markets often prefer cash or UPI.",
    "connectivity": "Jio, Airtel, and Vi are the main mobile networks, with prepaid SIMs and eSIMs sold at the airport and in city shops, usually requiring passport documentation for activation. Coverage is strong across the metro area, and ride-hailing, food delivery, and maps assume mobile data, so arranging data on arrival pays off quickly.",
    "gettingAround": "The Delhi Metro is the fastest way across most of the city and connects to the airport via the Airport Express line; use a smart card or the DMRC app ecosystem for fares. App cabs (Uber, Ola) and auto-rickshaws via apps such as Rapido cover last-mile trips, while IRCTC is the official channel for long-distance train booking and New Delhi, Hazrat Nizamuddin, and Old Delhi stations handle different routes.",
    "stayAreas": "Connaught Place and Janpath suit first-time visitors who want metro access and central sights; Hauz Khas, Green Park, and Saket in South Delhi are leafier and closer to Qutub Minar and the airport corridor. Aerocity near the airport suits short layovers, while Paharganj near New Delhi station is budget-oriented but chaotic; choose by metro line rather than map distance.",
    "safety": "Use registered or app-based transport, agree auto fares or insist on the meter/app price, and be alert to common tourist scams around stations and major sights, including unsolicited 'official' ticket or tour offers. Air pollution, heat, and traffic are the main health risks: check AQI, hydrate in summer, drink treated or bottled water, and keep valuables secure in crowds.",
    "budgetNotes": "Delhi is generally a low-to-mid budget-tier capital by international standards, with the main cost drivers being hotel class and neighbourhood, private drivers for day trips, and domestic flights or premium trains onward. Street food, metro rides, and local eateries are inexpensive relative to hotel dining and imported goods; costs rise sharply in peak winter wedding and festival season.",
    "researchTodos": [
      "Recheck current e-Visa categories and eligible entry points with India's Bureau of Immigration before booking.",
      "Recheck winter fog and AQI conditions and any flight/train disruption advisories close to travel dates."
    ],
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "dhaka": {
    "summary": "Dhaka is Bangladesh's capital and one of the world's densest megacities, built around the Buriganga River with Mughal-era Old Dhaka, university and government districts, and fast-growing commercial zones in Gulshan and Banani. It is the main international gateway and a demanding but rewarding city for food, river life, and history.",
    "whyGo": "Go for Old Dhaka's Lalbagh Fort, Ahsan Manzil, Star Mosque, and the chaos of Sadarghat river port, plus rickshaw art, muslin and jamdani textiles, and biryani and kebab traditions in Nazirabazar and Chawkbazar. The National Parliament House by Louis Kahn, Dhaka University's campus, and the Liberation War Museum give the modern city its landmarks.",
    "bestSeason": "November to February is the coolest and driest window and the most workable for sightseeing. March to May is hot and humid with pre-monsoon storms, and June to September brings monsoon rain and waterlogging that can paralyse traffic; check the Bangladesh Meteorological Department forecast and flood updates in season.",
    "entryVisa": "Entry is passport-dependent: a limited set of passport holders may qualify for visa-on-arrival under specific conditions, most visitors need a visa in advance from a Bangladeshi mission, and some categories require additional approvals. The authoritative sources are Bangladesh's Department of Immigration and Passports and the Ministry of Foreign Affairs; confirm eligibility and documentation before booking.",
    "moneyPayment": "The currency is the Bangladeshi taka (BDT), and cash is still central for rickshaws, markets, and small eateries. bKash and Nagad dominate mobile money for residents, cards work in larger hotels, malls, and restaurants in Gulshan and Banani, and ATMs are common in commercial areas.",
    "connectivity": "Grameenphone, Banglalink, Robi, and Teletalk are the main mobile operators, with prepaid SIMs requiring passport registration at operator outlets. Coverage is strong in Dhaka; mobile data underpins ride-hailing (Pathao, Uber), food delivery (Foodpanda), and mobile-money apps.",
    "gettingAround": "Traffic congestion is the defining constraint: the Dhaka Metro Rail (MRT Line 6) helps on its corridor, while Pathao and Uber cars and motorbikes, CNG auto-rickshaws, cycle rickshaws for short hops, and buses fill the rest. Bangladesh Railway e-ticketing and platforms such as Shohoz handle intercity trains and buses, and launches from Sadarghat serve river routes to the south.",
    "stayAreas": "Gulshan, Banani, and Baridhara concentrate international hotels, restaurants, and embassies and suit most first-time visitors. Dhanmondi offers a more local, lake-side residential feel with good food, while Old Dhaka is atmospheric but difficult for lodging and traffic; choose based on which side of the city your plans cluster.",
    "safety": "Plan generous travel time, use app-based or hotel-arranged transport at night, and keep belongings secure in crowds and on rickshaws. Heat, air pollution, and monsoon waterlogging are recurring health and logistics risks; drink treated or bottled water and follow current local authority guidance during hartals, storms, or floods.",
    "budgetNotes": "Dhaka is a low budget-tier capital for food and local transport, with costs driven by international-standard hotels in Gulshan/Banani, private cars with drivers, and imported goods. Local meals, rickshaws, and metro rides are inexpensive relative to hotel dining; the real budget item is time lost to traffic, which favours staying near your main destinations.",
    "researchTodos": [
      "Recheck visa and visa-on-arrival eligibility with Bangladesh's Department of Immigration and Passports before booking.",
      "Recheck metro line extensions, launch schedules, and monsoon flood conditions close to travel."
    ],
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "dubai": {
    "summary": "A city-emirate in the United Arab Emirates built around a creek, coastal districts and large-scale modern developments, with a major global aviation hub. Distances are long and the climate shapes daily rhythms.",
    "whyGo": "Ultra-modern architecture (Burj Khalifa, Museum of the Future), old Deira and Al Fahidi heritage quarters, souks, desert excursions, beaches and a very international dining scene. It also serves as a stopover hub between Europe, Asia and Africa.",
    "bestSeason": "November to March brings the mildest outdoor weather and peak demand. Summer is extremely hot and humid, pushing activity indoors and into evenings; Ramadan dates shift the rhythm of dining and nightlife each year.",
    "entryVisa": "Entry is passport-dependent: many nationalities receive visa-free entry or a visa on arrival, others need a pre-arranged tourist visa via UAE Federal Authority for Identity, Citizenship, Customs & Port Security (ICP) channels or sponsors such as airlines and hotels. Confirm category and stay length with official UAE sources before booking.",
    "moneyPayment": "Currency is the UAE dirham (AED), pegged to the US dollar. Cards and phone payment are accepted almost everywhere; cash helps in souks and small shops, and the nol card covers RTA metro, tram and bus travel.",
    "connectivity": "Etisalat (e&) and du offer visitor SIM and eSIM packages with strong coverage. RTA Dubai, Careem, Talabat, noon and Google Maps are everyday tools; some voice-over-IP services are restricted in the UAE.",
    "gettingAround": "The driverless Dubai Metro (Red and Green lines), tram, buses and abra boats on the Creek cover key corridors, but many districts require taxis or Careem/Uber due to distance and heat. Driving is common, with Salik road tolls and extensive highways.",
    "stayAreas": "Downtown/Business Bay suits Burj Khalifa and mall access; Dubai Marina/JBR suits beach stays. Deira and Bur Dubai offer older-city character and lower relative cost near the Creek, while Al Barsha is a practical metro-linked base.",
    "safety": "Street crime is low, but strict laws govern alcohol, public behaviour, photography, social media content, drugs (including some medications) and relationships; penalties can be severe. Heat illness, road safety and respecting local customs during Ramadan are the main practical concerns.",
    "budgetNotes": "High relative tier, especially in winter peak. Beach and Downtown accommodation, imported-food dining, attractions and taxis drive costs; metro travel, Deira/Bur Dubai eateries, free beaches and souk browsing offset spend, and summer rates drop with the heat.",
    "researchTodos": [
      "Recheck visa-on-arrival eligibility and stay length with official UAE sources.",
      "Check Ramadan dates and any medication-import restrictions before travel."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "hanoi": {
    "summary": "Hanoi is Vietnam's capital, a thousand-year-old city of lakes, French colonial boulevards, and the dense Old Quarter's trade streets, now layered with a fast-growing metro and cafe culture. It is the gateway to Ha Long Bay, Ninh Binh, Sapa, and Ha Giang in the north.",
    "whyGo": "Go for Hoan Kiem Lake and the Old Quarter, the Temple of Literature, the Ho Chi Minh Mausoleum complex in Ba Dinh, the Vietnam Museum of Ethnology, and a street-food repertoire — pho, bun cha, banh cuon, egg coffee — eaten on small stools. Day and overnight trips to Ninh Binh and Ha Long Bay are routinely arranged from the city.",
    "bestSeason": "October to November and March to April offer the most comfortable temperatures and clearer skies. December to February can be cool, grey, and drizzly, May to August is hot and humid with monsoon downpours, and typhoons can affect the north in late summer and autumn; check Vietnam's National Centre for Hydro-Meteorological Forecasting.",
    "entryVisa": "Entry is passport-dependent: some nationalities are visa-exempt for a set stay, many others can apply for a Vietnam e-visa through the official immigration portal, and some cases require a visa via a Vietnamese mission or an approval-letter route. The authoritative source is Vietnam's Immigration Department (Ministry of Public Security); confirm eligibility, stay length, and entry points before booking.",
    "moneyPayment": "The currency is the Vietnamese dong (VND), and cash is still king for street food, markets, and small shops, though QR payments via MoMo, ZaloPay, and bank VietQR codes are widespread for residents. Cards work in hotels, malls, and larger restaurants, sometimes with a surcharge; ATMs are plentiful in the centre.",
    "connectivity": "Viettel, Vinaphone, and Mobifone are the main mobile operators, with inexpensive prepaid SIMs and eSIMs at the airport and in the Old Quarter against passport details. Coverage is strong in the city and along tourist routes, and Zalo is the dominant local messaging app alongside global platforms.",
    "gettingAround": "Grab cars and motorbikes and the local Be app handle point-to-point trips, while the Hanoi Metro's operating lines serve selected corridors and buses cover the rest. Walking suits the Old Quarter and French Quarter if you can handle the traffic rhythm, cyclos are a tourist novelty, and platforms such as VeXeRe aggregate intercity buses while Vietnam Railways runs the Reunification Express south.",
    "stayAreas": "The Old Quarter and Hoan Kiem area suit first-time visitors who want food and sights on foot; the French Quarter near the Opera House is quieter and more upscale. Tay Ho (West Lake) offers lakeside cafes and expatriate amenities, and Ba Dinh suits those focused on museums and government landmarks.",
    "safety": "Motorbike traffic is the main hazard: cross slowly and predictably, watch pavements used for parking and riding, and keep bags secure against snatch theft. Use Grab or reputable taxi firms to avoid fare disputes, drink treated or bottled water, and follow current guidance during typhoons or flooding.",
    "budgetNotes": "Hanoi is a low budget-tier capital for food, lodging, and local transport, with cost drivers in Ha Long Bay cruises, private drivers, international hotels, and imported goods. Street food and local eateries are inexpensive relative to hotel dining; cruise class and cabin choice dominate northern-trip budgets.",
    "researchTodos": [
      "Recheck e-visa eligibility, stay length, and entry points with Vietnam's Immigration Department.",
      "Recheck typhoon and flood forecasts for Ha Long Bay and northern routes in storm season."
    ],
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "havana": {
    "summary": "FLAGGED destination: Havana is Cuba's capital, known for Habana Vieja's colonial streets, the Malecon seawall, music and mid-century cars, but access is constrained by sanctions regimes, shortages and infrastructure limits. This entry is honest access and safety framing, not a recommendation to go.",
    "whyGo": "For travellers who are legally able to visit, the draw is historic architecture, Afro-Cuban culture, music, art and the layered history of Old Havana and Vedado. Weigh that against unreliable power, water, transport, internet and medical or supply shortages that can affect any stay.",
    "bestSeason": "The drier, cooler months roughly from November to April are generally more comfortable; summer is hot, humid and within hurricane season. Weather, fuel availability and flight schedules can disrupt plans at any time of year.",
    "entryVisa": "Entry is passport- and nationality-dependent and also depends on the traveller's own government's restrictions, which for some nationalities prohibit or tightly limit tourist travel. Cuba generally requires an eVisa obtained in advance through official Cuban consular channels (the paper tourist card was replaced in 2025), a D'Viajeros arrival form, and travel medical insurance valid in Cuba; verify with Cuba's Ministerio de Relaciones Exteriores (MINREX) and your own authorities.",
    "moneyPayment": "The Cuban peso circulates alongside informal use of foreign currency, and exchange rates and rules are complex and changeable. Many foreign bank cards do not work, especially cards linked to sanctioned jurisdictions, and ATMs and card acceptance are unreliable, so lawful visitors typically need a cash plan arranged in advance and must understand current official exchange rules.",
    "connectivity": "ETECSA is the state telecom provider; mobile data and Wi-Fi are limited, slow and may require local SIM or access cards, with outages common. Download offline maps (such as OsmAnd or Maps.me), documents and translations before arrival and expect messaging apps to work intermittently.",
    "gettingAround": "Walking covers Habana Vieja and parts of Vedado; otherwise options include state taxis, informal taxis, shared colectivos and scarce buses, with fuel shortages affecting availability. Agree fares in advance, confirm currency, and do not rely on ride-hailing apps functioning as they do elsewhere.",
    "stayAreas": "Habana Vieja suits sightseeing on foot, Vedado offers a more residential feel, and Miramar is quieter and more spread out; casas particulares and hotels vary widely in power, water and connectivity reliability. Ask explicitly about backup power, water storage and internet before booking.",
    "safety": "Risks include scams, theft, poorly lit streets during blackouts, road hazards, limited emergency and medical capacity, and legal exposure if travel violates sanctions or local law. Keep copies of documents, avoid political demonstrations and sensitive sites, respect photography restrictions, and have insurance and an exit plan.",
    "budgetNotes": "Cost tier is hard to classify because dual pricing, exchange-rate gaps, cash dependence and shortages distort prices; lodging, private transport and imported goods drive spend. Budget for contingencies, delays and the possibility that card payment or refunds are unavailable.",
    "researchTodos": [
      "Recheck sanctions legality for your nationality, eVisa and D'Viajeros rules, flight and fuel status, power/water conditions, and card acceptance immediately before any travel."
    ],
    "source": "Provenance: official MINREX/consular and ETECSA information and generic government travel-advice framing; flagged, not a recommendation.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "researching"
  },
  "istanbul": {
    "summary": "Türkiye's largest city, spanning Europe and Asia across the Bosphorus, with a historic peninsula, dense commercial districts and ferry-linked neighbourhoods. It functions as both a cultural capital and a major aviation hub.",
    "whyGo": "Byzantine and Ottoman landmarks (Hagia Sophia, Blue Mosque, Topkapı), bazaars, Bosphorus ferries, and food ranging from street simit and balık ekmek to regional Anatolian restaurants in Kadıköy and Fatih. The city rewards neighbourhood-by-neighbourhood exploration on both shores.",
    "bestSeason": "Spring and autumn are mildest for walking and ferries. Summer is hot and humid with peak crowds at headline sights; winter is cold and often rainy but quieter, with occasional snow disrupting transport.",
    "entryVisa": "Entry is passport-dependent: many nationalities are visa-free for short stays, others use the official Republic of Türkiye e-Visa system or need a visa in advance via Turkish consulates under the Ministry of Foreign Affairs. Confirm category, validity and any e-Visa eligibility on the official e-Visa portal before booking.",
    "moneyPayment": "Currency is the Turkish lira (TRY), subject to high inflation, so relative prices shift quickly. Cards are widely accepted in hotels, malls and many restaurants; cash remains useful for bazaars, small eateries and transport top-ups, and the Istanbulkart covers public transit.",
    "connectivity": "Turkcell, Vodafone Türkiye and Türk Telekom offer tourist and prepaid SIM/eSIM options; passport registration rules apply to local SIMs. Moovit, Citymapper, İETT and Şehir Hatları apps cover transit and ferries, while Yemeksepeti and Getir handle food and grocery delivery.",
    "gettingAround": "Metro, tram (notably T1 through the historic peninsula), funiculars, buses, Metrobüs and Bosphorus ferries form a dense network paid with Istanbulkart. Traffic is severe, so rail and ferries usually beat taxis at peak times; BiTaksi and Uber (via licensed taxis) are the main ride-hailing options.",
    "stayAreas": "Sultanahmet suits first-time sightseeing but is quiet at night; Beyoğlu/Galata offers dining and nightlife with steep streets. Kadıköy on the Asian side is a food-focused local base reached by ferry, and Beşiktaş or Şişli suit business and shopping trips.",
    "safety": "Petty theft and common tourist scams (overcharging taxis, unsolicited guides, shoe-shine and restaurant touts) are the main issues in busy districts, alongside earthquake preparedness awareness. Use metered or app-booked taxis, agree prices in bazaars, and follow official guidance during demonstrations.",
    "budgetNotes": "Medium relative tier for a major city, but volatile with inflation and exchange rates. Accommodation in Sultanahmet/Beyoğlu, museum entry for foreign visitors and airport transfers drive costs; ferries, street food, neighbourhood eateries in Kadıköy/Fatih and Istanbulkart transit are strong offsets.",
    "researchTodos": [
      "Recheck e-Visa eligibility and museum visitor-access rules before travel.",
      "Confirm Istanbulkart purchase and top-up arrangements on arrival."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "jakarta": {
    "summary": "Jakarta is Indonesia's capital and largest city, a vast low-lying metropolis where Dutch-colonial Kota Tua, the Sudirman–Thamrin business corridor, and dense kampung neighbourhoods meet an expanding MRT, LRT, and commuter-rail network. It is the main gateway to Java and eastern Indonesia.",
    "whyGo": "Go for Kota Tua's Fatahillah Square and museums, the National Monument (Monas) and National Museum, Istiqlal Mosque and Jakarta Cathedral facing each other, and a food scene spanning Betawi dishes, Padang restaurants, and modern Indonesian dining in Menteng and SCBD. Thousand Islands boat trips and day trips to Bogor add escapes from the traffic.",
    "bestSeason": "May to September is generally the drier season and the easier window for sightseeing. November to March brings monsoon rain and a higher flood risk in low-lying districts, while the city is hot and humid year-round; check BMKG (Indonesia's meteorology agency) forecasts and flood warnings in the wet season.",
    "entryVisa": "Entry is passport-dependent: a set of nationalities can use visa-on-arrival (including the electronic e-VOA channel) for tourism, some are visa-exempt under specific arrangements, and others need a visa approved in advance through Indonesia's immigration system. The authoritative source is Indonesia's Directorate General of Immigration; confirm eligibility, stay length, and any arrival declarations before booking.",
    "moneyPayment": "The currency is the Indonesian rupiah (IDR). QRIS QR payments and e-wallets such as OVO, DANA, and GoPay (via Gojek) dominate local transactions, cards work in malls, hotels, and larger restaurants, and cash remains useful for markets, small eateries (warung), and transport top-ups. ATMs are ubiquitous in commercial areas.",
    "connectivity": "Telkomsel, Indosat Ooredoo Hutchison, and XL Axiata are the main mobile operators, with prepaid SIMs and eSIMs at the airport and malls; foreign-device IMEI registration rules apply to longer stays with local SIMs. Coverage is strong across the city, and Gojek and Grab assume mobile data.",
    "gettingAround": "The MRT North–South line, LRT lines, KRL Commuterline trains, and TransJakarta bus rapid transit form a growing backbone, best combined with Gojek and Grab cars and motorbikes for last-mile trips. Traffic congestion remains severe at peak hours, the airport rail link serves Soekarno-Hatta, and KAI (Kereta Api Indonesia) runs long-distance trains from Gambir and Pasar Senen.",
    "stayAreas": "Menteng and the Sudirman–Thamrin corridor (including SCBD) suit business, dining, and MRT access; Kemang and Cipete in South Jakarta offer cafes and a residential expatriate feel. Kota Tua suits heritage sightseeing but fewer hotels, and staying on the MRT line or near your main destinations matters more than district prestige.",
    "safety": "Use Gojek, Grab, or reputable taxi fleets such as Blue Bird, keep belongings secure in crowds and on motorbike taxis, and plan around peak-hour congestion. Flooding, air pollution, and extreme heat are recurring risks; follow BMKG and Jakarta provincial government advisories during heavy rain.",
    "budgetNotes": "Jakarta is low-to-mid budget tier, with costs driven by international hotels in the business corridor, private drivers, and imported goods. Warung meals, commuter trains, and app motorbikes are inexpensive relative to hotel dining; onward flights and Bali or Yogyakarta extensions often exceed city costs.",
    "researchTodos": [
      "Recheck visa-on-arrival/e-VOA eligibility and arrival declaration rules with Indonesia's Directorate General of Immigration.",
      "Recheck BMKG flood warnings and MRT/LRT service changes during the wet season."
    ],
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "kathmandu": {
    "summary": "Kathmandu is Nepal's capital in a high valley ringed by hills, where Hindu and Buddhist sacred sites, medieval Durbar Squares, and dense bazaar lanes sit within a fast-growing modern city. It is the main gateway for Himalayan trekking and for travel to Pokhara, Chitwan, and Lumbini.",
    "whyGo": "Go for the concentration of UNESCO-listed heritage: Kathmandu, Patan, and Bhaktapur Durbar Squares, the great stupas of Boudhanath and Swayambhunath, and Pashupatinath Temple on the Bagmati River. Thamel's trekking shops and cafes, Asan's spice and textile bazaars, and Newari food in Patan give the city its everyday texture beyond the monuments.",
    "bestSeason": "October to November and March to April are the classic windows, with clearer mountain views and mild temperatures that align with trekking seasons. December to February is cold at night but often clear, while the June–September monsoon brings rain, leeches on trails, clouded views, and road disruption; check Nepal's Department of Hydrology and Meteorology forecasts.",
    "entryVisa": "Entry is passport-dependent: many nationalities can obtain a tourist visa on arrival at Tribhuvan International Airport and designated land borders, some must apply in advance at a Nepali mission, and a small number of passport holders are visa-exempt under bilateral arrangements. The authoritative source is Nepal's Department of Immigration; confirm eligibility, fees, and payment method before travel.",
    "moneyPayment": "The currency is the Nepalese rupee (NPR), and cash remains important outside hotels and larger restaurants. Local wallets eSewa and Khalti dominate QR payments for residents, while cards work in Thamel, larger hotels, and airlines; ATMs are common in the city but may charge fees and have withdrawal limits.",
    "connectivity": "Nepal Telecom (NTC) and Ncell are the main mobile operators, with prepaid SIMs sold at the airport and in Thamel against passport documentation. Coverage is good in the valley and major towns, patchier in remote trekking regions, where lodge Wi-Fi is often paid and slow.",
    "gettingAround": "There is no metro; movement relies on taxis, ride-hailing apps such as Pathao and inDrive, microbuses, and buses from terminals such as Gongabu (New Bus Park) for intercity routes. Domestic flights from Tribhuvan airport serve Pokhara, Lukla, and other hubs via carriers such as Buddha Air and Yeti Airlines, and walking is often fastest within Thamel and the old city lanes.",
    "stayAreas": "Thamel is the traveller hub for gear shops, agencies, and nightlife; Lazimpat and Durbar Marg are quieter and closer to embassies and hotels. Boudha suits those wanting a Tibetan Buddhist neighbourhood around the stupa, and Patan (Lalitpur) offers a calmer, heritage-rich base across the Bagmati.",
    "safety": "Traffic is chaotic and pavements uneven, so cross carefully and use app-based or clearly negotiated taxis. Air pollution is worst in winter, tap water is not for drinking, and altitude matters mainly when flying or trekking higher; follow current guidance from Nepal's Department of Tourism and local authorities for trekking permits and route conditions.",
    "budgetNotes": "Kathmandu is a low budget-tier capital for lodging, food, and local transport, with cost drivers concentrated in trekking permits and guides, domestic mountain flights, and international-standard hotels. Imported gear and Western-style restaurants in Thamel cost well above local eateries and bazaar goods; cash planning matters outside the centre.",
    "researchTodos": [
      "Recheck visa-on-arrival eligibility, fees, and accepted payment methods with Nepal's Department of Immigration.",
      "Recheck trekking permit rules and domestic flight schedules if combining Kathmandu with a trek."
    ],
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "lagos": {
    "summary": "FLAGGED ACCESS/SAFETY FRAMING: Nigeria's commercial capital and one of Africa's largest cities, split between Lagos Island, Victoria Island/Lekki and the mainland around Ikeja. Access is shaped by severe traffic, flooding in the rainy season, infrastructure strain and security conditions that vary by area and over time; this entry describes conditions, not a recommendation to go or not go.",
    "whyGo": "Draws include the Nike Art Gallery, Lekki Conservation Centre canopy walk, National Museum, Kalakuta Museum, beaches east of the city, and a major music, fashion and food scene (jollof, suya, pepper soup). Much of its pull is business, family and cultural rather than conventional sightseeing.",
    "bestSeason": "The dry season roughly November to March is the more manageable window, with December's festive 'Detty December' period bringing peak demand; April to October rains bring flooding that can paralyse roads. Harmattan dust can affect air quality and flights around December-January.",
    "entryVisa": "Entry is passport-dependent and comparatively restrictive: categories include ECOWAS visa-free entry, eVisa/visa-on-arrival for eligible categories, and embassy-issued visas via the Nigeria Immigration Service for most other visitors, often requiring invitation documentation. Verify the exact category and supporting documents for the specific passport well in advance.",
    "moneyPayment": "The naira (NGN) is used, with bank transfers and wallets such as OPay and PalmPay central to daily payments, plus POS agents everywhere for cash-out. Foreign cards have limited acceptance and ATM access can be unreliable, cash shortages have occurred in past currency episodes, and visitors typically need a local payment plan arranged through hosts, hotels or cash exchange.",
    "connectivity": "MTN, Airtel and Glo provide mobile data, but local SIM registration requires a National Identity Number (NIN), which is a practical barrier for short-term visitors; eSIM/roaming or hotel Wi-Fi often fills the gap. Power cuts make charged power banks and generator-backed lodging practical necessities.",
    "gettingAround": "Bolt and inDrive are the main ride-hailing apps (with local LagRide also operating), and fares/times swing with traffic; danfo minibuses and okada motorcycles are local transport but chaotic and, for okadas, restricted in parts of the city. BRT buses on dedicated lanes and the Blue/Red Line rail services use the Cowry card, and crossing between mainland and island at peak hours can take hours.",
    "stayAreas": "Victoria Island, Ikoyi and Lekki Phase 1 concentrate hotels, restaurants and expatriate/business infrastructure on the island side; Ikeja on the mainland suits airport proximity and local commerce. Choice of base should follow where obligations actually are, because cross-city commutes dominate the day.",
    "safety": "FLAGGED: Armed robbery, kidnapping risk in parts of Nigeria, traffic accidents, flooding and opportunistic theft are documented hazards, and official travel advisories for Nigeria are restrictive in various areas; conditions differ between districts and change quickly. Movement after dark, unvetted transport and displaying valuables increase exposure, and current official advisory levels for Lagos specifically should be checked before any decision.",
    "budgetNotes": "Relative tier: moderate-to-high for the formal sector — secure hotels, private drivers and island-side dining are expensive relative to local incomes, while local food and danfo/BRT transport are cheap. Cost drivers are security-conscious lodging, driver time lost in traffic, generators/fuel-backed services and December peak demand.",
    "researchTodos": [
      "Recheck current official travel-advisory levels for Lagos and Nigeria before any decision",
      "Recheck Nigeria Immigration Service eVisa/visa categories and invitation-document rules",
      "Recheck ride-hailing availability and Cowry-card rail/BRT operation"
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "researching"
  },
  "lima": {
    "summary": "Lima is Peru's Pacific capital, a desert coastal city famous for ceviche and one of the world's most celebrated restaurant scenes, layered over pre-Inca, colonial and republican history. Miraflores and Barranco face the ocean cliffs, while the historic centre holds plazas, churches and catacombs.",
    "whyGo": "Go primarily to eat: cevicherias, markets, Nikkei and criollo cooking, plus museums such as Larco and day trips to Pachacamac or the Ballestas and Nazca corridor. Grey coastal skies are part of the city's character for much of the year.",
    "bestSeason": "December to April is warmer and sunnier on the coast; roughly May to November brings garua, a cool grey mist, with little rain. Inland and Andean onward trips follow different seasons, so pack layers for both.",
    "entryVisa": "Entry is passport-dependent: many nationalities enter visa-free for tourism, others need a visa in advance from a Peruvian consulate. Check Peru's Superintendencia Nacional de Migraciones and Ministerio de Relaciones Exteriores for your passport and permitted stay.",
    "moneyPayment": "The Peruvian sol is used, with U.S. dollars accepted in some hotels and larger businesses; cards are common in Miraflores and Barranco, cash is needed for markets and small eateries. Yape and Plin are the ubiquitous local phone-payment apps tied to Peruvian accounts, so visitors mainly use cards and cash and should use bank ATMs.",
    "connectivity": "Coverage is strong in Lima and eSIM or local prepaid SIMs are easy with identification. WhatsApp is central for restaurant bookings and drivers, and Rappi and PedidosYa dominate food delivery.",
    "gettingAround": "The Metropolitano bus rapid transit and Metro Line 1 serve key corridors with rechargeable cards, but many trips still rely on Uber, Cabify, DiDi, inDrive or taxis; Google Maps and Waze are standard. Traffic is heavy, and the airport transfer can be slow, so allow generous time.",
    "stayAreas": "Miraflores suits first visits for hotels, restaurants and the malecon; Barranco offers a bohemian, artsy base; San Isidro is calmer and businesslike; the historic centre suits sightseeing but needs care at night. Choose ocean-cliff districts for walkability.",
    "safety": "Robbery, phone snatching and taxi scams are concerns, and districts vary widely in safety. Use app-based or hotel-arranged transport, keep valuables discreet, avoid walking in unfamiliar areas at night, and be cautious with unofficial money changers.",
    "budgetNotes": "Low-to-mid-cost tier overall, but top tasting-menu restaurants, Miraflores lodging and private transfers can push spend high. Markets, menu del dia lunches and transit are inexpensive, making Lima strong value outside fine dining.",
    "researchTodos": [
      "Recheck entry rules, airport expansion or transfer arrangements, and restaurant booking lead times before travel."
    ],
    "source": "Provenance: official Migraciones, Lima municipal and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "london": {
    "summary": "Capital of the United Kingdom and a large, walkable-in-parts metropolis of distinct neighbourhoods linked by Underground, buses and national rail. Major museums, theatre, markets and historic sites are spread across zones rather than in one old town.",
    "whyGo": "World-class free-entry national museums, theatre and live music, layered Roman-to-modern history, and very diverse food scenes from Borough Market to South Asian and West African neighbourhoods. It also works as a rail hub for day trips across southern England.",
    "bestSeason": "Late spring to early autumn gives the longest daylight and mildest weather, though rain is possible year-round. Winter is darker and colder but often quieter outside holiday peaks; major events and school holidays raise demand in any season.",
    "entryVisa": "Entry is passport-dependent: many visa-free visitors have needed a UK Electronic Travel Authorisation (ETA) since its 2025 rollout, while other nationalities need a visitor visa in advance; check UK Visas and Immigration via GOV.UK. As of late 2026 the ETA requirement and exemptions should be rechecked before booking, as eligibility has been phased by nationality.",
    "moneyPayment": "Currency is pounds sterling (GBP). Contactless bank cards and phone payment are accepted almost everywhere including TfL transport; cash is rarely needed but useful for some markets and small shops.",
    "connectivity": "Mobile coverage is extensive; local operators include EE, Vodafone, O2 and Three, with eSIM and pay-as-you-go options widely sold. TfL Go, Citymapper and National Rail apps cover journey planning, and public Wi-Fi is common in stations, museums and cafés.",
    "gettingAround": "The Underground (Tube), buses, Overground, Elizabeth line and DLR cover most trips, paid by contactless card or Oyster via Transport for London. Walking between central sights is often faster than short Tube hops; black cabs and app-based rides (Uber, Bolt, FreeNow) fill gaps, and cycling uses Santander Cycles and marked lanes.",
    "stayAreas": "Soho/Covent Garden and Bloomsbury put sights and theatre within walking distance at premium cost. South Kensington suits museum-focused stays, King's Cross is a strong transport base, and areas such as Islington, Peckham or Walthamstow trade centrality for local character.",
    "safety": "Generally low violent-crime risk for visitors, with the main issues being pickpocketing and phone snatching in crowded and nightlife areas, plus late-night transport awareness. Keep valuables secured, use licensed taxis or booked rides, and check TfL status during strikes or engineering works.",
    "budgetNotes": "Very high relative tier for Western Europe. Cost drivers are accommodation (especially central), eating out and theatre; free national museums, contactless fare capping, supermarket food and staying near a well-connected outer-zone station are the main offsets.",
    "researchTodos": [
      "Recheck UK ETA eligibility and any late-2026 changes on GOV.UK before booking.",
      "Check TfL strike or engineering-work notices for travel dates."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "manila": {
    "summary": "Manila is the capital of the Philippines and the core of Metro Manila, a sprawling bay-side metropolis where Spanish-colonial Intramuros, the business districts of Makati and Bonifacio Global City, and dense residential cities form one traffic-bound whole. It is the main gateway to the archipelago's islands.",
    "whyGo": "Go for Intramuros' walls, Fort Santiago, and San Agustin Church, the National Museum complex, Binondo's Chinatown food streets, and the restaurant and nightlife scenes of Poblacion and BGC. Manila also rewards a day for its markets, jeepney culture, and sunset over Manila Bay, and it is the hub for flights to Palawan, Cebu, Siargao, and Boracay via Caticlan.",
    "bestSeason": "December to February is the coolest and driest period, with March to May hot and increasingly humid. June to November is typhoon and monsoon season, when heavy rain, flooding, and flight disruption are common; check PAGASA forecasts and typhoon bulletins before and during travel.",
    "entryVisa": "Entry is passport-dependent: many nationalities are visa-exempt for short tourist stays, others need a Philippine visa from a consulate in advance, and all travellers generally complete the eTravel arrival registration. The authoritative sources are the Philippines Bureau of Immigration and Department of Foreign Affairs; confirm exemption length, extension rules, and eTravel requirements before booking.",
    "moneyPayment": "The currency is the Philippine peso (PHP). GCash and Maya dominate QR and e-wallet payments for residents, cards are accepted in malls, hotels, and larger restaurants, and cash is essential for jeepneys, markets, and small eateries. ATMs are widespread in commercial districts, and money changers cluster in malls and tourist areas.",
    "connectivity": "Globe and Smart (PLDT) are the main mobile networks, with prepaid SIMs and eSIMs at the airport and malls; SIM registration with identification is required. Coverage is strong across Metro Manila, and mobile data underpins Grab, Angkas, food delivery, and GCash.",
    "gettingAround": "Traffic defines movement: Grab cars and Angkas or JoyRide motorbike taxis are the practical point-to-point options, while the LRT and MRT lines and the EDSA Busway help on their corridors. Jeepneys and UV Express vans serve local routes for the confident, and NAIA's terminals are not walkably connected, so allow generous transfer time between flights.",
    "stayAreas": "Makati (Poblacion, Legazpi Village, Salcedo) and Bonifacio Global City in Taguig suit most visitors for dining, safety, and hotel choice. The Bay Area and Ermita/Malate put you near Intramuros and the museums, Ortigas serves its business district, and staying near your main destinations beats crossing the metropolis daily.",
    "safety": "Use Grab or hotel-arranged transport at night, keep valuables discreet in crowds and on public transport, and be alert to common scams around tourist areas. Flooding, typhoons, and extreme heat are seasonal risks; follow PAGASA and local government advisories and avoid wading through floodwater.",
    "budgetNotes": "Manila is low-to-mid budget tier, with costs driven by hotel class in Makati/BGC, private transfers in traffic, and domestic flights to the islands. Local food, malls, and public transport are inexpensive relative to international hotels and imported goods; island extensions usually dominate the total trip budget.",
    "researchTodos": [
      "Recheck visa-exemption length and eTravel registration rules with the Bureau of Immigration.",
      "Recheck PAGASA typhoon and flood advisories and NAIA terminal assignments close to travel."
    ],
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "marrakech": {
    "summary": "Morocco's ochre-walled imperial city at the foot of the Atlas Mountains, split between the dense historic medina and the modern Gueliz new town. It functions as both a destination and a gateway to the Atlas and desert routes.",
    "whyGo": "Jemaa el-Fna square, souks, Bahia Palace, Saadian Tombs, the Koutoubia Mosque exterior and Majorelle Garden anchor a visit, alongside Moroccan food from tagines to street grills. Day trips reach Atlas villages, waterfalls and Agafay desert camps.",
    "bestSeason": "October to April is generally mild and best for walking the medina; summer is intensely hot, with shade and siesta hours becoming practical necessities. Spring and autumn bring peak crowds and prices, and Ramadan alters daytime food availability.",
    "entryVisa": "Entry is passport-dependent: many nationalities are visa-exempt for short stays, some use Morocco's official eVisa system, and others need a consular visa via the Ministry of Foreign Affairs / Moroccan consulates. Verify exemption, stay length and passport validity rules for the specific passport.",
    "moneyPayment": "The Moroccan dirham (MAD) is a closed currency, obtained inside Morocco from ATMs and exchange offices; cash dominates in souks, taxis and small restaurants, and haggling is expected in markets. Cards are accepted in hotels, riads and larger shops, and leftover dirhams should be reconverted before departure with receipts kept.",
    "connectivity": "Maroc Telecom, Orange Morocco and inwi offer prepaid SIMs/eSIMs with passport registration, and coverage in the city is strong. Riads and cafes generally provide Wi-Fi, though medina buildings can have patchy signal.",
    "gettingAround": "Walking covers the medina, where lanes are largely pedestrian; petit taxis handle short hops (insist on the meter or agree the fare), and inDrive is widely used for app-based rides. City buses and the airport bus serve Gueliz and the medina edge, while rental cars suit Atlas trips rather than medina stays.",
    "stayAreas": "Medina riads place visitors inside the historic fabric but can be hard to find with luggage and noisy near Jemaa el-Fna; Gueliz offers modern hotels, restaurants and easier taxi access. The Palmeraie and Hivernage suit resort-style stays at the cost of distance from the old city.",
    "safety": "Common issues are aggressive touting, unofficial guides, inflated taxi and souk prices, and pickpocketing in crowded lanes; agreeing prices beforehand reduces friction. Traffic around the medina gates is chaotic, and scams involving henna, photos with animals or 'closed road' detours are well documented.",
    "budgetNotes": "Relative tier: moderate, with wide spread — simple riads and local food are inexpensive, while luxury riads, rooftop restaurants and private Atlas/desert excursions drive costs up. Peak spring/autumn demand and festival periods raise lodging prices notably.",
    "researchTodos": [
      "Recheck Majorelle Garden timed-entry booking requirements in peak season",
      "Recheck Morocco eVisa / visa-exempt categories for the traveller's passport"
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "mexico-city": {
    "summary": "Mexico City is a vast high-altitude capital layered over Tenochtitlan, with Aztec and colonial remains, major museums, markets and some of the world's most varied street food. Neighbourhoods such as Roma, Condesa, Coyoacan and the Centro Historico each have a distinct rhythm.",
    "whyGo": "Go for museums, murals, markets, tacos and regional Mexican cooking, plus Chapultepec Park and day trips to Teotihuacan or Xochimilco. Altitude and scale mean pacing and neighbourhood-based days work better than rushing across the city.",
    "bestSeason": "Late autumn to early spring is generally dry and mild, while the summer rainy season brings afternoon downpours. High altitude keeps nights cool year-round, and air quality and traffic can vary by day.",
    "entryVisa": "Entry is passport-dependent: many nationalities enter visa-free for tourism, some need an electronic authorization or a visa in advance. Check Mexico's Instituto Nacional de Migracion (INM) and Secretaria de Relaciones Exteriores (SRE) for your passport and any onward-travel requirements.",
    "moneyPayment": "The Mexican peso is used; cards are widely accepted in hotels, restaurants and larger shops, but cash in small denominations remains essential for markets, street food and some transport. SPEI and CoDi are domestic payment rails locals use, while visitors mainly rely on cards and cash; avoid exchanging money at unofficial street stalls.",
    "connectivity": "Coverage is strong across the urban area and eSIM or local prepaid SIMs from carriers such as Telcel are common. WhatsApp is central for restaurants, tours and small businesses, so keep data active and download offline maps for metro dead zones.",
    "gettingAround": "The Metro, Metrobus, trolleybus, Cablebus and suburban rail cover much of the city, with the integrated mobility card used across systems; Google Maps and Waze are the everyday navigation tools. Uber and DiDi are widely used, traffic is heavy at peak hours, and official airport taxis or app pickups are safer than hailing at random.",
    "stayAreas": "Roma Norte, Condesa and Juarez suit food, cafes and walkability; Centro Historico puts sights first but can be noisy; Polanco is polished and pricier; Coyoacan is calmer and village-like but farther from some sights. Prioritise a Metro or Metrobus station within a short walk.",
    "safety": "Pickpocketing, phone snatching and traffic risk are the main concerns, and safety varies sharply by neighbourhood and hour. Use app-based or official taxis, keep phones discreet on the street, avoid displaying valuables, and seek current local advice for unfamiliar areas, especially at night.",
    "budgetNotes": "Mid-cost tier overall, with lodging, upscale dining and private drivers as the main drivers; street food, markets and public transit are comparatively inexpensive. Costs rise in Polanco and during major festivals or Formula 1 and Day of the Dead periods.",
    "researchTodos": [
      "Recheck entry rules, museum booking requirements, air-quality or seismic alerts, and which airport a flight uses."
    ],
    "source": "Provenance: official INM/SRE, Mexico City mobility and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "moscow": {
    "summary": "FLAGGED ACCESS: Capital of Russia and its largest city, centred on the Kremlin and Red Square with a vast metro network. Since 2022, sanctions, airspace closures, payment restrictions and many governments' advisories against travel have made access, insurance, banking and departure options materially constrained; this entry is factual framing, not a recommendation.",
    "whyGo": "Historically significant for the Kremlin, St Basil's Cathedral, major art museums, ballet and theatre, and Soviet-era architecture, with extensive parks and markets. Any visit currently depends first on legal entry, consular support, payment access and exit routes, not on sightseeing appeal.",
    "bestSeason": "Late spring and early autumn are mildest; summer is warm with long days. Winter is severely cold with snow and short daylight, though the city is equipped for it and indoor culture dominates.",
    "entryVisa": "Entry is passport-dependent and restrictive: most nationalities need a visa in advance through Russian consulates under the Ministry of Foreign Affairs, while a unified e-visa exists for eligible nationalities with designated entry points. Invitation/voucher requirements, registration rules, sanctions-related restrictions and carrier acceptance must be verified with official Russian and home-government sources before any booking.",
    "moneyPayment": "Currency is the rouble (RUB). Foreign-issued Visa, Mastercard and Amex cards generally do not work in Russia due to sanctions, and many banking and money-transfer channels are restricted; visitors may face a largely cash or local-account payment environment. Mir cards and local apps dominate domestic payments.",
    "connectivity": "Local operators MTS, MegaFon, Beeline and Tele2 provide coverage, but some foreign services, app stores and roaming arrangements are restricted or unavailable. Yandex Maps, Yandex Go and VK are core local platforms; access to various international websites and messaging services is blocked or degraded, so connectivity assumptions from elsewhere may fail.",
    "gettingAround": "The Moscow Metro is extensive, frequent and the practical backbone in winter and traffic; buses, trams and suburban rail supplement it, paid via Troika card or local payment methods. Yandex Go handles taxis, but foreign payment methods may not be accepted, and driving involves winter conditions and strict enforcement.",
    "stayAreas": "Central districts near Arbat, Tverskaya or Kitay-Gorod place sights within metro reach. Areas along metro lines farther out lower relative cost but add commuting time; accommodation registration and reporting obligations for foreign guests apply through hotels or hosts.",
    "safety": "Safety framing is dominated by geopolitical and legal risk: many governments advise against all or non-essential travel, consular assistance may be limited, and laws on speech, photography near sensitive sites, LGBTQ matters and 'undesirable' organisations carry detention risk. Airspace closures, possible flight disruption and payment/insurance gaps compound ordinary city risks such as theft and winter hazards.",
    "budgetNotes": "Medium nominal tier for accommodation and food by large-capital standards, but total trip cost and risk are driven by indirect routings, cash logistics, insurance availability and limited payment options. Quoted local prices are not comparable without accounting for access friction.",
    "researchTodos": [
      "Recheck visa/e-visa eligibility, entry points and registration duties with official sources.",
      "Recheck home-government travel advisory, insurance validity, payment access and exit routings before any commitment."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "researching"
  },
  "mumbai": {
    "summary": "Mumbai is India's financial capital and largest city, a peninsula metropolis where colonial-era Fort and Colaba, art-deco Marine Drive, Bandra's cafes, and vast suburban rail corridors form one dense urban system. It is a gateway to western India and a destination in itself for food, film culture, and harbour views.",
    "whyGo": "Go for the contrast between the Gateway of India and Elephanta Caves by ferry, the Chhatrapati Shivaji Maharaj Terminus and Fort precinct, and neighbourhoods like Bandra, Juhu, and Dadar with distinct food scenes. Street food — vada pav, pav bhaji, bhel puri, and Irani cafe fare — is a central part of the experience, as are markets such as Crawford Market and Chor Bazaar.",
    "bestSeason": "November to February is the most comfortable season, with lower humidity and pleasant evenings along the sea face. March to May grows hot and humid, and the June–September monsoon brings heavy rain, flooding in low-lying areas, and transport disruption, though it is also when the city turns green; check India Meteorological Department warnings in monsoon months.",
    "entryVisa": "Entry is passport-dependent: many nationalities can apply for an Indian e-Visa through the official Indian e-Visa portal, some passport holders are visa-exempt or eligible for visa-on-arrival arrangements, and others need a regular visa from an Indian mission before travel. The authoritative sources are India's Bureau of Immigration and Ministry of Home Affairs; confirm category and entry-point eligibility before booking.",
    "moneyPayment": "The currency is the Indian rupee (INR). UPI QR payments via PhonePe, Google Pay, and Paytm dominate local transactions, but visitor use generally requires an eligible Indian bank account or a supported visitor product, so cards plus cash remain the dependable base. Cards are accepted in hotels, malls, and most restaurants; taxis, street stalls, and small shops often prefer cash or UPI.",
    "connectivity": "Jio, Airtel, and Vi provide strong coverage across the city, with prepaid SIMs and eSIMs available at the airport and retail outlets against passport documentation. Mobile data is close to essential for app cabs, local train information, and food delivery apps such as Zomato and Swiggy.",
    "gettingAround": "The suburban railway (Western, Central, and Harbour lines) is the city's backbone but is extremely crowded at peak hours; the Mumbai Metro and Monorail cover selected corridors, and BEST buses fill gaps. App cabs (Uber, Ola) and auto-rickshaws (in the suburbs, not the island city) handle point-to-point trips, and ferries from the Gateway of India serve Elephanta and Alibaug routes; IRCTC handles long-distance rail booking.",
    "stayAreas": "Colaba and Fort suit sightseeing, heritage walks, and harbour access; Bandra West offers cafes, nightlife, and a more residential feel with good airport access. Andheri and the airport corridor suit business and layovers, while Powai and Lower Parel serve their office districts; always weigh the suburban rail and metro lines against road traffic.",
    "safety": "Crowded trains and stations require care with belongings and boarding; avoid peak-hour local trains with luggage if possible. Use app-based or prepaid taxis from the airport, be cautious with touts and unsolicited tour offers near the Gateway, drink treated or bottled water, and monitor monsoon flood and heat advisories in season.",
    "budgetNotes": "Mumbai is mid-tier for India and one of the country's more expensive cities, driven mainly by hotel rates in South Mumbai and Bandra and by private car use in traffic. Local trains, street food, and neighbourhood eateries are inexpensive relative to hotel and fine-dining prices; sea-facing and business-district stays carry the largest premium.",
    "researchTodos": [
      "Recheck current e-Visa categories and entry points with India's Bureau of Immigration before booking.",
      "Recheck monsoon flood warnings and suburban rail or flight disruption notices if travelling June–September."
    ],
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "muscat": {
    "summary": "Capital of Oman, a low-rise coastal city strung along bays between mountains and sea, with districts spread over long distances. It blends port heritage, mosques, souks and modern resort areas.",
    "whyGo": "Sultan Qaboos Grand Mosque, Mutrah Souq and Corniche, old Muscat's forts and palace quarter, dolphin and snorkelling trips, and day drives to wadis, Nakhal or the Daymaniyat Islands. The pace is calmer than larger Gulf hubs.",
    "bestSeason": "October to April is the comfortable season, with peak demand in mid-winter. Summer is very hot and humid; the Khareef monsoon affects the south (Salalah) rather than Muscat, but heat still limits midday activity.",
    "entryVisa": "Entry is passport-dependent: many nationalities are on a visa-free entry list for short stays, others obtain an eVisa via the Royal Oman Police eVisa portal or a visa in advance. Confirm category, stay length and any sponsor requirements with official Omani sources before booking.",
    "moneyPayment": "Currency is the Omani rial (OMR), a high-value unit pegged to the US dollar, so small denominations matter. Cards are accepted in hotels, malls and larger restaurants; cash is needed for souks, taxis and small eateries.",
    "connectivity": "Omantel, Ooredoo Oman and Vodafone Oman offer visitor SIM/eSIM options with good city coverage. Talabat, Otaxi, Mwasalat and Google Maps are useful local tools; some VoIP services are restricted.",
    "gettingAround": "Mwasalat buses serve main corridors and the airport, but services are limited for sightseeing, so most visitors use taxis, Otaxi ride-hailing or rental cars. Distances between Mutrah, Qurum, the airport and Al Mouj are substantial, and driving is on the right with generally orderly roads.",
    "stayAreas": "Qurum suits beaches, cafés and mid-range hotels; Mutrah suits souk and Corniche access with older hotels. Al Mouj/The Wave and Al Khuwair suit resort or business stays near the airport side of the city.",
    "safety": "Street crime is low and the city is generally relaxed, while laws on alcohol licensing, dress at religious sites, photography and public behaviour should be respected. Heat, sea conditions on boat trips and wadi flash-flood risk after rain are the main physical hazards.",
    "budgetNotes": "Medium-to-high relative tier for the Gulf, below Dubai in many categories. Resort accommodation, car rental or taxis across spread-out districts and boat trips drive costs; local Omani and South Asian eateries, souks and free Corniche and beach time offset spend.",
    "researchTodos": [
      "Recheck visa-free list versus eVisa requirement with Royal Oman Police sources.",
      "Confirm Grand Mosque visitor days and dress rules before visiting."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "nairobi": {
    "summary": "Kenya's high-altitude capital, a regional business and safari hub where a national park sits against the city skyline. Neighbourhoods vary sharply, and traffic shapes every itinerary.",
    "whyGo": "Nairobi National Park, the Giraffe Centre and Sheldrick elephant nursery, the National Museum and Karen Blixen Museum, and a strong restaurant and coffee scene are the main draws. It is also the usual staging point for Maasai Mara and other safari circuits and for domestic flights to the coast.",
    "bestSeason": "The drier periods around January-February and June-October suit wildlife viewing and city walking, though Nairobi's altitude keeps temperatures mild year-round. Long rains (roughly March-May) and short rains (October-December) can flood roads and slow traffic severely.",
    "entryVisa": "Entry is passport-dependent: most visitors need Kenya's Electronic Travel Authorisation (eTA) obtained in advance via the official eTA portal, with some nationalities exempt and others requiring a referred visa through the Directorate of Immigration Services. Confirm eTA category, processing time and yellow-fever certificate requirements for the specific passport and route.",
    "moneyPayment": "The Kenyan shilling (KES) is used alongside M-Pesa, Safaricom's mobile money, which is near-universal for taxis, shops, restaurants and even market stalls via till/paybill numbers. Cards work in hotels, malls and larger businesses; visitors without a local SIM rely on cash and cards, so carry small notes.",
    "connectivity": "Safaricom has the widest coverage, with Airtel Kenya as the main alternative; prepaid SIMs/eSIMs require passport registration. 4G is good across the city, and malls, hotels and cafes commonly offer Wi-Fi.",
    "gettingAround": "Uber, Bolt and local Little Cab are the standard way for visitors to move; matatu minibuses are the local backbone but routes and stops are hard for newcomers to decode. The Nairobi Expressway toll road speeds airport-westlands trips, while ordinary traffic can be gridlocked at peak hours and during rain.",
    "stayAreas": "Westlands and Kilimani offer central, restaurant-rich bases; Karen and Lang'ata suit park and Giraffe Centre access with a greener, quieter feel. The CBD is convenient for the museum and transport but emptier and less comfortable after dark, and airport-area hotels suit early departures only.",
    "safety": "Petty theft, phone snatching and vehicle break-ins occur, particularly in crowded areas and after dark; use app-based rides at night rather than walking. Road accidents and matatu driving are a real hazard, and valuables should not be displayed in traffic.",
    "budgetNotes": "Relative tier: moderate for the city itself, with safari add-ons, park entry fees, private drivers and international hotels as the main cost drivers. Local food, ride-hailing and mid-range lodging are reasonable by capital-city standards.",
    "researchTodos": [
      "Recheck eTA requirements, fees category and processing times on the official portal",
      "Recheck Nairobi National Park entry payment method (cashless rules change)"
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "new-york": {
    "summary": "New York City is a dense, walkable, multi-borough metropolis where neighbourhoods, museums, food scenes and performing arts differ sharply block to block. Manhattan is the usual first base, but Brooklyn, Queens and the Bronx hold much of the city's everyday culture and immigrant foodways.",
    "whyGo": "Go for world-scale museums, theatre, architecture, and eating across many cuisines in one transit network, plus parks and waterfronts that soften the density. It rewards walking and neighbourhood-level planning more than checklist sightseeing.",
    "bestSeason": "Late spring and early-to-mid autumn usually balance mild temperatures with outdoor life; summer can be hot and humid and winter cold with occasional snow. Shoulder periods may ease hotel demand outside major events and holidays, but the city is busy year-round.",
    "entryVisa": "Entry is passport-dependent: some nationalities travel visa-free under the Visa Waiver Program with ESTA authorization, others need a visitor visa in advance from a U.S. consulate. Check the U.S. Department of State and CBP ESTA guidance for your passport, purpose and prior travel history before booking non-refundable travel.",
    "moneyPayment": "The U.S. dollar is used, and contactless cards and phone wallets are accepted almost everywhere, including OMNY tap-to-pay on transit. Cash is still useful for small vendors and tips; tipping is customary in restaurants, bars, taxis and many personal services.",
    "connectivity": "Mobile coverage is extensive and public Wi-Fi is common in hotels, cafes and libraries, though quality varies underground. An eSIM or roaming plan works well; download offline subway maps and tickets in case of dead zones in stations.",
    "gettingAround": "The subway, buses, commuter rail, ferries, walking and cycling cover most trips; MTA and OMNY are the core transit names, with Google Maps, Apple Maps and Transit for directions. Driving and parking in Manhattan are usually slow and costly, while Uber, Lyft and yellow taxis fill gaps late at night.",
    "stayAreas": "Midtown and the Upper West Side suit first visits for transit and sights; the Lower East Side, Williamsburg and Long Island City offer livelier or better-value bases with subway links. Choose by nearest subway lines rather than straight-line distance, and check noise if staying above nightlife streets.",
    "safety": "Petty theft, scams around major sights, and crowded-platform risks are the main visitor concerns; keep valuables secured and stay aware on late-night transit. Areas vary by block and hour, so use current local advice, well-lit routes, and licensed transport when unsure.",
    "budgetNotes": "High-cost tier by global standards, driven mainly by lodging, dining out, theatre and airport transfers. Costs fall with outer-borough stays, transit passes or fare capping where available, museum free or pay-what-you-wish windows, and eating in neighbourhood food halls and markets.",
    "researchTodos": [
      "Recheck ESTA/visa rules and any transit service changes or major-event closures close to travel dates."
    ],
    "source": "Provenance: official U.S. State Department/CBP and MTA/OMNY guidance, city tourism and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "panama-city": {
    "summary": "Panama City is a canal and finance hub where a skyline of towers faces the colonial streets of Casco Viejo and the locks of the Panama Canal. It blends Afro-Caribbean, Indigenous and immigrant influences and works well as a stopover or base for the canal, islands and highlands.",
    "whyGo": "Go for the Miraflores locks, Casco Viejo, the Amador Causeway, seafood and markets, and easy connections across the Americas. The contrast between old town, banking district and canal engineering is the core experience.",
    "bestSeason": "The dry season roughly mid-December to April is sunniest; the rest of the year is hot, humid and rainy, with downpours that can flood streets. Temperatures stay tropical year-round, so plan outdoor sightseeing early or late in the day.",
    "entryVisa": "Entry is passport-dependent: many nationalities enter visa-free for tourism, some need a visa or stamped visa in advance, and onward travel and funds may be checked. Check Panama's Servicio Nacional de Migracion and Autoridad de Turismo de Panama (ATP) for your passport.",
    "moneyPayment": "Panama uses the U.S. dollar alongside balboa coins; cards are widely accepted in the city, while cash helps for markets, taxis and small eateries. Yappy is the dominant local phone-payment app tied to Panamanian bank accounts, so visitors mainly use cards and cash.",
    "connectivity": "Coverage is strong in the capital and along main highways, weaker on islands and in rural areas. eSIM or local prepaid SIMs are straightforward, and WhatsApp is widely used by hotels, drivers and restaurants.",
    "gettingAround": "The Metro and MiBus network serve key corridors with a rechargeable card, while Uber, inDrive and taxis fill gaps; Waze and Google Maps handle navigation. Traffic is heavy, walking between districts is often impractical in heat, and the airport has a metro link plus taxi and app options.",
    "stayAreas": "Casco Viejo suits atmosphere and dining but can be noisy; Obarrio, El Cangrejo and San Francisco offer central hotels, restaurants and metro access; Punta Pacifica is upscale and car-oriented. Choose based on metro access and whether evenings in Casco Viejo matter most.",
    "safety": "Robbery, pickpocketing and scams occur, and safety varies between Casco Viejo's polished core, surrounding streets and other districts. Use app-based transport at night, avoid displaying valuables, and take current local advice on areas such as parts of Calidonia and Curundu.",
    "budgetNotes": "Mid-cost tier, driven by Casco Viejo and business-district lodging, canal tours and dining; metro rides, markets and local fondas are inexpensive. Costs rise during Carnival, major conferences and dry-season weekends.",
    "researchTodos": [
      "Recheck entry rules, canal visitor arrangements, metro or airport-link changes, and rainy-season flooding before travel."
    ],
    "source": "Provenance: official Migracion, ATP/Visit Panama, Metro de Panama and MiBus sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "paris": {
    "summary": "Capital of France, organised into arrondissements around the Seine, with dense metro coverage and highly walkable central districts. Landmarks, museums and neighbourhood markets sit within a compact historic core.",
    "whyGo": "Art and architecture from the Louvre and Musée d'Orsay to Gothic churches, café and bakery culture, fashion and design districts, and distinct neighbourhoods such as Le Marais, Saint-Germain and Belleville. High-speed rail makes it a hub for wider France and neighbouring countries.",
    "bestSeason": "Spring and autumn balance mild weather with somewhat smaller crowds than midsummer. Summer brings long evenings, heat and peak visitor numbers; winter is cold and grey but museum- and café-focused trips work well, with holiday-period demand spikes.",
    "entryVisa": "France is in the Schengen Area: many nationalities enter visa-free for short stays, others need a Schengen visa in advance via France-Visas (French Ministry for Europe and Foreign Affairs). The EU ETIAS travel authorisation for visa-free visitors was still in planned rollout as of late 2026 and must be rechecked with official EU sources before travel; entry is passport-dependent.",
    "moneyPayment": "Currency is the euro (EUR). Cards and contactless phone payment are widely accepted; small cash amounts help at markets and for minor purchases. Tipping is modest and service is usually included in restaurant bills.",
    "connectivity": "Operators Orange, SFR, Bouygues Telecom and Free offer prepaid and eSIM options, and coverage in the city is strong. Île-de-France Mobilités, SNCF Connect, Citymapper and TheFork apps cover transit, rail and restaurant booking.",
    "gettingAround": "The Métro, RER suburban rail, buses and trams run under Île-de-France Mobilités, with Navigo passes and contactless options replacing most paper tickets. Central Paris is very walkable; Vélib' bike-share is extensive, and Uber, Bolt and licensed taxis cover late or luggage-heavy trips.",
    "stayAreas": "Le Marais and Saint-Germain-des-Prés are central and atmospheric at higher cost. Bastille/Oberkampf and the Canal Saint-Martin area offer local dining with good metro links, while Montmartre is scenic but hillier and farther from some sights.",
    "safety": "Main visitor risks are pickpocketing and distraction scams around major sights and transit, plus occasional protests that disrupt transport. Keep bags closed in crowds, be wary of unsolicited petitions or bracelet sellers, and check RATP/SNCF alerts on demonstration days.",
    "budgetNotes": "High relative tier. Accommodation in central arrondissements, sit-down dining and major attractions drive costs; bakery lunches, market food, free first-Sunday or reduced museum entries where offered, and staying near a metro line outside the core reduce spend.",
    "researchTodos": [
      "Recheck ETIAS operational status with official EU sources before travel.",
      "Check RATP and SNCF strike notices for travel dates."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "pyongyang": {
    "summary": "Capital of North Korea (DPRK) and a flagged, restricted-access destination: independent travel is not possible, and visits, when permitted at all, are only on state-approved guided tours with fixed itineraries. Access rules are nationality-dependent and have been largely closed to foreign tourists in recent years, with limited exceptions.",
    "whyGo": "This is not a conventional leisure recommendation. For the small number of visitors admitted on approved tours, interest centres on monumental architecture, museums and state-organised sights, but any visit carries unusual legal, safety and ethical considerations that must be weighed before considering it.",
    "bestSeason": "Spring and autumn offer the mildest weather; winter is cold and dry and summer is hot and humid. Season is secondary to whether entry is permitted at all for the traveller's nationality and whether tours are operating.",
    "entryVisa": "Passport-dependent and highly restricted: there is no visa-free or eVisa route for tourists, visas are issued only in advance through approved tour arrangements and DPRK missions, and some nationalities are barred by their own governments or by the DPRK. The relevant authorities are the DPRK consular authorities (via specialist tour operators) and the traveller's own government for travel restrictions and advisories, which must both be checked.",
    "moneyPayment": "Visitors on approved tours typically prepay a package covering accommodation, meals, transport and guides, and pay on the ground in foreign currency cash (commonly euros, US dollars or Chinese yuan) at tourist venues. Foreign bank cards and payment apps do not work, and the North Korean won is not meaningfully available to short-stay visitors.",
    "connectivity": "There is no public internet access for foreign visitors and foreign mobile phones have historically had no usable service beyond a limited local SIM for international calls, without data. Assume complete disconnection, no access to maps, messaging or banking apps, and that communications may be monitored.",
    "gettingAround": "Movement is only with assigned guides and drivers on an approved itinerary; independent walking, public transport use and unaccompanied sightseeing are not permitted. Entry, when permitted, is typically by air or rail via Beijing or by routes from Russia, arranged as part of the tour.",
    "stayAreas": "Visitors stay only in designated hotels for foreigners, historically including the Yanggakdo International Hotel on Yanggak Island and the Koryo Hotel in the centre. There is no choice of neighbourhood or independent accommodation.",
    "safety": "High-risk and flagged: governments commonly advise against all or all-but-essential travel, citing risks of arrest, long-term detention and limited or no consular access. Rules on photography, religious material, political discussion and respect for leaders' images are strictly enforced, and breaking them can have severe consequences.",
    "budgetNotes": "High fixed-cost tier when tours operate, because the price is an all-inclusive package with guides, drivers and designated hotels rather than independently booked components. There is no budget or independent-travel version of a visit.",
    "researchTodos": [
      "Recheck whether tourist visas are being issued at all, and for which nationalities, via specialist operators and official advisories.",
      "Recheck the traveller's own government travel advisory and any legal ban on travel to the DPRK."
    ],
    "source": "Official and specialist sources consulted generically: DPRK official portal and state media (Naenara, KCNA, Rodong Sinmun), Air Koryo, specialist tour operators and government travel advisories.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "researching"
  },
  "reykjavik": {
    "summary": "Capital of Iceland and the country's main gateway, a small coastal city of colourful houses, museums and harbour districts. Most famous natural sights lie outside the city and require tours or a rental car.",
    "whyGo": "Gateway to waterfalls, glaciers, volcanic landscapes, geothermal lagoons and, in season, northern lights or midnight sun, combined with Icelandic design, seafood and a compact cultural scene. Day trips cover the Golden Circle and Reykjanes peninsula.",
    "bestSeason": "Summer offers near-continuous daylight and the easiest road conditions, at peak demand. Winter brings short days, possible aurora viewing and storms that can disrupt plans; shoulder seasons balance light, weather risk and crowds.",
    "entryVisa": "Iceland is in Schengen and the EEA: many nationalities enter visa-free for short stays, others need a Schengen visa in advance via the Icelandic Directorate of Immigration (Útlendingastofnun). The EU ETIAS authorisation for visa-free visitors was still in planned rollout as of late 2026 and must be rechecked with official EU sources; entry is passport-dependent.",
    "moneyPayment": "Currency is the Icelandic króna (ISK), but card and phone payment are accepted almost everywhere, including small purchases and rural stops. Cash is rarely needed; prices are high and tipping is not customary.",
    "connectivity": "Operators Síminn, Vodafone Iceland (Sýn) and Nova provide strong coverage in town and along main roads, with prepaid and eSIM options. Road.is, SafeTravel.is, Vedur.is (weather) and the Strætó app are the essential local information tools.",
    "gettingAround": "Strætó buses serve the capital area, but most visitors walk the compact centre and use organised tours, airport coaches (Flybus, Airport Direct) or rental cars for sights beyond. Winter driving demands experience, suitable tyres and checking road and weather conditions before every departure.",
    "stayAreas": "Miðborg (downtown) near Laugavegur and the Old Harbour suits first stays and tour pickups. Vesturbær is quieter and residential, while areas near BSI bus terminal or Kringlan trade atmosphere for parking and lower relative cost.",
    "safety": "City crime risk is low; the dominant hazards are weather, icy pavements, rapidly changing road conditions and natural sites where waves, cliffs and geothermal areas injure unprepared visitors. Register travel plans on SafeTravel.is, respect closures and barriers, and never stop on roads to view aurora.",
    "budgetNotes": "Very high relative tier, among the most expensive in Europe. Accommodation, restaurant meals, alcohol, car rental and guided tours drive costs; self-catering from Bónus or Krónan supermarkets, free city walking and fewer paid excursions are the main offsets.",
    "researchTodos": [
      "Recheck ETIAS operational status with official EU sources before travel.",
      "Check road.is and vedur.is conditions before any winter driving or tour."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "rio-de-janeiro": {
    "summary": "Rio de Janeiro is Brazil's coastal former capital, where granite peaks, rainforest, lagoons and Atlantic beaches cut through a dense city of distinct neighbourhoods. Copacabana, Ipanema, Santa Teresa, Lapa and the historic centre each offer a different Rio.",
    "whyGo": "Go for beaches, Sugarloaf and Corcovado views, samba and bossa nova, museums, and Tijuca Forest trails within the city. Landscape is the headline, but neighbourhood choice and safety awareness shape the trip.",
    "bestSeason": "May to October is generally drier and milder; December to March is hot, humid, rainy and peak season around Carnival and New Year. Sudden storms can flood streets and close trails in any wet period.",
    "entryVisa": "Entry is passport-dependent: many nationalities enter visa-free for tourism, while some require an eVisa or visa in advance under rules that have changed in recent years. Check Brazil's Ministerio das Relacoes Exteriores (MRE) and Policia Federal guidance for your passport well before booking.",
    "moneyPayment": "The Brazilian real is used; cards and contactless payment are widely accepted, and Pix is the dominant instant-payment system tied to Brazilian accounts, so visitors mainly use cards and small cash. Use bank ATMs, decline dynamic currency conversion, and keep cash minimal for beach vendors.",
    "connectivity": "Coverage is strong in urban Rio and eSIM or local prepaid SIMs are common, though SIM registration may require identification. WhatsApp is essential, iFood dominates food delivery, and Google Maps and Waze handle navigation.",
    "gettingAround": "The Metro, BRT, buses and VLT tram use RioCard Mais and contactless options on some modes; Uber and 99 are the main ride-hailing apps. Walking suits beach neighbourhoods, cycling paths line the shore, and traffic plus hills make cross-city trips slow.",
    "stayAreas": "Ipanema and Leblon suit beach access and dining at higher cost; Copacabana offers broad hotel choice and metro links; Botafogo and Flamengo are more residential and central; Santa Teresa is atmospheric but hillier and less connected. Stay near a Metro station for centre and stadium trips.",
    "safety": "Robbery, phone and jewellery snatching, and beach theft are significant concerns, and safety varies sharply by neighbourhood, favela proximity and hour. Carry minimal valuables, avoid displaying phones on the street, use app-based transport at night, do not enter favelas without reputable local guidance, and heed current local advice.",
    "budgetNotes": "Mid-cost tier overall, driven by beachfront lodging in peak season, Carnival and New Year demand, and paid viewpoints or tours. Local eateries, metro rides and beach time are comparatively inexpensive, while exchange rates shift value.",
    "researchTodos": [
      "Recheck eVisa rules, Carnival or event demand, weather and trail closures, and current neighbourhood safety advice before travel."
    ],
    "source": "Provenance: official MRE/Policia Federal, Rio municipal and MetroRio/RioCard sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "riyadh": {
    "summary": "Capital of Saudi Arabia, a large desert metropolis of government districts, business towers, malls and historic quarters, now served by a new metro network. Extreme summer heat and car-oriented distances shape visits.",
    "whyGo": "Diriyah's At-Turaif heritage site, the National Museum, Souq Al Zal, contemporary architecture such as KAFD and Kingdom Centre, and a growing café, restaurant and events scene under Vision 2030. It is the main gateway for business and for onward travel within the kingdom.",
    "bestSeason": "November to February is mildest for outdoor sightseeing. Summer heat is extreme and activity shifts indoors and to evenings; Ramadan alters opening rhythms and dining hours each year.",
    "entryVisa": "Entry is passport-dependent: eligible nationalities can obtain a tourist eVisa via the Saudi Ministry of Tourism (Visit Saudi) portal, some qualify for visa on arrival under conditions, and others need a visa in advance via Saudi missions under the Ministry of Foreign Affairs. Confirm category, insurance requirements and permitted activities (tourism versus Umrah) with official sources.",
    "moneyPayment": "Currency is the Saudi riyal (SAR), pegged to the US dollar. Cards, Apple Pay and mada (the local debit scheme) are widely accepted; cash is useful in souks and small shops. STC Pay and similar wallets are common locally.",
    "connectivity": "STC, Mobily and Zain provide strong coverage and visitor SIM/eSIM options, subject to identity registration. HungerStation, Jahez, Careem, Uber and Google Maps are everyday apps; some content and VoIP services are restricted.",
    "gettingAround": "The Riyadh Metro and bus network (Riyadh Public Transport) now serve major corridors, but the city remains car-oriented and distances are long. Ride-hailing (Uber, Careem) is the default for many trips; driving requires caution given fast, assertive traffic.",
    "stayAreas": "Al Olaya and Al Sulaimaniyah suit central business and dining access; KAFD and northern districts suit newer hotels and offices. Al Batha and older central areas are closer to souks and heritage sites with a more local character.",
    "safety": "Street crime is low, but laws and social norms around alcohol (prohibited), dress, public behaviour, photography and social media are strict, with severe penalties for drugs. Heat, road safety and respecting prayer-time and Ramadan rhythms are key practical issues.",
    "budgetNotes": "High-to-medium relative tier. Business-district hotels, imported dining and ride-hailing across long distances drive costs; local restaurants, souks, metro travel where routes fit and off-season (summer) rates offset spend.",
    "researchTodos": [
      "Recheck eVisa eligibility, insurance and activity permissions with official Saudi sources.",
      "Check Riyadh Metro line openings and Ramadan dates for travel period."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "rome": {
    "summary": "Capital of Italy, where ancient, medieval, Renaissance and modern layers sit side by side across a sprawling, hill-divided city. The historic centre is walkable, while outer districts rely on metro, tram and bus.",
    "whyGo": "Unmatched concentration of ancient sites (Colosseum, Forum, Pantheon), Vatican museums and churches, and Roman food traditions from trattorias to markets such as Testaccio. Neighbourhoods like Trastevere, Monti and Garbatella each have a distinct local life beyond the headline sights.",
    "bestSeason": "Spring and autumn are mildest for walking-heavy sightseeing. Summer is hot and crowded, especially at outdoor ruins; winter is cooler and quieter with occasional rain, suiting museums and churches.",
    "entryVisa": "Italy is in the Schengen Area: many nationalities enter visa-free for short stays, others need a Schengen visa in advance via the Italian Ministry of Foreign Affairs (Visto per l'Italia portal). The EU ETIAS authorisation for visa-free visitors was still in planned rollout as of late 2026 and must be rechecked with official EU sources; entry is passport-dependent.",
    "moneyPayment": "Currency is the euro (EUR). Cards and contactless payment are common in hotels, restaurants and shops, but small cash is useful for cafés, markets and minor purchases. Tourist accommodation taxes are typically charged per night by the municipality.",
    "connectivity": "TIM, Vodafone, WindTre and Iliad sell prepaid and eSIM options with good city coverage. ATAC and Moovit or Citymapper cover transit, Trenitalia and Italo apps handle rail, and TheFork and Glovo cover restaurants and delivery.",
    "gettingAround": "Metro lines A, B and C, trams and buses are run by ATAC; the historic centre is best on foot, as several sights sit in limited-traffic zones. Roma Termini is the main rail hub, taxis are white and metered, and Uber operates in a premium form alongside local ride options such as FreeNow.",
    "stayAreas": "Monti and the streets near the Colosseum balance centrality with local dining. Trastevere is lively and atmospheric across the river, Prati suits Vatican-focused stays, and Testaccio or San Lorenzo offer a more residential feel with transit links.",
    "safety": "Pickpocketing on crowded buses, metro lines and around Termini and major sights is the principal visitor risk, along with common tourist scams near landmarks. Use official taxis, keep valuables in front pockets or closed bags, and take care crossing wide, fast roads.",
    "budgetNotes": "High-to-medium relative tier, below Paris and London but rising in peak season. Central accommodation, guided access to major sites and sit-down dining drive costs; free churches and piazzas, market and bakery food, and staying near a metro stop outside the core are effective offsets.",
    "researchTodos": [
      "Recheck ETIAS operational status with official EU sources before travel.",
      "Verify advance-ticket release windows for the Colosseum and Vatican Museums."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "san-jose": {
    "summary": "San Jose is Costa Rica's capital and main transport hub, a working city of markets, museums and neighbourhood cafes set in the Central Valley. Many visitors pass through briefly, but Barrio Escalante, the central markets and national museums reward a day or two.",
    "whyGo": "Go as a gateway to volcanoes, cloud forest and coasts, and for Costa Rican food, coffee culture and museums in a compact centre. It is less about grand sights and more about logistics, eating and understanding everyday Tico life.",
    "bestSeason": "The dry season roughly December to April is easiest for city and onward travel; the green season brings afternoon rain but lush landscapes and fewer crowds. Central Valley temperatures are spring-like year-round, cooler at night than the coasts.",
    "entryVisa": "Entry is passport-dependent: many nationalities enter visa-free for tourism, others need a visa in advance, and proof of onward travel and sufficient funds may be requested. Check Costa Rica's Direccion General de Migracion y Extranjeria (DGME) for your passport before booking.",
    "moneyPayment": "The Costa Rican colon is used and U.S. dollars are also commonly accepted in tourism, though change may come in colones and rates vary. Cards and contactless payment are widespread; SINPE Movil is the locals' phone-number transfer system tied to Costa Rican bank accounts, so short-term visitors generally rely on cards and cash.",
    "connectivity": "Coverage is good in the Central Valley and eSIM or local prepaid SIMs are easy to obtain with identification. Waze is the house-standard driving app, WhatsApp runs tours and shuttles, and offline maps help once leaving main highways.",
    "gettingAround": "Buses and the INCOFER urban train serve the metro area, with contactless SINPE-TP payment rolling out but cash still useful on many buses. Uber and DiDi operate in the greater San Jose area alongside official red taxis; traffic congestion makes short distances slow at peak hours.",
    "stayAreas": "Barrio Escalante and Los Yoses suit food and a calmer base; downtown puts markets and museums first but is noisier and less pleasant after dark; Escazu and Santa Ana are suburban and car-oriented. For early airport departures, consider staying near the airport in Alajuela.",
    "safety": "Petty theft, bag snatching and scams around bus terminals and the centre are the main concerns, and some downtown areas feel unsafe at night. Use app-based or official taxis, keep phones and valuables discreet, and do not leave belongings visible in cars.",
    "budgetNotes": "Mid-to-high-cost tier for the region, driven by lodging, rental cars, tours and imported food and drink; local sodas, markets and buses are comparatively affordable. Costa Rica overall tends to cost more than neighbouring countries, especially in peak dry season.",
    "researchTodos": [
      "Recheck entry and onward-ticket rules, road or volcanic activity, and bus or train payment changes before travel."
    ],
    "source": "Provenance: official DGME, Banco Central de Costa Rica, INCOFER and Visit Costa Rica sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "santiago": {
    "summary": "Santiago is Chile's capital in a valley ringed by the Andes, combining colonial centre, modern business districts, markets and strong wine and food culture. Cerro San Cristobal, Lastarria, Bellavista and Providencia anchor most stays, with Valparaiso and wine valleys as day trips.",
    "whyGo": "Go for museums, markets, seafood, wine, and Andes views, plus access to ski areas in winter and the coast or vineyards year-round. Air quality and seasonal smog can affect views and outdoor plans.",
    "bestSeason": "Spring and autumn are mild and clearer; summer is hot and dry, winter cool with rain and ski season in the nearby Andes. Winter temperature inversions can trap smog, so check air quality if sensitive.",
    "entryVisa": "Entry is passport-dependent: many nationalities enter visa-free for tourism, some need a visa or eVisa in advance, and a PDI entry receipt issued on arrival must be kept. Check Chile's Servicio Nacional de Migraciones (SERMIG) and Policia de Investigaciones (PDI) guidance for your passport.",
    "moneyPayment": "The Chilean peso is used; cards and contactless payment are widely accepted, including in many markets and transit contexts, while cash helps for small vendors. Mercado Pago and local bank apps are common, and visitors should keep the PDI receipt for hotels and departure.",
    "connectivity": "Coverage is strong in Santiago and eSIM or local prepaid SIMs are straightforward with identification. WhatsApp is widely used, and Rappi, PedidosYa and Uber Eats cover delivery.",
    "gettingAround": "The Metro is extensive and efficient, integrated with Red Movilidad buses using the bip! card or contactless options where available; Google Maps plans trips well. Uber, Cabify and DiDi are common, traffic is heavy at peak hours, and the airport bus and transfer services link to central stations.",
    "stayAreas": "Lastarria and Bellavista suit culture and dining; Providencia offers a balanced, well-connected base; Las Condes is modern and businesslike; the historic centre suits sights but needs care at night. Stay near a Metro station on Lines 1 or 5 for easiest movement.",
    "safety": "Robbery, phone snatching and scams around the centre, markets and transport hubs are concerns, and protest disruption can affect central areas. Use app-based transport at night, keep valuables discreet, avoid demonstrations, and follow current local advice.",
    "budgetNotes": "Mid-to-high-cost tier for South America, driven by lodging in Providencia and Las Condes, dining and wine or ski excursions. Metro travel, markets and set lunches are comparatively affordable, and costs rise in ski season and during major events.",
    "researchTodos": [
      "Recheck entry and PDI receipt rules, air quality, protest disruption, and ski or wine-valley conditions before travel."
    ],
    "source": "Provenance: official SERMIG/PDI, Metro de Santiago and Red Movilidad sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "seoul": {
    "summary": "South Korea's capital, a large, fast-moving city where Joseon-era palaces and traditional markets sit among high-rise business districts and dense café and shopping streets. It is a major hub for Korean food, beauty and popular culture.",
    "whyGo": "For palace and old-neighbourhood sightseeing (Gyeongbokgung, Bukchon, Insadong), markets and street food, and neighbourhoods with distinct characters such as Hongdae, Seongsu and Itaewon. Day trips include the DMZ area (organised tours only), Suwon and hiking on Bukhansan at the city's edge.",
    "bestSeason": "Spring (April to May) and autumn (September to November) are mildest, with cherry blossom and autumn foliage. Summer is hot, humid and rainy in the monsoon period, and winter is cold and dry with occasional snow.",
    "entryVisa": "Passport-dependent: many nationalities enter visa-free for short stays, some visa-free travellers must obtain a K-ETA (Korea Electronic Travel Authorization) in advance unless temporarily exempt, and others need a visa in advance. The authorities are the Korea Immigration Service/Ministry of Justice via the official K-ETA and Korea Visa Portal sites.",
    "moneyPayment": "The won (KRW) is used and card payment is near-universal, including for small purchases; cash is rarely essential in the city. Locals use KakaoPay and Naver Pay and T-money transport cards, though visitor use of local payment apps is limited without local banking or phone registration.",
    "connectivity": "Mobile data is fast and coverage is excellent; visitor eSIMs and SIMs are easy to obtain and public Wi-Fi is common. KakaoTalk is the dominant messaging app, Naver is the dominant search portal, and Naver Map or KakaoMap give better local listings and transit detail than global map apps.",
    "gettingAround": "The subway network is extensive, clean and cheap in relative terms, supplemented by buses; a T-money card (or compatible contactless options where offered) covers both. Kakao T is the main taxi-hailing app, and Incheon Airport connects by AREX rail, airport buses and taxis, with Gimpo closer for regional flights.",
    "stayAreas": "Myeongdong and the City Hall/Jongno area are central for first visits and sightseeing; Hongdae suits nightlife and younger crowds. Gangnam is a business and shopping district south of the river, while Insadong and Bukchon offer traditional character with fewer large hotels.",
    "safety": "Seoul is generally very safe for visitors, with low violent crime; watch for traffic, crowded nightlife areas, summer heat and winter ice. Tensions on the Korean Peninsula are a background factor, so checking current government travel advisories before travel is sensible.",
    "budgetNotes": "Mid-to-high-cost tier: accommodation and imported or premium dining drive spend, while local food, markets and public transport are good value. Costs rise during blossom and autumn peaks and around major concerts or events.",
    "researchTodos": [
      "Recheck K-ETA requirement and any temporary exemption for the traveller's passport on the official K-ETA site.",
      "Recheck current government travel advisory for the Korean Peninsula."
    ],
    "source": "Official and local sources consulted generically: Korea Immigration Service/K-ETA, Korail, Naver Map, KakaoMap/Kakao T and VisitKorea materials.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "shanghai": {
    "summary": "China's largest city and financial centre, where the colonial-era Bund faces the Pudong skyline across the Huangpu River. It combines historic lane neighbourhoods, major museums and a dense, international dining and shopping scene.",
    "whyGo": "For the Bund and Pudong views, the former French Concession's tree-lined streets, Yu Garden and old-city lanes, and museums along People's Square and the West Bund. Day trips by high-speed rail reach Suzhou, Hangzhou and water towns such as Zhujiajiao.",
    "bestSeason": "Spring (March to May) and autumn (October to November) are most comfortable. Summer is hot and humid with typhoon-season rain, and winter is cold and damp, though rarely severely so.",
    "entryVisa": "Passport-dependent: some nationalities qualify for unilateral visa-free entry, some for mutual visa exemption, some for visa-free transit with an onward ticket to a third country or region, and others need a visa in advance. The authorities are the National Immigration Administration and the Ministry of Foreign Affairs/Chinese consulates; the official category for the specific passport must be checked before booking.",
    "moneyPayment": "The renminbi (CNY) is used in a largely cashless economy: Alipay and WeChat Pay dominate, with visitor onboarding for foreign cards now offered, though small-vendor acceptance and limits vary. Foreign cards work in hotels, malls and larger restaurants, and some cash remains a useful fallback.",
    "connectivity": "Mobile coverage is strong, but many foreign websites and apps are blocked or unreliable without arrangements made before arrival, and local services often assume a Chinese phone number. Amap (Gaode) and Baidu Maps are the main local maps, Dianping leads restaurant discovery, and Xiaohongshu and WeChat drive local recommendations and bookings.",
    "gettingAround": "The metro network is one of the world's largest and covers most visitor areas, paid via transport cards, QR codes in Alipay/WeChat or contactless options where available. Didi is the main ride-hailing app, and Pudong Airport connects by maglev, metro and taxi, with Hongqiao Airport and station serving domestic and high-speed rail travel.",
    "stayAreas": "The Bund/Nanjing Road and People's Square are central for first visits; the former French Concession (around Wukang Road, Anfu Road and Huaihai Road) offers character, cafés and boutique hotels. Jing'an is well connected and upscale, while Pudong/Lujiazui suits business stays near the towers.",
    "safety": "Street crime is low; practical concerns are traffic, summer heat and humidity, typhoon-season disruption, air-quality episodes and tourist-targeted scams near the Bund and Nanjing Road. Expect surveillance and ID checks at stations and some venues, and follow local rules on photography in sensitive places.",
    "budgetNotes": "Mid-to-high-cost tier within China: accommodation in central districts and premium dining drive spend, while metro travel and local eateries are good value. Costs rise during major trade fairs, holidays and peak spring/autumn weekends.",
    "researchTodos": [
      "Recheck National Immigration Administration visa-free, mutual-exemption and transit categories for the traveller's passport.",
      "Recheck typhoon-season forecasts for summer and early-autumn travel."
    ],
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "singapore": {
    "summary": "Singapore is a compact city-state and global aviation, finance, and shipping hub where a highly efficient MRT network links heritage districts, hawker centres, and futuristic waterfront architecture. It is one of Asia's easiest cities to navigate, with English widely used and strict, well-enforced public rules.",
    "whyGo": "Go for the hawker-centre food culture — Maxwell, Tiong Bahru Market, Old Airport Road — plus Gardens by the Bay, the National Gallery and Asian Civilisations Museum, and heritage neighbourhoods such as Kampong Glam, Little India, Chinatown, and Tiong Bahru. Sentosa, the Botanic Gardens, and island ferries add green and coastal options within a small footprint.",
    "bestSeason": "Singapore is hot and humid year-round with no true dry season; February to April tends to be relatively drier and sunnier, while November to January brings more monsoon rain. Plan indoor breaks at midday, carry rain cover, and check the Meteorological Service Singapore forecast and haze advisories when regional fires affect air quality.",
    "entryVisa": "Entry is passport-dependent: many nationalities are visa-exempt for short visits, others need a Singapore entry visa arranged in advance through an authorised channel, and all travellers generally complete the SG Arrival Card before arrival. The authoritative source is Singapore's Immigration & Checkpoints Authority (ICA); confirm visa requirement, stay length, and arrival-card rules before booking.",
    "moneyPayment": "The currency is the Singapore dollar (SGD), and contactless cards and mobile wallets are accepted almost everywhere, including MRT and bus fares. PayNow and NETS QR serve residents with local bank accounts, while cash is rarely needed beyond some hawker stalls and small shops, though carrying a little is prudent.",
    "connectivity": "Singtel, StarHub, M1, and Simba provide fast, dense coverage, with tourist eSIMs and prepaid SIMs at Changi Airport and convenience stores. Free Wi-Fi is widespread in malls, libraries, and attractions, and transport and food apps assume mobile data.",
    "gettingAround": "The MRT and LRT, coordinated by the Land Transport Authority, cover most of the island and accept contactless bank cards as well as EZ-Link stored-value cards; buses fill the gaps. Grab and Gojek handle ride-hailing, taxis are metered and regulated, and walking is practical in the central districts despite the heat.",
    "stayAreas": "Marina Bay and the Civic District suit first visits and waterfront sights; Orchard suits shopping and MRT access. Tiong Bahru and Joo Chiat/Katong offer heritage streets and strong food scenes, Bugis and Kampong Glam balance centrality and character, and staying near an MRT station matters more than the specific neighbourhood.",
    "safety": "Singapore is very safe by global-city standards, with low street crime and well-lit public spaces. The main cautions are legal and environmental: strict rules on littering, smoking areas, chewing gum import, and drug offences, plus heat, sudden storms, and occasional haze; follow ICA and National Environment Agency guidance.",
    "budgetNotes": "Singapore is a high budget-tier city, driven by hotel rates, alcohol prices, and imported goods, while hawker-centre meals, MRT rides, and many museums remain comparatively affordable. Cost control comes from eating at hawker centres, using public transport, and choosing hotels outside the Marina Bay premium zone.",
    "researchTodos": [
      "Recheck visa requirement and SG Arrival Card rules with Singapore's ICA before booking.",
      "Recheck haze and heavy-rain advisories from NEA/Meteorological Service Singapore close to travel."
    ],
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "suva": {
    "summary": "Suva, Fiji's capital on the south-east coast of Viti Levu, is a working Pacific port and government city rather than a resort town, centred on the harbour, the municipal market and colonial-era buildings around Albert Park. It suits travellers who want everyday Fijian and Indo-Fijian city life, museums and markets, and a base for the Coral Coast, Pacific Harbour or onward inter-island travel.",
    "whyGo": "Go for the Fiji Museum and Thurston Gardens, the produce and handicraft stalls of Suva Municipal Market, and a food scene spanning Fijian, Indo-Fijian curry houses, Chinese and other Pacific influences. Suva also gives access to Colo-i-Suva Forest Park, the University of the South Pacific campus, and bus routes along the Kings and Queens Roads.",
    "bestSeason": "The drier, slightly cooler season (roughly May–October) is generally more comfortable, while November–April is hotter, more humid and the tropical cyclone season, when heavy rain and flooding are more likely. Suva is famously rainy year-round, so plan flexible days and carry rain protection in any month.",
    "entryVisa": "Entry is passport-dependent: many nationalities receive a visitor permit on arrival for a limited stay, while others must obtain a visa in advance from a Fiji mission or through the Fiji Immigration Department. Travellers should confirm their category, passport validity and any onward-ticket or funds requirements with Fiji Immigration before departure.",
    "moneyPayment": "The currency is the Fijian dollar (FJD); cards are accepted in hotels, larger restaurants and supermarkets in Suva, but cash remains important for markets, taxis, small eateries and travel outside the capital. Mobile money such as Vodafone M-PAiSA and Digicel MyCash is widely used locally, and ATMs from banks such as BSP and Westpac Fiji are available in the city.",
    "connectivity": "Vodafone Fiji and Digicel are the main mobile networks, with prepaid SIM and eSIM options and good 4G coverage in Suva; coverage and speeds vary on outer islands and in rural areas. Hotel and cafe Wi-Fi exists but can be slow, so a local data plan is useful for maps, bus information and messaging.",
    "gettingAround": "Suva's bus station near the market is the hub for city buses and intercity coaches such as Sunbeam Transport and Pacific Transport along the Queens and Kings Roads; city buses use the eTransport card system rather than cash fares. Taxis are plentiful and should be agreed or metered as locally required, driving is on the left, and Nausori Airport handles domestic and some regional flights while most long-haul arrivals use Nadi on the other side of Viti Levu.",
    "stayAreas": "Central Suva around the Grand Pacific Hotel, Albert Park and the government buildings suits sightseeing and business, with the widest choice of hotels and restaurants. Areas along Victoria Parade and towards Lami or Nasese offer quieter stays with harbour views, while budget guesthouses cluster near the CBD and market; resort-style beaches are not in Suva itself.",
    "safety": "Suva is generally welcoming, but visitors should use normal city precautions, avoid isolated areas late at night, and take care with valuables in crowded markets and bus stations. Seasonal risks include cyclones, flooding and dengue fever, so follow Fiji Meteorological Service warnings, use mosquito protection, and be cautious on wet roads and around harbour water quality.",
    "budgetNotes": "Relative tier: moderate — generally below Sydney and Auckland for hotels and local food, but imported goods, fuel and inter-island transport push costs up. Main cost drivers are transfers from Nadi or Nausori, organised tours and diving, and eating in hotel restaurants; market produce, local curry houses and bus travel keep daily costs down.",
    "researchTodos": [
      "Recheck visitor-permit versus visa-required status for the traveller's passport with Fiji Immigration before booking.",
      "In November–April, recheck Fiji Meteorological Service cyclone and flood warnings close to departure.",
      "Recheck domestic flight and intercity coach schedules, which change with demand and road conditions."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "sydney": {
    "summary": "Sydney is a harbour city built around Port Jackson, with the Opera House and Harbour Bridge at Circular Quay, surf beaches along the eastern coast, and distinct inner suburbs for food and nightlife. It works well as a first Australian city base, combining iconic sights with ferry trips to harbour suburbs and day trips to the Blue Mountains or Royal National Park.",
    "whyGo": "Go for the harbour itself — ferries, coastal walks from Bondi to Coogee, and harbour beaches — plus a strong dining scene shaped by many migrant communities, from Surry Hills and Newtown to Cabramatta and Strathfield further west. Museums, galleries and live performance cluster around the CBD, The Rocks and Darling Harbour, so much is walkable or a short train ride apart.",
    "bestSeason": "Spring (September–November) and autumn (March–May) usually bring milder temperatures and lower humidity than peak summer, while winter is cool but often sunny and good for walking. Summer (December–February) suits swimming but can bring heatwaves, storms and crowded beaches; check the Bureau of Meteorology forecast and surf conditions during any visit.",
    "entryVisa": "Entry is passport-dependent: eligible passport holders typically apply in advance for an Electronic Travel Authority (ETA, subclass 601) or eVisitor (subclass 651), while others need a Visitor visa (subclass 600) or another visa category before travel. The authoritative source is the Australian Government Department of Home Affairs, and approval should be confirmed before booking non-refundable travel.",
    "moneyPayment": "The currency is the Australian dollar (AUD), and contactless cards and mobile wallets are accepted almost everywhere, including on Opal-enabled public transport in Sydney. Cash is rarely needed in the city, though small markets and some eateries may prefer card minimums or cash; PayID and BPAY are local bank-transfer systems mainly relevant to residents.",
    "connectivity": "Telstra, Optus and Vodafone (TPG Telecom) are the main mobile networks, with eSIM and prepaid SIM options sold at the airport and in city stores; coverage is strong across metropolitan Sydney. Free Wi-Fi is common in hotels, cafes, libraries and some public spaces, but a local data plan is useful for transport apps and maps.",
    "gettingAround": "Trains, metro, buses, light rail and ferries are coordinated by Transport for NSW and paid with an Opal card or contactless payment; the Trip Planner and Opal Travel app cover routes and service alerts. Driving is on the left, CBD parking is expensive and congested, and the airport train to Central/Circular Quay is usually simpler than driving, while ferries double as sightseeing.",
    "stayAreas": "The CBD, Circular Quay and The Rocks put first-time visitors closest to the harbour sights and transport, at the highest prices. Surry Hills, Darlinghurst and Newtown suit food- and nightlife-focused stays, Glebe and Pyrmont are quieter inner options, and Bondi or Manly suit beach stays with a longer commute into the centre.",
    "safety": "Sydney is generally safe for visitors, with the main risks being sun exposure, surf conditions, and alcohol-related incidents late at night; swim between the red-and-yellow flags at patrolled beaches and follow lifesaver advice. In summer, check for bushfire smoke, extreme heat and storm warnings, and take care on coastal rock platforms where waves can be unpredictable.",
    "budgetNotes": "Relative tier: high by global city standards, especially for central hotels, harbour-view rooms and eating out in the CBD. Main cost drivers are accommodation location, airport transfers, paid attractions and day trips; self-catering from supermarkets such as Woolworths, Coles and Aldi, free coastal walks, and off-peak public transport help contain spending.",
    "researchTodos": [
      "Recheck ETA/eVisitor eligibility and processing guidance with the Department of Home Affairs before booking.",
      "Check Transport for NSW alerts for planned rail, metro or ferry engineering works during the travel dates.",
      "In summer, recheck Bureau of Meteorology heat, storm and bushfire-smoke warnings and beach conditions."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "taipei": {
    "summary": "Taiwan's capital, a compact, mountain-ringed city known for night markets, temples, hot springs on its edges and an efficient metro. It mixes dense modern districts with older lanes, riverside parks and easy access to surrounding hills.",
    "whyGo": "For night-market and street-food culture, the National Palace Museum's Chinese art collections, temples such as Longshan, and neighbourhoods from Ximending to the café streets of Zhongshan and Da'an. It is also the base for day trips to Jiufen, Beitou hot springs, Yangmingshan and the north coast.",
    "bestSeason": "Autumn to spring (roughly October to April) is most comfortable, though winter can be cool and drizzly. Summer is hot and humid with typhoon risk from roughly June to October, so forecasts matter for outdoor and coastal plans.",
    "entryVisa": "Passport-dependent: many nationalities are visa-exempt for short stays of varying lengths, some are eligible for eVisa or other facilitated schemes, and others need a visa in advance. The authority is the Bureau of Consular Affairs (BOCA), Ministry of Foreign Affairs, with arrival formalities handled by the National Immigration Agency.",
    "moneyPayment": "The New Taiwan dollar (TWD) is used; cash remains important at night markets and small shops, while cards and contactless payment are common in malls, chains and hotels. Locals use EasyCard for transit and small purchases, plus LINE Pay and other local wallets that generally require local accounts.",
    "connectivity": "Mobile coverage and speeds are excellent and visitor SIMs/eSIMs are inexpensive in relative terms; free iTaiwan Wi-Fi is available in many public places after registration. LINE is the dominant messaging app, Dcard and PTT are major local forums, and Google Maps works well for transit and listings.",
    "gettingAround": "Taipei Metro (MRT) plus buses cover most visitor needs, paid with EasyCard or contactless options where accepted; YouBike is useful for short hops and riverside paths. Taiwan High Speed Rail and Taiwan Railways serve other cities from Taipei Main Station, and Taoyuan Airport connects by MRT, bus and taxi.",
    "stayAreas": "Ximending and Taipei Main Station are convenient and lively for first visits; Zhongshan and Da'an offer cafés and a more local feel with good MRT access. Xinyi is modern and upscale near Taipei 101, while Beitou suits a hot-spring stay at the city's edge.",
    "safety": "Taipei is generally very safe, with low street crime; main risks are traffic and scooters at crossings, summer heat, typhoons and earthquakes. Cross-strait tensions are a background factor, so checking current government travel advisories before travel is sensible.",
    "budgetNotes": "Mid-cost tier: street food, metro travel and local eateries are good value, while international hotels in Xinyi and imported dining raise costs. Night markets keep food spend low if accommodation is chosen outside premium districts.",
    "researchTodos": [
      "Recheck BOCA visa-exempt list and arrival-card requirements for the traveller's passport.",
      "Recheck typhoon-season forecasts and current government travel advisory before travel."
    ],
    "source": "Official and local sources consulted generically: BOCA, National Immigration Agency, Taipei Metro, THSR, Taiwan Railways and Taiwan Tourism Administration materials.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "tashkent": {
    "summary": "Uzbekistan's capital, a broad, tree-lined city of Soviet-era avenues, ornate metro stations, bazaars and Islamic monuments, rebuilt extensively after the 1966 earthquake. It is the main transport hub for Samarkand, Bukhara and Khiva.",
    "whyGo": "For Chorsu Bazaar, the Khast Imam complex, metro-station architecture, museums and plov and other Uzbek food, plus the contrast of old-city lanes and Soviet modernism. High-speed Afrosiyob trains make it the natural start or end point for the classic Silk Road cities.",
    "bestSeason": "Spring (April to May) and autumn (September to October) are most comfortable. Summer is very hot and dry, and winter is cold with occasional snow, though the city functions year-round.",
    "entryVisa": "Passport-dependent: many nationalities are visa-free for short stays, many others can obtain an eVisa in advance through the official e-visa portal, and the remainder need a visa from an Uzbek mission. The authorities are the Ministry of Foreign Affairs of Uzbekistan and the official e-visa system (e-visa.gov.uz).",
    "moneyPayment": "The so'm (UZS) is used; cards are accepted in hotels, larger restaurants and shops in the capital, but cash is important for bazaars, taxis paid in cash and smaller places. Locals use Click, Payme and Uzum payment apps built around Uzbek bank cards, so short-stay visitors generally rely on cards plus cash.",
    "connectivity": "Mobile coverage in the city is good and visitor SIMs/eSIMs are available; Telegram is the dominant messaging and information channel for hotels, drivers and local businesses. Yandex Maps and 2GIS give strong local detail, and Yandex Go is the main ride-hailing app.",
    "gettingAround": "The metro is efficient and itself a sightseeing draw, paid with the ATTO transport card/app or contactless options where available; buses fill gaps. Yandex Go (with local alternatives such as MyTaxi and Uklon) is the practical taxi choice, and Uzbekistan Railways' official e-ticket site/app sells Afrosiyob and other intercity trains.",
    "stayAreas": "Around Amir Timur Square and the central avenues is convenient for sights and metro access; the old city near Chorsu suits bazaar and monument access but is less polished. Yunusobod and Mirzo Ulugbek districts offer quieter, more residential stays.",
    "safety": "Tashkent is generally safe for visitors, with low violent crime; watch traffic, summer heat, and standard taxi and money-changing scams, using app-based taxis and official exchange channels. Registration requirements are normally handled by hotels, but keeping accommodation receipts and passport copies is prudent.",
    "budgetNotes": "Low-cost tier: local food, metro travel and taxis are inexpensive in relative terms, with international hotels and private drivers the main cost drivers. Intercity high-speed trains should be booked early in peak season, which affects availability more than price.",
    "researchTodos": [
      "Recheck visa-free list and eVisa eligibility on the official e-visa portal for the traveller's passport.",
      "Recheck Afrosiyob train booking windows for peak-season travel."
    ],
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Uzbekistan, official e-visa portal, Uzbekistan Railways, Yandex Go/Maps, Click and Payme materials.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "tehran": {
    "summary": "FLAGGED ACCESS: Capital of Iran, a vast city climbing from southern bazaar districts to northern foothill neighbourhoods beneath the Alborz mountains. Sanctions, payment isolation, restricted consular support and many governments' advisories against travel materially affect any visit; this entry is factual framing, not a recommendation.",
    "whyGo": "Golestan Palace, the Grand Bazaar, major museums, Azadi Tower, and a deep Persian food and café culture from Tajrish to downtown, with mountain access at Darband and Tochal. Interest must be weighed against entry approval, detention and legal risks, insurance and payment constraints, and limited exit options.",
    "bestSeason": "Spring and autumn are mildest; summer is hot and dry, especially in the south of the city. Winter brings cold, snow in northern districts and periodic severe air pollution that can disrupt daily life.",
    "entryVisa": "Entry is passport-dependent and restrictive: many nationalities apply via the Iranian Ministry of Foreign Affairs eVisa system or consulates for a visa in advance, a small number are visa-free, and some nationalities face additional approval, authorised-guide or itinerary requirements. Verify current category, approval process and any dual-national treatment with official Iranian and home-government sources before any commitment.",
    "moneyPayment": "Currency is the Iranian rial (IRR), commonly quoted in tomans (1 toman = 10 rials), with high inflation and multiple exchange rates. Foreign bank cards generally do not work due to sanctions; visitors typically rely on cash exchanged locally or prepaid local tourist cards, and carrying and exchanging cash carries its own risks.",
    "connectivity": "Irancell, Hamrah-e Aval (MCI) and Rightel provide coverage, but many international platforms and messaging services are blocked and access often depends on circumvention tools whose legality and reliability vary. Local platforms include Snapp (rides), Divar (classifieds), Digikala (e-commerce) and Aparat (video); foreign app-store and payment access is constrained.",
    "gettingAround": "The Tehran Metro and BRT buses cover major corridors cheaply, with taxis and Snapp ride-hailing for other trips; traffic and air pollution are severe. Driving is chaotic by most standards and not a practical default for short-term visitors.",
    "stayAreas": "Vanak, Valiasr and Tajrish in the north offer cooler air, cafés and mountain access at higher relative cost. Central districts near Valiasr Square or Enghelab suit museums and transit, while the south around the bazaar is historic but congested and more polluted.",
    "safety": "Safety framing is dominated by legal and geopolitical risk: many governments advise against all travel, consular assistance may be absent, and detention risk is documented for some foreign and dual nationals; strict laws govern dress (including hijab requirements), alcohol, relationships, photography and speech. Earthquake risk, air pollution and road danger add to ordinary city crime concerns.",
    "budgetNotes": "Low-to-medium nominal tier in local-currency terms for food, transit and some accommodation, but real cost is driven by cash logistics, exchange-rate spreads, guide or approval requirements where applicable, insurance gaps and indirect routings. Local prices are not comparable without those frictions.",
    "researchTodos": [
      "Recheck visa category, approval and guide requirements with official Iranian sources.",
      "Recheck home-government advisory, detention-risk guidance, insurance and payment access before any commitment."
    ],
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "researching"
  },
  "tokyo": {
    "summary": "Japan's capital and largest city, a dense network of distinct neighbourhoods linked by one of the world's most extensive rail systems. It pairs major museums, shrines and food districts with very high service standards and signage that is increasingly multilingual.",
    "whyGo": "For food at every level from market stalls to destination restaurants, neighbourhood-scale exploring (old-town Asakusa, youth-culture Shibuya and Harajuku, business Marunouchi), and day trips by rail to places such as Kamakura, Nikko and Mt Takao. It also works as a transit hub for onward travel across Japan by shinkansen and domestic flights.",
    "bestSeason": "Spring (late March to May) and autumn (October to November) offer the mildest weather, with cherry blossom and autumn colour drawing peak crowds. Summer is hot and humid with a rainy season around June to mid-July, while winter is cold, dry and usually clear.",
    "entryVisa": "Passport-dependent: many nationalities are visa-exempt for short stays under Japan's visa exemption arrangements, while others need a visa in advance from a Japanese embassy or consulate. The authoritative source is the Ministry of Foreign Affairs of Japan (MOFA); Visit Japan Web can be used to pre-register immigration and customs details.",
    "moneyPayment": "The yen (JPY) is used; cards and contactless payment are widely accepted in the city, but cash is still useful for small eateries, shrines and some ticket machines. Locals commonly use IC cards such as Suica and Pasmo, QR payment such as PayPay, and convenience stores (konbini) for ATM withdrawals with foreign cards.",
    "connectivity": "Mobile coverage is excellent; visitor eSIMs and prepaid data SIMs are widely sold, and free Wi-Fi is common in stations, cafés and convenience stores. LINE is the dominant messaging app locally, while Google Maps works well for transit routing alongside local apps such as NAVITIME.",
    "gettingAround": "Trains and subways are the default: JR lines (including the Yamanote loop), Tokyo Metro, Toei Subway and private railways, paid by tapping an IC card or a mobile Suica/Pasmo. Taxis are plentiful but comparatively expensive and slow in traffic; Haneda Airport is much closer to the centre than Narita.",
    "stayAreas": "Shinjuku and Ikebukuro suit first visits for rail connections and value; Asakusa and Ueno are quieter and often cheaper with old-town character. Shibuya and Ebisu are lively and central, while Tokyo Station/Marunouchi and Ginza are convenient but pricier.",
    "safety": "Tokyo is generally very safe, with low street crime; the main risks are crowds, earthquakes, summer heat and losing track of last trains after midnight. Standard precautions apply in nightlife districts, and visitors should know basic earthquake guidance and keep emergency alerts enabled on their phone.",
    "budgetNotes": "High-cost tier by regional standards, driven mainly by accommodation, intercity rail and restaurant choice rather than local transport. Costs fall sharply with business hotels or hostels, convenience-store and set-lunch eating, and walking between adjacent neighbourhoods.",
    "researchTodos": [
      "Recheck current MOFA visa-exemption list and any pre-arrival registration requirements before travel."
    ],
    "source": "Official and local sources consulted generically: MOFA Japan, JR and Tokyo Metro, NAVITIME, Tabelog and Japan National Tourism Organization materials.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "ulaanbaatar": {
    "summary": "Mongolia's capital and largest city, set in a river valley between mountains, where Soviet-era blocks, Buddhist monasteries and ger districts spread around Sukhbaatar Square. Most visitors use it as the base for trips into the countryside.",
    "whyGo": "For the National Museum of Mongolia, Gandantegchinlen Monastery, markets and a first sense of contemporary Mongolian life, plus day trips to Gorkhi-Terelj National Park and the Chinggis Khaan statue complex. It is the departure point for multi-day tours to the Gobi, Khövsgöl and the steppe.",
    "bestSeason": "Late spring to early autumn (roughly May to September) is warmest, with the Naadam festival in July drawing peak demand. Winter is extremely cold with severe air pollution in the city, while spring can be windy and dusty.",
    "entryVisa": "Passport-dependent: many nationalities are visa-free for short stays (including under a temporary tourism exemption for some countries), many others are eligible for an eVisa in advance, and the remainder need a visa from a Mongolian mission. The authorities are the Immigration Agency of Mongolia and the Ministry of Foreign Affairs Consular Department.",
    "moneyPayment": "The tögrög (MNT) is used; cards work in hotels, malls and larger restaurants in the capital, but cash is essential for markets, taxis in some cases and anywhere outside the city. Locals pay by QPay and SocialPay QR codes and bank apps such as Khan Bank, which generally require a local account, so visitors rely on cards and cash.",
    "connectivity": "Mobile coverage in the capital is good with operators such as Mobicom and Unitel, but coverage thins quickly in rural areas and on long drives. Facebook is a major local social platform, Google Maps works for the city, and UBCab is the main local ride-hailing app.",
    "gettingAround": "Walking covers the centre; buses and trolleybuses run along Peace Avenue and other main routes, paid by U-Money card, but are crowded and signed mainly in Mongolian. UBCab and other ride-hailing apps are the practical choice for most trips, and the airport is a substantial drive south of the city on an expressway.",
    "stayAreas": "Around Sukhbaatar Square and Peace Avenue is most convenient for sights, restaurants and tour departures. Areas slightly west or south of the centre can be quieter, while ger-district stays are a different, more basic experience that needs careful research.",
    "safety": "The city is generally manageable for visitors, but petty theft, traffic, winter cold and severe winter air pollution are real concerns, and nightlife areas need standard caution. Countryside travel adds distance, weather and road risks, so reputable operators, insurance and contingency time matter.",
    "budgetNotes": "Low-to-mid-cost tier in the city, with accommodation and imported food the main drivers. Multi-day countryside tours with vehicle, driver, guide and ger-camp stays are usually the largest cost of a Mongolia trip.",
    "researchTodos": [
      "Recheck visa-free/eVisa eligibility and any temporary tourism exemption expiry with the Immigration Agency of Mongolia.",
      "Recheck winter air-quality and weather conditions for cold-season travel."
    ],
    "source": "Official and local sources consulted generically: Immigration Agency of Mongolia, Ministry of Foreign Affairs Consular Department, QPay, UBCab and Mongolia tourism materials.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  },
  "vancouver": {
    "summary": "Vancouver pairs a compact downtown and harbour with rainforest parks, beaches and mountain views, in a mild but wet coastal climate. Its neighbourhoods and food scene reflect long-standing Indigenous presence and large East, South and Southeast Asian communities.",
    "whyGo": "Go for Stanley Park and the seawall, Granville Island, museums, and day trips toward the North Shore mountains or Whistler corridor. It suits travellers who want city amenities with immediate access to ocean and forest.",
    "bestSeason": "Late spring to early autumn is driest and best for cycling, kayaking and mountain access, with peak demand in summer. Winter is milder than much of Canada but rainy and dark, while nearby mountains offer snow sports.",
    "entryVisa": "Entry is passport-dependent: some visitors are visa-free but need an eTA for air travel, others need a visitor visa in advance. Check Immigration, Refugees and Citizenship Canada (IRCC) for your passport and travel document before booking.",
    "moneyPayment": "The Canadian dollar is used; contactless cards and phone wallets are widely accepted and Interac is the domestic debit network. Cash is rarely essential in the city, though small amounts help for markets and tips, which are customary in hospitality.",
    "connectivity": "Coverage is strong in the city and along main corridors, with weaker signal on some mountain and coastal trails. eSIM or roaming is straightforward; download offline maps before hiking or ferry trips.",
    "gettingAround": "TransLink runs SkyTrain, buses and SeaBus, paid with Compass Card or contactless payment; Google Maps and Transit handle trip planning well. Walking and cycling are practical downtown, while ride-hailing and taxis help for North Shore or late-night trips.",
    "stayAreas": "Downtown, Yaletown and the West End suit first visits and seawall access; Kitsilano and Mount Pleasant offer a more residential feel with bus links. Stay near a SkyTrain station if arriving by air or planning regional day trips.",
    "safety": "Vancouver is generally manageable with normal urban awareness, but theft from cars, bike theft and open drug use in some downtown areas are real concerns. Secure valuables, avoid leaving items visible in vehicles, and take care on wet trails and near cold water.",
    "budgetNotes": "High-cost tier, driven by lodging in peak season, dining and paid attractions or mountain excursions. Transit, self-catering, free parks and beaches, and shoulder-season stays reduce spend considerably.",
    "researchTodos": [
      "Recheck eTA/visa rules, wildfire smoke or storm impacts, and ferry or mountain-road conditions close to travel."
    ],
    "source": "Provenance: official IRCC, TransLink/Compass and City of Vancouver sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true,
    "status": "prepped"
  }
}

export const PLACES: Place[] = [
  {
    "area": "Marunouchi",
    "id": "tokyo-tokyo-station",
    "kind": "other",
    "lat": 35.6812,
    "lng": 139.7671,
    "localName": "東京駅",
    "name": "Tokyo Station",
    "note": "Main rail hub for shinkansen and airport trains, with a restored historic facade and large food halls.",
    "destinationId": "tokyo",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: MOFA Japan, JR and Tokyo Metro, NAVITIME, Tabelog and Japan National Tourism Organization materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Asakusa",
    "id": "tokyo-senso-ji",
    "kind": "sight",
    "lat": 35.7148,
    "lng": 139.7967,
    "localName": "浅草寺",
    "name": "Senso-ji Temple",
    "note": "Tokyo's oldest temple, approached via the Kaminarimon gate and Nakamise shopping street.",
    "destinationId": "tokyo",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: MOFA Japan, JR and Tokyo Metro, NAVITIME, Tabelog and Japan National Tourism Organization materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Shibuya",
    "id": "tokyo-shibuya-crossing",
    "kind": "sight",
    "lat": 35.6595,
    "lng": 139.7005,
    "localName": "渋谷スクランブル交差点",
    "name": "Shibuya Crossing",
    "note": "Famous multi-directional pedestrian crossing outside Shibuya Station, busiest in the evening.",
    "destinationId": "tokyo",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: MOFA Japan, JR and Tokyo Metro, NAVITIME, Tabelog and Japan National Tourism Organization materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Toyosu",
    "id": "tokyo-toyosu-market",
    "kind": "food",
    "lat": 35.6455,
    "lng": 139.7857,
    "localName": "豊洲市場",
    "name": "Toyosu Market",
    "note": "Wholesale market successor to Tsukiji, with visitor viewing decks and sushi restaurants.",
    "destinationId": "tokyo",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: MOFA Japan, JR and Tokyo Metro, NAVITIME, Tabelog and Japan National Tourism Organization materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Shinjuku",
    "id": "tokyo-shinjuku",
    "kind": "stay-area",
    "lat": 35.6938,
    "lng": 139.7034,
    "localName": "新宿",
    "name": "Shinjuku",
    "note": "Major transport hub and nightlife district with a wide range of hotels.",
    "destinationId": "tokyo",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: MOFA Japan, JR and Tokyo Metro, NAVITIME, Tabelog and Japan National Tourism Organization materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Ota",
    "id": "tokyo-haneda-airport",
    "kind": "airport",
    "lat": 35.5494,
    "lng": 139.7798,
    "localName": "羽田空港",
    "name": "Haneda Airport",
    "note": "Closest airport to central Tokyo, linked by monorail and Keikyu line.",
    "destinationId": "tokyo",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: MOFA Japan, JR and Tokyo Metro, NAVITIME, Tabelog and Japan National Tourism Organization materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Jongno",
    "id": "seoul-gyeongbokgung",
    "kind": "sight",
    "lat": 37.5796,
    "lng": 126.977,
    "localName": "경복궁",
    "name": "Gyeongbokgung Palace",
    "note": "Largest Joseon palace, with guard-changing ceremonies and museums on site.",
    "destinationId": "seoul",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Korea Immigration Service/K-ETA, Korail, Naver Map, KakaoMap/Kakao T and VisitKorea materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Jongno",
    "id": "seoul-bukchon",
    "kind": "sight",
    "lat": 37.5826,
    "lng": 126.9831,
    "localName": "북촌한옥마을",
    "name": "Bukchon Hanok Village",
    "note": "Residential lanes of traditional hanok houses between the palaces; visit quietly.",
    "destinationId": "seoul",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Korea Immigration Service/K-ETA, Korail, Naver Map, KakaoMap/Kakao T and VisitKorea materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Jongno",
    "id": "seoul-gwangjang-market",
    "kind": "food",
    "lat": 37.5701,
    "lng": 126.9997,
    "localName": "광장시장",
    "name": "Gwangjang Market",
    "note": "Historic covered market known for bindaetteok, mayak gimbap and textile stalls.",
    "destinationId": "seoul",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Korea Immigration Service/K-ETA, Korail, Naver Map, KakaoMap/Kakao T and VisitKorea materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Jung-gu",
    "id": "seoul-myeongdong",
    "kind": "stay-area",
    "lat": 37.5636,
    "lng": 126.9826,
    "localName": "명동",
    "name": "Myeongdong",
    "note": "Central shopping and hotel district with street-food stalls in the evening.",
    "destinationId": "seoul",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Korea Immigration Service/K-ETA, Korail, Naver Map, KakaoMap/Kakao T and VisitKorea materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Mapo",
    "id": "seoul-hongdae",
    "kind": "stay-area",
    "lat": 37.5563,
    "lng": 126.9236,
    "localName": "홍대",
    "name": "Hongdae",
    "note": "University-area nightlife, indie shops and busking around Hongik University.",
    "destinationId": "seoul",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Korea Immigration Service/K-ETA, Korail, Naver Map, KakaoMap/Kakao T and VisitKorea materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Incheon",
    "id": "seoul-incheon-airport",
    "kind": "airport",
    "lat": 37.4602,
    "lng": 126.4407,
    "localName": "인천국제공항",
    "name": "Incheon International Airport",
    "note": "Main international gateway, linked to Seoul by AREX express and all-stop trains.",
    "destinationId": "seoul",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Korea Immigration Service/K-ETA, Korail, Naver Map, KakaoMap/Kakao T and VisitKorea materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Xinyi",
    "id": "taipei-taipei-101",
    "kind": "sight",
    "lat": 25.0339,
    "lng": 121.5645,
    "localName": "台北101",
    "name": "Taipei 101",
    "note": "Landmark skyscraper with observatory, mall and food courts.",
    "destinationId": "taipei",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: BOCA, National Immigration Agency, Taipei Metro, THSR, Taiwan Railways and Taiwan Tourism Administration materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Shilin",
    "id": "taipei-shilin-night-market",
    "kind": "food",
    "lat": 25.088,
    "lng": 121.524,
    "localName": "士林夜市",
    "name": "Shilin Night Market",
    "note": "One of Taipei's largest night markets, near Jiantan MRT station.",
    "destinationId": "taipei",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: BOCA, National Immigration Agency, Taipei Metro, THSR, Taiwan Railways and Taiwan Tourism Administration materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Wanhua",
    "id": "taipei-longshan-temple",
    "kind": "sight",
    "lat": 25.0372,
    "lng": 121.4999,
    "localName": "龍山寺",
    "name": "Longshan Temple",
    "note": "Historic temple in the old Bangka/Wanhua district, active with worshippers.",
    "destinationId": "taipei",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: BOCA, National Immigration Agency, Taipei Metro, THSR, Taiwan Railways and Taiwan Tourism Administration materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Shilin",
    "id": "taipei-national-palace-museum",
    "kind": "sight",
    "lat": 25.1024,
    "lng": 121.5485,
    "localName": "國立故宮博物院",
    "name": "National Palace Museum",
    "note": "Major collection of Chinese imperial art and artefacts.",
    "destinationId": "taipei",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: BOCA, National Immigration Agency, Taipei Metro, THSR, Taiwan Railways and Taiwan Tourism Administration materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Wanhua",
    "id": "taipei-ximending",
    "kind": "stay-area",
    "lat": 25.0421,
    "lng": 121.5072,
    "localName": "西門町",
    "name": "Ximending",
    "note": "Youth shopping and entertainment district with many mid-range hotels.",
    "destinationId": "taipei",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: BOCA, National Immigration Agency, Taipei Metro, THSR, Taiwan Railways and Taiwan Tourism Administration materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Taoyuan",
    "id": "taipei-taoyuan-airport",
    "kind": "airport",
    "lat": 25.0797,
    "lng": 121.2342,
    "localName": "桃園國際機場",
    "name": "Taoyuan International Airport",
    "note": "Main international gateway, linked by Airport MRT to Taipei Main Station.",
    "destinationId": "taipei",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: BOCA, National Immigration Agency, Taipei Metro, THSR, Taiwan Railways and Taiwan Tourism Administration materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Dongcheng",
    "id": "beijing-forbidden-city",
    "kind": "sight",
    "lat": 39.9163,
    "lng": 116.3972,
    "localName": "故宫",
    "name": "Forbidden City (Palace Museum)",
    "note": "Imperial palace complex; entry is capacity-controlled and normally booked in advance.",
    "destinationId": "beijing",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Dongcheng",
    "id": "beijing-tiananmen-square",
    "kind": "sight",
    "lat": 39.9055,
    "lng": 116.3976,
    "localName": "天安门广场",
    "name": "Tiananmen Square",
    "note": "Ceremonial central square; security checks and ID requirements apply.",
    "destinationId": "beijing",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Haidian",
    "id": "beijing-summer-palace",
    "kind": "sight",
    "lat": 39.9999,
    "lng": 116.2755,
    "localName": "颐和园",
    "name": "Summer Palace",
    "note": "Imperial garden with Kunming Lake, Longevity Hill and the Long Corridor.",
    "destinationId": "beijing",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Dongcheng",
    "id": "beijing-wangfujing",
    "kind": "food",
    "lat": 39.9149,
    "lng": 116.4107,
    "localName": "王府井",
    "name": "Wangfujing",
    "note": "Central shopping and snack street east of the Forbidden City.",
    "destinationId": "beijing",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Chaoyang",
    "id": "beijing-sanlitun",
    "kind": "stay-area",
    "lat": 39.9344,
    "lng": 116.455,
    "localName": "三里屯",
    "name": "Sanlitun",
    "note": "Dining, bar and shopping district popular with international visitors.",
    "destinationId": "beijing",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Shunyi",
    "id": "beijing-capital-airport",
    "kind": "airport",
    "lat": 40.0799,
    "lng": 116.6031,
    "localName": "北京首都国际机场",
    "name": "Beijing Capital International Airport",
    "note": "Major international gateway with airport express rail to Dongzhimen and Beixinqiao.",
    "destinationId": "beijing",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Huangpu",
    "id": "shanghai-the-bund",
    "kind": "sight",
    "lat": 31.24,
    "lng": 121.49,
    "localName": "外滩",
    "name": "The Bund",
    "note": "Historic waterfront promenade facing the Pudong skyline.",
    "destinationId": "shanghai",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Huangpu",
    "id": "shanghai-yu-garden",
    "kind": "sight",
    "lat": 31.2272,
    "lng": 121.4921,
    "localName": "豫园",
    "name": "Yu Garden",
    "note": "Classical Ming-dynasty garden in the old city, surrounded by bazaar lanes.",
    "destinationId": "shanghai",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Jing'an",
    "id": "shanghai-jingan-temple",
    "kind": "sight",
    "lat": 31.2231,
    "lng": 121.4455,
    "localName": "静安寺",
    "name": "Jing'an Temple",
    "note": "Buddhist temple amid Jing'an's malls and office towers.",
    "destinationId": "shanghai",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Huangpu",
    "id": "shanghai-peoples-square",
    "kind": "other",
    "lat": 31.2304,
    "lng": 121.4737,
    "localName": "人民广场",
    "name": "People's Square",
    "note": "Central square and metro interchange beside the Shanghai Museum and Grand Theatre.",
    "destinationId": "shanghai",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Xuhui",
    "id": "shanghai-french-concession",
    "kind": "stay-area",
    "lat": 31.21,
    "lng": 121.445,
    "localName": "武康路",
    "name": "Former French Concession (Wukang Road)",
    "note": "Tree-lined historic streets with cafés, boutiques and boutique hotels.",
    "destinationId": "shanghai",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Pudong",
    "id": "shanghai-pudong-airport",
    "kind": "airport",
    "lat": 31.1443,
    "lng": 121.8083,
    "localName": "上海浦东国际机场",
    "name": "Shanghai Pudong International Airport",
    "note": "Main long-haul gateway, linked by maglev, metro line 2 and taxis.",
    "destinationId": "shanghai",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: National Immigration Administration, Ministry of Foreign Affairs, Amap, Dianping, Alipay and China Railway 12306 materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Sükhbaatar District",
    "id": "ulaanbaatar-sukhbaatar-square",
    "kind": "sight",
    "lat": 47.9188,
    "lng": 106.9176,
    "localName": "Сүхбаатарын талбай",
    "name": "Sukhbaatar Square",
    "note": "Central square fronting the Government Palace and Chinggis Khaan statue.",
    "destinationId": "ulaanbaatar",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Immigration Agency of Mongolia, Ministry of Foreign Affairs Consular Department, QPay, UBCab and Mongolia tourism materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Bayangol District",
    "id": "ulaanbaatar-gandantegchinlen-monastery",
    "kind": "sight",
    "lat": 47.9239,
    "lng": 106.8946,
    "localName": "Гандантэгчинлэн хийд",
    "name": "Gandantegchinlen Monastery",
    "note": "Principal Buddhist monastery in the capital, centred on the Migjid Janraiseg temple.",
    "destinationId": "ulaanbaatar",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Immigration Agency of Mongolia, Ministry of Foreign Affairs Consular Department, QPay, UBCab and Mongolia tourism materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Sükhbaatar District",
    "id": "ulaanbaatar-national-museum",
    "kind": "sight",
    "lat": 47.9208,
    "lng": 106.9155,
    "localName": "Монголын үндэсний музей",
    "name": "National Museum of Mongolia",
    "note": "Museum covering Mongolian history from prehistory to the modern state.",
    "destinationId": "ulaanbaatar",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Immigration Agency of Mongolia, Ministry of Foreign Affairs Consular Department, QPay, UBCab and Mongolia tourism materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Bayanzürkh District",
    "id": "ulaanbaatar-narantuul-market",
    "kind": "food",
    "lat": 47.9086,
    "lng": 106.9669,
    "localName": "Нарантуул зах",
    "name": "Narantuul Market",
    "note": "Large open-air market for clothing, household goods and food stalls; cash-oriented.",
    "destinationId": "ulaanbaatar",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Immigration Agency of Mongolia, Ministry of Foreign Affairs Consular Department, QPay, UBCab and Mongolia tourism materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Khan Uul District",
    "id": "ulaanbaatar-zaisan-memorial",
    "kind": "sight",
    "lat": 47.8864,
    "lng": 106.9155,
    "localName": "Зайсан толгой",
    "name": "Zaisan Memorial",
    "note": "Hilltop memorial south of the centre with views over the city.",
    "destinationId": "ulaanbaatar",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Immigration Agency of Mongolia, Ministry of Foreign Affairs Consular Department, QPay, UBCab and Mongolia tourism materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Khushig Valley",
    "id": "ulaanbaatar-chinggis-khaan-airport",
    "kind": "airport",
    "lat": 47.8431,
    "lng": 106.7664,
    "localName": "Чингис хаан олон улсын нисэх буудал",
    "name": "Chinggis Khaan International Airport",
    "note": "International gateway south of the city, reached by expressway taxi or bus.",
    "destinationId": "ulaanbaatar",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Immigration Agency of Mongolia, Ministry of Foreign Affairs Consular Department, QPay, UBCab and Mongolia tourism materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Central District",
    "id": "pyongyang-kim-il-sung-square",
    "kind": "sight",
    "lat": 39.0397,
    "lng": 125.763,
    "localName": "김일성광장",
    "name": "Kim Il-sung Square",
    "note": "Main ceremonial square; seen only as part of an approved guided itinerary.",
    "destinationId": "pyongyang",
    "datum": "wgs84",
    "source": "Official and specialist sources consulted generically: DPRK official portal and state media (Naenara, KCNA, Rodong Sinmun), Air Koryo, specialist tour operators and government travel advisories.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Central District",
    "id": "pyongyang-mansudae-grand-monument",
    "kind": "sight",
    "lat": 39.0318,
    "lng": 125.7527,
    "localName": "만수대대기념비",
    "name": "Mansudae Grand Monument",
    "note": "Monumental statues of Kim Il-sung and Kim Jong-il; strict etiquette rules apply.",
    "destinationId": "pyongyang",
    "datum": "wgs84",
    "source": "Official and specialist sources consulted generically: DPRK official portal and state media (Naenara, KCNA, Rodong Sinmun), Air Koryo, specialist tour operators and government travel advisories.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Moranbong District",
    "id": "pyongyang-arch-of-triumph",
    "kind": "sight",
    "lat": 39.0446,
    "lng": 125.7533,
    "localName": "개선문",
    "name": "Arch of Triumph",
    "note": "Large triumphal arch at the foot of Moran Hill.",
    "destinationId": "pyongyang",
    "datum": "wgs84",
    "source": "Official and specialist sources consulted generically: DPRK official portal and state media (Naenara, KCNA, Rodong Sinmun), Air Koryo, specialist tour operators and government travel advisories.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Yanggak Island",
    "id": "pyongyang-yanggakdo-hotel",
    "kind": "stay-area",
    "lat": 39.0186,
    "lng": 125.7544,
    "localName": "양각도국제호텔",
    "name": "Yanggakdo International Hotel",
    "note": "Designated foreigner hotel on an island in the Taedong River; no independent stays.",
    "destinationId": "pyongyang",
    "datum": "wgs84",
    "source": "Official and specialist sources consulted generically: DPRK official portal and state media (Naenara, KCNA, Rodong Sinmun), Air Koryo, specialist tour operators and government travel advisories.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Sunan District",
    "id": "pyongyang-sunan-airport",
    "kind": "airport",
    "lat": 39.2241,
    "lng": 125.6701,
    "localName": "평양순안국제공항",
    "name": "Pyongyang Sunan International Airport",
    "note": "International airport; flights operate only on limited routes when permitted.",
    "destinationId": "pyongyang",
    "datum": "wgs84",
    "source": "Official and specialist sources consulted generically: DPRK official portal and state media (Naenara, KCNA, Rodong Sinmun), Air Koryo, specialist tour operators and government travel advisories.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Yunusobod/Mirzo Ulugbek",
    "id": "tashkent-amir-timur-square",
    "kind": "sight",
    "lat": 41.3111,
    "lng": 69.2797,
    "localName": "Amir Temur xiyoboni",
    "name": "Amir Timur Square",
    "note": "Central square with the equestrian statue of Amir Timur, ringed by grand buildings.",
    "destinationId": "tashkent",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Uzbekistan, official e-visa portal, Uzbekistan Railways, Yandex Go/Maps, Click and Payme materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Shaykhantahur (Old City)",
    "id": "tashkent-chorsu-bazaar",
    "kind": "food",
    "lat": 41.3266,
    "lng": 69.2348,
    "localName": "Chorsu bozori",
    "name": "Chorsu Bazaar",
    "note": "Domed central bazaar for spices, bread, produce and dried fruit; cash-oriented.",
    "destinationId": "tashkent",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Uzbekistan, official e-visa portal, Uzbekistan Railways, Yandex Go/Maps, Click and Payme materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Shaykhantahur (Old City)",
    "id": "tashkent-khast-imam",
    "kind": "sight",
    "lat": 41.337,
    "lng": 69.2405,
    "localName": "Hazrati Imom majmuasi",
    "name": "Khast Imam Complex",
    "note": "Religious complex including the Muyi Muborak madrasa housing a historic Qur'an manuscript.",
    "destinationId": "tashkent",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Uzbekistan, official e-visa portal, Uzbekistan Railways, Yandex Go/Maps, Click and Payme materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Yakkasaray",
    "id": "tashkent-kosmonavtlar-metro",
    "kind": "other",
    "lat": 41.3069,
    "lng": 69.268,
    "localName": "Kosmonavtlar bekati",
    "name": "Kosmonavtlar Metro Station",
    "note": "Space-themed metro station, one of several ornately decorated Tashkent stations.",
    "destinationId": "tashkent",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Uzbekistan, official e-visa portal, Uzbekistan Railways, Yandex Go/Maps, Click and Payme materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Yunusobod",
    "id": "tashkent-minor-mosque",
    "kind": "sight",
    "lat": 41.3358,
    "lng": 69.282,
    "localName": "Minor masjidi",
    "name": "Minor Mosque",
    "note": "White-marble mosque by the Anhor Canal, opened in 2014.",
    "destinationId": "tashkent",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Uzbekistan, official e-visa portal, Uzbekistan Railways, Yandex Go/Maps, Click and Payme materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Sergeli",
    "id": "tashkent-islam-karimov-airport",
    "kind": "airport",
    "lat": 41.2579,
    "lng": 69.2812,
    "localName": "Toshkent xalqaro aeroporti",
    "name": "Tashkent International Airport",
    "note": "Main international gateway, a short drive south of the centre.",
    "destinationId": "tashkent",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Uzbekistan, official e-visa portal, Uzbekistan Railways, Yandex Go/Maps, Click and Payme materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Panfilov Park, Medeu District",
    "id": "almaty-zenkov-cathedral",
    "kind": "sight",
    "lat": 43.2586,
    "lng": 76.9531,
    "localName": "Вознесенский собор",
    "name": "Zenkov Cathedral (Ascension Cathedral)",
    "note": "Colourful wooden Orthodox cathedral in Panfilov Park, built without nails by tradition.",
    "destinationId": "almaty",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Kazakhstan, KTZ railways, 2GIS, Kaspi.kz, Yandex Go and Onay materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Medeu District",
    "id": "almaty-green-bazaar",
    "kind": "food",
    "lat": 43.2646,
    "lng": 76.9556,
    "localName": "Зелёный базар",
    "name": "Green Bazaar",
    "note": "Central market for produce, nuts, dried fruit, meat and local specialities.",
    "destinationId": "almaty",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Kazakhstan, KTZ railways, 2GIS, Kaspi.kz, Yandex Go and Onay materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Medeu District",
    "id": "almaty-kok-tobe",
    "kind": "sight",
    "lat": 43.233,
    "lng": 76.976,
    "localName": "Көк Төбе",
    "name": "Kok Tobe",
    "note": "Hilltop viewpoint and leisure area reached by cable car from near the city centre.",
    "destinationId": "almaty",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Kazakhstan, KTZ railways, 2GIS, Kaspi.kz, Yandex Go and Onay materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Medeu District (foothills)",
    "id": "almaty-medeu",
    "kind": "sight",
    "lat": 43.1575,
    "lng": 77.059,
    "localName": "Медеу",
    "name": "Medeu",
    "note": "High-altitude ice rink and dam in the mountains, gateway to Shymbulak ski resort.",
    "destinationId": "almaty",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Kazakhstan, KTZ railways, 2GIS, Kaspi.kz, Yandex Go and Onay materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Almaly District",
    "id": "almaty-arbat",
    "kind": "stay-area",
    "lat": 43.262,
    "lng": 76.945,
    "localName": "Жібек Жолы",
    "name": "Arbat (Zhibek Zholy)",
    "note": "Pedestrian shopping street in the central grid, convenient for hotels and cafés.",
    "destinationId": "almaty",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Kazakhstan, KTZ railways, 2GIS, Kaspi.kz, Yandex Go and Onay materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Turksib District",
    "id": "almaty-international-airport",
    "kind": "airport",
    "lat": 43.3521,
    "lng": 77.0405,
    "localName": "Алматы халықаралық әуежайы",
    "name": "Almaty International Airport",
    "note": "Main international gateway northeast of the centre.",
    "destinationId": "almaty",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of Kazakhstan, KTZ railways, 2GIS, Kaspi.kz, Yandex Go and Onay materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "City centre",
    "id": "bishkek-ala-too-square",
    "kind": "sight",
    "lat": 42.8767,
    "lng": 74.6037,
    "localName": "Ала-Тоо аянты",
    "name": "Ala-Too Square",
    "note": "Main ceremonial square with the Manas statue and flagpole, beside the State History Museum.",
    "destinationId": "bishkek",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of the Kyrgyz Republic, official e-visa portal, 2GIS, Yandex Go, MBank and O!Dengi materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "City centre",
    "id": "bishkek-state-history-museum",
    "kind": "sight",
    "lat": 42.8763,
    "lng": 74.6038,
    "localName": "Мамлекеттик тарых музейи",
    "name": "State History Museum",
    "note": "National museum on Ala-Too Square covering Kyrgyz history and culture.",
    "destinationId": "bishkek",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of the Kyrgyz Republic, official e-visa portal, 2GIS, Yandex Go, MBank and O!Dengi materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "West centre",
    "id": "bishkek-osh-bazaar",
    "kind": "food",
    "lat": 42.875,
    "lng": 74.5747,
    "localName": "Ош базары",
    "name": "Osh Bazaar",
    "note": "Large food and goods bazaar known for bread, spices, nuts and dried fruit; cash-oriented.",
    "destinationId": "bishkek",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of the Kyrgyz Republic, official e-visa portal, 2GIS, Yandex Go, MBank and O!Dengi materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "City centre",
    "id": "bishkek-panfilov-park",
    "kind": "sight",
    "lat": 42.8785,
    "lng": 74.6045,
    "localName": "Панфилов паркы",
    "name": "Panfilov Park",
    "note": "Central park with Soviet-era rides and the Panfilov Heroes monument.",
    "destinationId": "bishkek",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of the Kyrgyz Republic, official e-visa portal, 2GIS, Yandex Go, MBank and O!Dengi materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "North Bishkek",
    "id": "bishkek-dordoi-bazaar",
    "kind": "other",
    "lat": 42.938,
    "lng": 74.618,
    "localName": "Дордой базары",
    "name": "Dordoi Bazaar",
    "note": "Vast wholesale market of shipping-container stalls on the city's northern edge.",
    "destinationId": "bishkek",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of the Kyrgyz Republic, official e-visa portal, 2GIS, Yandex Go, MBank and O!Dengi materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Chuy Region",
    "id": "bishkek-manas-airport",
    "kind": "airport",
    "lat": 43.0613,
    "lng": 74.4776,
    "localName": "Манас эл аралык аэропорту",
    "name": "Manas International Airport",
    "note": "Main international gateway northwest of Bishkek.",
    "destinationId": "bishkek",
    "datum": "wgs84",
    "source": "Official and local sources consulted generically: Ministry of Foreign Affairs of the Kyrgyz Republic, official e-visa portal, 2GIS, Yandex Go, MBank and O!Dengi materials.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "new-york-jfk-airport",
    "name": "John F. Kennedy International Airport",
    "localName": "JFK",
    "kind": "airport",
    "area": "Queens",
    "note": "Main long-haul gateway; AirTrain connects to subway and Long Island Rail Road.",
    "lat": 40.6413,
    "lng": -73.7781,
    "destinationId": "new-york",
    "datum": "wgs84",
    "source": "Provenance: official U.S. State Department/CBP and MTA/OMNY guidance, city tourism and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "new-york-central-park",
    "name": "Central Park",
    "localName": "Central Park",
    "kind": "sight",
    "area": "Manhattan",
    "note": "Large landscaped park for walks, cycling and skyline views.",
    "lat": 40.7829,
    "lng": -73.9654,
    "destinationId": "new-york",
    "datum": "wgs84",
    "source": "Provenance: official U.S. State Department/CBP and MTA/OMNY guidance, city tourism and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "new-york-met-museum",
    "name": "The Metropolitan Museum of Art",
    "localName": "The Met",
    "kind": "sight",
    "area": "Upper East Side",
    "note": "Encyclopaedic museum on Fifth Avenue; allow several hours.",
    "lat": 40.7794,
    "lng": -73.9632,
    "destinationId": "new-york",
    "datum": "wgs84",
    "source": "Provenance: official U.S. State Department/CBP and MTA/OMNY guidance, city tourism and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "new-york-brooklyn-bridge",
    "name": "Brooklyn Bridge",
    "localName": "Brooklyn Bridge",
    "kind": "sight",
    "area": "Manhattan-Brooklyn",
    "note": "Pedestrian crossing with harbour and skyline views.",
    "lat": 40.7061,
    "lng": -73.9969,
    "destinationId": "new-york",
    "datum": "wgs84",
    "source": "Provenance: official U.S. State Department/CBP and MTA/OMNY guidance, city tourism and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "new-york-times-square",
    "name": "Times Square",
    "localName": "Times Square",
    "kind": "sight",
    "area": "Midtown Manhattan",
    "note": "Theatre district hub; bright, crowded and commercial.",
    "lat": 40.758,
    "lng": -73.9855,
    "destinationId": "new-york",
    "datum": "wgs84",
    "source": "Provenance: official U.S. State Department/CBP and MTA/OMNY guidance, city tourism and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "new-york-flushing",
    "name": "Flushing food streets",
    "localName": "Flushing",
    "kind": "food",
    "area": "Queens",
    "note": "Dense cluster of East and Southeast Asian restaurants and food courts near the 7 train terminus.",
    "lat": 40.7675,
    "lng": -73.8331,
    "destinationId": "new-york",
    "datum": "wgs84",
    "source": "Provenance: official U.S. State Department/CBP and MTA/OMNY guidance, city tourism and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "vancouver-yvr-airport",
    "name": "Vancouver International Airport",
    "localName": "YVR",
    "kind": "airport",
    "area": "Richmond",
    "note": "Canada Line SkyTrain links the airport to downtown.",
    "lat": 49.1967,
    "lng": -123.1815,
    "destinationId": "vancouver",
    "datum": "wgs84",
    "source": "Provenance: official IRCC, TransLink/Compass and City of Vancouver sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "vancouver-stanley-park",
    "name": "Stanley Park",
    "localName": "Stanley Park",
    "kind": "sight",
    "area": "Downtown",
    "note": "Rainforest park and seawall loop beside the harbour.",
    "lat": 49.3043,
    "lng": -123.1443,
    "destinationId": "vancouver",
    "datum": "wgs84",
    "source": "Provenance: official IRCC, TransLink/Compass and City of Vancouver sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "vancouver-granville-island",
    "name": "Granville Island",
    "localName": "Granville Island",
    "kind": "food",
    "area": "False Creek",
    "note": "Public market, food stalls and artisan shops.",
    "lat": 49.2712,
    "lng": -123.134,
    "destinationId": "vancouver",
    "datum": "wgs84",
    "source": "Provenance: official IRCC, TransLink/Compass and City of Vancouver sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "vancouver-gastown",
    "name": "Gastown",
    "localName": "Gastown",
    "kind": "sight",
    "area": "Downtown East",
    "note": "Historic streets, galleries and restaurants near Waterfront Station.",
    "lat": 49.2827,
    "lng": -123.1067,
    "destinationId": "vancouver",
    "datum": "wgs84",
    "source": "Provenance: official IRCC, TransLink/Compass and City of Vancouver sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "vancouver-museum-of-anthropology",
    "name": "Museum of Anthropology at UBC",
    "localName": "MOA",
    "kind": "sight",
    "area": "University of British Columbia",
    "note": "Indigenous and world cultures museum in a striking coastal setting.",
    "lat": 49.2696,
    "lng": -123.2596,
    "destinationId": "vancouver",
    "datum": "wgs84",
    "source": "Provenance: official IRCC, TransLink/Compass and City of Vancouver sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "mexico-city-mex-airport",
    "name": "Mexico City International Airport",
    "localName": "Aeropuerto Internacional Benito Juarez (MEX)",
    "kind": "airport",
    "area": "Venustiano Carranza",
    "note": "Main gateway; note the separate Felipe Angeles airport (NLU) serves some flights.",
    "lat": 19.4363,
    "lng": -99.0721,
    "destinationId": "mexico-city",
    "datum": "wgs84",
    "source": "Provenance: official INM/SRE, Mexico City mobility and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "mexico-city-zocalo",
    "name": "Zocalo and Templo Mayor",
    "localName": "Zocalo / Templo Mayor",
    "kind": "sight",
    "area": "Centro Historico",
    "note": "Main square, cathedral and Aztec temple excavations side by side.",
    "lat": 19.4326,
    "lng": -99.1332,
    "destinationId": "mexico-city",
    "datum": "wgs84",
    "source": "Provenance: official INM/SRE, Mexico City mobility and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "mexico-city-museo-antropologia",
    "name": "National Museum of Anthropology",
    "localName": "Museo Nacional de Antropologia",
    "kind": "sight",
    "area": "Chapultepec",
    "note": "Landmark museum of Mexico's Indigenous cultures.",
    "lat": 19.426,
    "lng": -99.1863,
    "destinationId": "mexico-city",
    "datum": "wgs84",
    "source": "Provenance: official INM/SRE, Mexico City mobility and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "mexico-city-roma-norte",
    "name": "Roma Norte",
    "localName": "Roma Norte",
    "kind": "stay-area",
    "area": "Cuauhtemoc",
    "note": "Cafe, restaurant and gallery neighbourhood, walkable to Condesa.",
    "lat": 19.4145,
    "lng": -99.162,
    "destinationId": "mexico-city",
    "datum": "wgs84",
    "source": "Provenance: official INM/SRE, Mexico City mobility and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "mexico-city-coyoacan",
    "name": "Coyoacan and Frida Kahlo Museum",
    "localName": "Coyoacan / Museo Frida Kahlo",
    "kind": "sight",
    "area": "Coyoacan",
    "note": "Colonial streets, markets and the Blue House museum; book museum entry ahead.",
    "lat": 19.355,
    "lng": -99.1624,
    "destinationId": "mexico-city",
    "datum": "wgs84",
    "source": "Provenance: official INM/SRE, Mexico City mobility and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "mexico-city-xochimilco",
    "name": "Xochimilco canals",
    "localName": "Xochimilco",
    "kind": "sight",
    "area": "Xochimilco",
    "note": "Trajinera boat rides on historic canals; agree the fare and duration before boarding.",
    "lat": 19.2646,
    "lng": -99.1028,
    "destinationId": "mexico-city",
    "datum": "wgs84",
    "source": "Provenance: official INM/SRE, Mexico City mobility and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "havana-hav-airport",
    "name": "Jose Marti International Airport",
    "localName": "Aeropuerto Internacional Jose Marti (HAV)",
    "kind": "airport",
    "area": "Boyeros",
    "note": "Havana's main international airport; transfers are usually by taxi or pre-arranged car.",
    "lat": 22.9892,
    "lng": -82.4091,
    "destinationId": "havana",
    "datum": "wgs84",
    "source": "Provenance: official MINREX/consular and ETECSA information and generic government travel-advice framing; flagged, not a recommendation.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "havana-plaza-catedral",
    "name": "Plaza de la Catedral",
    "localName": "Plaza de la Catedral",
    "kind": "sight",
    "area": "Habana Vieja",
    "note": "Colonial square and cathedral in the old town.",
    "lat": 23.1415,
    "lng": -82.352,
    "destinationId": "havana",
    "datum": "wgs84",
    "source": "Provenance: official MINREX/consular and ETECSA information and generic government travel-advice framing; flagged, not a recommendation.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "havana-malecon",
    "name": "Malecon",
    "localName": "Malecon",
    "kind": "sight",
    "area": "Centro Habana-Vedado",
    "note": "Seawall promenade; take care with waves and unlit stretches at night.",
    "lat": 23.1456,
    "lng": -82.364,
    "destinationId": "havana",
    "datum": "wgs84",
    "source": "Provenance: official MINREX/consular and ETECSA information and generic government travel-advice framing; flagged, not a recommendation.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "havana-vedado",
    "name": "Vedado",
    "localName": "El Vedado",
    "kind": "stay-area",
    "area": "Plaza de la Revolucion",
    "note": "Residential district with hotels, cinemas and nightlife streets.",
    "lat": 23.139,
    "lng": -82.386,
    "destinationId": "havana",
    "datum": "wgs84",
    "source": "Provenance: official MINREX/consular and ETECSA information and generic government travel-advice framing; flagged, not a recommendation.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "havana-plaza-revolucion",
    "name": "Plaza de la Revolucion",
    "localName": "Plaza de la Revolucion",
    "kind": "sight",
    "area": "Plaza de la Revolucion",
    "note": "Monumental civic square; photography and access rules may apply nearby.",
    "lat": 23.1225,
    "lng": -82.3867,
    "destinationId": "havana",
    "datum": "wgs84",
    "source": "Provenance: official MINREX/consular and ETECSA information and generic government travel-advice framing; flagged, not a recommendation.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "san-jose-sjo-airport",
    "name": "Juan Santamaria International Airport",
    "localName": "Aeropuerto Internacional Juan Santamaria (SJO)",
    "kind": "airport",
    "area": "Alajuela",
    "note": "Main international gateway, outside San Jose proper; allow for traffic.",
    "lat": 9.9939,
    "lng": -84.2041,
    "destinationId": "san-jose",
    "datum": "wgs84",
    "source": "Provenance: official DGME, Banco Central de Costa Rica, INCOFER and Visit Costa Rica sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "san-jose-teatro-nacional",
    "name": "National Theatre",
    "localName": "Teatro Nacional",
    "kind": "sight",
    "area": "Downtown",
    "note": "Ornate historic theatre beside Plaza de la Cultura.",
    "lat": 9.9335,
    "lng": -84.0773,
    "destinationId": "san-jose",
    "datum": "wgs84",
    "source": "Provenance: official DGME, Banco Central de Costa Rica, INCOFER and Visit Costa Rica sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "san-jose-mercado-central",
    "name": "Central Market",
    "localName": "Mercado Central",
    "kind": "food",
    "area": "Downtown",
    "note": "Dense market for sodas, coffee, produce and souvenirs.",
    "lat": 9.9395,
    "lng": -84.078,
    "destinationId": "san-jose",
    "datum": "wgs84",
    "source": "Provenance: official DGME, Banco Central de Costa Rica, INCOFER and Visit Costa Rica sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "san-jose-barrio-escalante",
    "name": "Barrio Escalante",
    "localName": "Barrio Escalante",
    "kind": "food",
    "area": "Escalante",
    "note": "Restaurant and cafe streets popular in the evening.",
    "lat": 9.934,
    "lng": -84.064,
    "destinationId": "san-jose",
    "datum": "wgs84",
    "source": "Provenance: official DGME, Banco Central de Costa Rica, INCOFER and Visit Costa Rica sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "san-jose-museo-oro",
    "name": "Pre-Columbian Gold Museum",
    "localName": "Museo del Oro Precolombino",
    "kind": "sight",
    "area": "Downtown",
    "note": "Gold and archaeological collections under Plaza de la Cultura.",
    "lat": 9.933,
    "lng": -84.0765,
    "destinationId": "san-jose",
    "datum": "wgs84",
    "source": "Provenance: official DGME, Banco Central de Costa Rica, INCOFER and Visit Costa Rica sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "panama-city-pty-airport",
    "name": "Tocumen International Airport",
    "localName": "Aeropuerto Internacional de Tocumen (PTY)",
    "kind": "airport",
    "area": "Tocumen",
    "note": "Main hub airport east of the city, linked by metro and highway.",
    "lat": 9.0714,
    "lng": -79.3835,
    "destinationId": "panama-city",
    "datum": "wgs84",
    "source": "Provenance: official Migracion, ATP/Visit Panama, Metro de Panama and MiBus sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "panama-city-casco-viejo",
    "name": "Casco Viejo",
    "localName": "Casco Antiguo",
    "kind": "sight",
    "area": "San Felipe",
    "note": "Colonial old town of plazas, churches, rooftops and restaurants.",
    "lat": 8.9524,
    "lng": -79.535,
    "destinationId": "panama-city",
    "datum": "wgs84",
    "source": "Provenance: official Migracion, ATP/Visit Panama, Metro de Panama and MiBus sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "panama-city-miraflores",
    "name": "Miraflores Locks Visitor Center",
    "localName": "Centro de Visitantes de Miraflores",
    "kind": "sight",
    "area": "Panama Canal",
    "note": "Watch ships transit the canal locks from viewing decks.",
    "lat": 9.0155,
    "lng": -79.59,
    "destinationId": "panama-city",
    "datum": "wgs84",
    "source": "Provenance: official Migracion, ATP/Visit Panama, Metro de Panama and MiBus sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "panama-city-amador-causeway",
    "name": "Amador Causeway",
    "localName": "Calzada de Amador",
    "kind": "sight",
    "area": "Amador",
    "note": "Waterfront road linking islands, with skyline and canal views.",
    "lat": 8.919,
    "lng": -79.546,
    "destinationId": "panama-city",
    "datum": "wgs84",
    "source": "Provenance: official Migracion, ATP/Visit Panama, Metro de Panama and MiBus sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "panama-city-obarrio",
    "name": "Obarrio",
    "localName": "Obarrio",
    "kind": "stay-area",
    "area": "Bella Vista",
    "note": "Central hotel and restaurant district with metro access.",
    "lat": 8.991,
    "lng": -79.515,
    "destinationId": "panama-city",
    "datum": "wgs84",
    "source": "Provenance: official Migracion, ATP/Visit Panama, Metro de Panama and MiBus sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "bogota-bog-airport",
    "name": "El Dorado International Airport",
    "localName": "Aeropuerto Internacional El Dorado (BOG)",
    "kind": "airport",
    "area": "Fontibon",
    "note": "Main gateway west of the centre; allow ample time for traffic.",
    "lat": 4.7016,
    "lng": -74.1469,
    "destinationId": "bogota",
    "datum": "wgs84",
    "source": "Provenance: official Migracion Colombia, TransMilenio and Bogota city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "bogota-museo-oro-bogota",
    "name": "Gold Museum",
    "localName": "Museo del Oro",
    "kind": "sight",
    "area": "La Candelaria",
    "note": "Pre-Hispanic goldwork collection, a Bogota essential.",
    "lat": 4.601,
    "lng": -74.072,
    "destinationId": "bogota",
    "datum": "wgs84",
    "source": "Provenance: official Migracion Colombia, TransMilenio and Bogota city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "bogota-monserrate",
    "name": "Monserrate",
    "localName": "Cerro de Monserrate",
    "kind": "sight",
    "area": "Santa Fe",
    "note": "Hilltop sanctuary reached by funicular or cable car, with city views.",
    "lat": 4.6058,
    "lng": -74.0556,
    "destinationId": "bogota",
    "datum": "wgs84",
    "source": "Provenance: official Migracion Colombia, TransMilenio and Bogota city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "bogota-zona-t",
    "name": "Zona T and Chapinero",
    "localName": "Zona T / Chapinero",
    "kind": "food",
    "area": "Chapinero",
    "note": "Restaurant, cafe and nightlife district.",
    "lat": 4.666,
    "lng": -74.055,
    "destinationId": "bogota",
    "datum": "wgs84",
    "source": "Provenance: official Migracion Colombia, TransMilenio and Bogota city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "bogota-usaquen",
    "name": "Usaquen",
    "localName": "Usaquen",
    "kind": "stay-area",
    "area": "Usaquen",
    "note": "Former village centre with markets and restaurants.",
    "lat": 4.703,
    "lng": -74.03,
    "destinationId": "bogota",
    "datum": "wgs84",
    "source": "Provenance: official Migracion Colombia, TransMilenio and Bogota city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "lima-lim-airport",
    "name": "Jorge Chavez International Airport",
    "localName": "Aeropuerto Internacional Jorge Chavez (LIM)",
    "kind": "airport",
    "area": "Callao",
    "note": "Main gateway; transfers to Miraflores cross heavy traffic.",
    "lat": -12.0219,
    "lng": -77.1143,
    "destinationId": "lima",
    "datum": "wgs84",
    "source": "Provenance: official Migraciones, Lima municipal and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "lima-plaza-mayor-lima",
    "name": "Plaza Mayor",
    "localName": "Plaza Mayor de Lima",
    "kind": "sight",
    "area": "Historic Centre",
    "note": "Cathedral, government palace and colonial arcades.",
    "lat": -12.0464,
    "lng": -77.0428,
    "destinationId": "lima",
    "datum": "wgs84",
    "source": "Provenance: official Migraciones, Lima municipal and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "lima-miraflores-malecon",
    "name": "Miraflores Malecon",
    "localName": "Malecon de Miraflores",
    "kind": "sight",
    "area": "Miraflores",
    "note": "Cliff-top parks and Pacific views above the Costa Verde.",
    "lat": -12.123,
    "lng": -77.037,
    "destinationId": "lima",
    "datum": "wgs84",
    "source": "Provenance: official Migraciones, Lima municipal and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "lima-barranco",
    "name": "Barranco",
    "localName": "Barranco",
    "kind": "stay-area",
    "area": "Barranco",
    "note": "Arts district of galleries, bars and the Puente de los Suspiros.",
    "lat": -12.149,
    "lng": -77.021,
    "destinationId": "lima",
    "datum": "wgs84",
    "source": "Provenance: official Migraciones, Lima municipal and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "lima-museo-larco",
    "name": "Larco Museum",
    "localName": "Museo Larco",
    "kind": "sight",
    "area": "Pueblo Libre",
    "note": "Pre-Columbian art in a colonial mansion with gardens.",
    "lat": -12.0722,
    "lng": -77.0709,
    "destinationId": "lima",
    "datum": "wgs84",
    "source": "Provenance: official Migraciones, Lima municipal and museum sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "buenos-aires-eze-airport",
    "name": "Ezeiza International Airport",
    "localName": "Aeropuerto Internacional Ministro Pistarini (EZE)",
    "kind": "airport",
    "area": "Ezeiza",
    "note": "Main long-haul gateway well outside the centre.",
    "lat": -34.8222,
    "lng": -58.5358,
    "destinationId": "buenos-aires",
    "datum": "wgs84",
    "source": "Provenance: official Migraciones, SUBE/Argentina.gob.ar and Buenos Aires city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "buenos-aires-aep-airport",
    "name": "Aeroparque Jorge Newbery",
    "localName": "Aeroparque (AEP)",
    "kind": "airport",
    "area": "Palermo",
    "note": "Close-in airport for domestic and some regional flights.",
    "lat": -34.5592,
    "lng": -58.4156,
    "destinationId": "buenos-aires",
    "datum": "wgs84",
    "source": "Provenance: official Migraciones, SUBE/Argentina.gob.ar and Buenos Aires city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "buenos-aires-plaza-de-mayo",
    "name": "Plaza de Mayo",
    "localName": "Plaza de Mayo",
    "kind": "sight",
    "area": "Microcentro",
    "note": "Historic civic square with the Casa Rosada and cathedral.",
    "lat": -34.6083,
    "lng": -58.3712,
    "destinationId": "buenos-aires",
    "datum": "wgs84",
    "source": "Provenance: official Migraciones, SUBE/Argentina.gob.ar and Buenos Aires city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "buenos-aires-recoleta-cemetery",
    "name": "Recoleta Cemetery",
    "localName": "Cementerio de la Recoleta",
    "kind": "sight",
    "area": "Recoleta",
    "note": "Elaborate mausoleums, including Eva Peron's tomb.",
    "lat": -34.5875,
    "lng": -58.3934,
    "destinationId": "buenos-aires",
    "datum": "wgs84",
    "source": "Provenance: official Migraciones, SUBE/Argentina.gob.ar and Buenos Aires city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "buenos-aires-san-telmo-market",
    "name": "San Telmo Market",
    "localName": "Mercado de San Telmo",
    "kind": "food",
    "area": "San Telmo",
    "note": "Food stalls, antiques and neighbourhood life.",
    "lat": -34.621,
    "lng": -58.373,
    "destinationId": "buenos-aires",
    "datum": "wgs84",
    "source": "Provenance: official Migraciones, SUBE/Argentina.gob.ar and Buenos Aires city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "buenos-aires-palermo-soho",
    "name": "Palermo Soho",
    "localName": "Palermo Soho",
    "kind": "stay-area",
    "area": "Palermo",
    "note": "Boutiques, bars and restaurants around Plaza Serrano.",
    "lat": -34.589,
    "lng": -58.431,
    "destinationId": "buenos-aires",
    "datum": "wgs84",
    "source": "Provenance: official Migraciones, SUBE/Argentina.gob.ar and Buenos Aires city sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "santiago-scl-airport",
    "name": "Arturo Merino Benitez International Airport",
    "localName": "Aeropuerto Internacional Arturo Merino Benitez (SCL)",
    "kind": "airport",
    "area": "Pudahuel",
    "note": "Main gateway west of the city, linked by bus and transfers.",
    "lat": -33.393,
    "lng": -70.7858,
    "destinationId": "santiago",
    "datum": "wgs84",
    "source": "Provenance: official SERMIG/PDI, Metro de Santiago and Red Movilidad sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "santiago-plaza-de-armas",
    "name": "Plaza de Armas",
    "localName": "Plaza de Armas",
    "kind": "sight",
    "area": "Historic Centre",
    "note": "Cathedral, central post office and colonial core.",
    "lat": -33.4378,
    "lng": -70.6504,
    "destinationId": "santiago",
    "datum": "wgs84",
    "source": "Provenance: official SERMIG/PDI, Metro de Santiago and Red Movilidad sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "santiago-cerro-san-cristobal",
    "name": "Cerro San Cristobal",
    "localName": "Cerro San Cristobal",
    "kind": "sight",
    "area": "Parque Metropolitano",
    "note": "Hill park with funicular, cable car and Andes views.",
    "lat": -33.4253,
    "lng": -70.6328,
    "destinationId": "santiago",
    "datum": "wgs84",
    "source": "Provenance: official SERMIG/PDI, Metro de Santiago and Red Movilidad sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "santiago-lastarria",
    "name": "Lastarria",
    "localName": "Barrio Lastarria",
    "kind": "stay-area",
    "area": "Santiago Centro",
    "note": "Museums, cafes and restaurants in a walkable pocket.",
    "lat": -33.438,
    "lng": -70.64,
    "destinationId": "santiago",
    "datum": "wgs84",
    "source": "Provenance: official SERMIG/PDI, Metro de Santiago and Red Movilidad sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "santiago-la-vega",
    "name": "La Vega Central Market",
    "localName": "Mercado La Vega",
    "kind": "food",
    "area": "Recoleta",
    "note": "Vast produce and food market; go early and guard valuables.",
    "lat": -33.433,
    "lng": -70.652,
    "destinationId": "santiago",
    "datum": "wgs84",
    "source": "Provenance: official SERMIG/PDI, Metro de Santiago and Red Movilidad sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rio-de-janeiro-gig-airport",
    "name": "Rio Galeao International Airport",
    "localName": "Aeroporto Internacional do Galeao (GIG)",
    "kind": "airport",
    "area": "Ilha do Governador",
    "note": "Main international gateway north of the centre.",
    "lat": -22.8099,
    "lng": -43.2505,
    "destinationId": "rio-de-janeiro",
    "datum": "wgs84",
    "source": "Provenance: official MRE/Policia Federal, Rio municipal and MetroRio/RioCard sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rio-de-janeiro-sdu-airport",
    "name": "Santos Dumont Airport",
    "localName": "Aeroporto Santos Dumont (SDU)",
    "kind": "airport",
    "area": "Centro",
    "note": "Close-in domestic airport beside Guanabara Bay.",
    "lat": -22.9105,
    "lng": -43.1631,
    "destinationId": "rio-de-janeiro",
    "datum": "wgs84",
    "source": "Provenance: official MRE/Policia Federal, Rio municipal and MetroRio/RioCard sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rio-de-janeiro-copacabana",
    "name": "Copacabana Beach",
    "localName": "Praia de Copacabana",
    "kind": "sight",
    "area": "Copacabana",
    "note": "Famous crescent beach and promenade.",
    "lat": -22.9711,
    "lng": -43.1822,
    "destinationId": "rio-de-janeiro",
    "datum": "wgs84",
    "source": "Provenance: official MRE/Policia Federal, Rio municipal and MetroRio/RioCard sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rio-de-janeiro-sugarloaf",
    "name": "Sugarloaf Mountain",
    "localName": "Pao de Acucar",
    "kind": "sight",
    "area": "Urca",
    "note": "Cable cars to granite peaks above the bay entrance.",
    "lat": -22.9492,
    "lng": -43.1545,
    "destinationId": "rio-de-janeiro",
    "datum": "wgs84",
    "source": "Provenance: official MRE/Policia Federal, Rio municipal and MetroRio/RioCard sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rio-de-janeiro-christ-redeemer",
    "name": "Christ the Redeemer",
    "localName": "Cristo Redentor",
    "kind": "sight",
    "area": "Corcovado",
    "note": "Statue and viewpoint above Tijuca Forest; book transport ahead in peak periods.",
    "lat": -22.9519,
    "lng": -43.2105,
    "destinationId": "rio-de-janeiro",
    "datum": "wgs84",
    "source": "Provenance: official MRE/Policia Federal, Rio municipal and MetroRio/RioCard sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rio-de-janeiro-santa-teresa",
    "name": "Santa Teresa",
    "localName": "Santa Teresa",
    "kind": "stay-area",
    "area": "Santa Teresa",
    "note": "Hill neighbourhood of studios, bars and colonial houses.",
    "lat": -22.925,
    "lng": -43.187,
    "destinationId": "rio-de-janeiro",
    "datum": "wgs84",
    "source": "Provenance: official MRE/Policia Federal, Rio municipal and MetroRio/RioCard sources, generic.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "london-heathrow-airport",
    "name": "London Heathrow Airport",
    "localName": "London Heathrow Airport",
    "kind": "airport",
    "area": "Hillingdon",
    "note": "Main long-haul gateway; Elizabeth line, Piccadilly line and Heathrow Express connect to central London.",
    "lat": 51.47,
    "lng": -0.4543,
    "destinationId": "london",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "london-british-museum",
    "name": "British Museum",
    "localName": "British Museum",
    "kind": "sight",
    "area": "Bloomsbury",
    "note": "Free-entry national museum; timed entry may apply at busy periods.",
    "lat": 51.5194,
    "lng": -0.127,
    "destinationId": "london",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "london-borough-market",
    "name": "Borough Market",
    "localName": "Borough Market",
    "kind": "food",
    "area": "London Bridge",
    "note": "Historic food market with produce stalls and street-food traders.",
    "lat": 51.5055,
    "lng": -0.091,
    "destinationId": "london",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "london-soho",
    "name": "Soho",
    "localName": "Soho",
    "kind": "stay-area",
    "area": "West End",
    "note": "Central dining, nightlife and theatre base; lively late into the evening.",
    "lat": 51.5136,
    "lng": -0.1365,
    "destinationId": "london",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "london-westminster",
    "name": "Westminster",
    "localName": "Westminster",
    "kind": "sight",
    "area": "Westminster",
    "note": "Parliament, Westminster Abbey and Thames-side landmarks.",
    "lat": 51.4995,
    "lng": -0.1248,
    "destinationId": "london",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "london-kings-cross",
    "name": "King's Cross Station",
    "localName": "King's Cross Station",
    "kind": "other",
    "area": "King's Cross",
    "note": "Major rail interchange for northern England and Scotland plus Underground lines.",
    "lat": 51.5308,
    "lng": -0.1238,
    "destinationId": "london",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "paris-charles-de-gaulle-airport",
    "name": "Paris Charles de Gaulle Airport",
    "localName": "Aéroport Paris-Charles de Gaulle",
    "kind": "airport",
    "area": "Roissy-en-France",
    "note": "Main international gateway; RER B, buses and taxis link to the city.",
    "lat": 49.0097,
    "lng": 2.5479,
    "destinationId": "paris",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "paris-louvre",
    "name": "Louvre Museum",
    "localName": "Musée du Louvre",
    "kind": "sight",
    "area": "1st arrondissement",
    "note": "Vast art museum in a former palace; advance timed tickets are the norm.",
    "lat": 48.8606,
    "lng": 2.3376,
    "destinationId": "paris",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "paris-le-marais",
    "name": "Le Marais",
    "localName": "Le Marais",
    "kind": "stay-area",
    "area": "3rd/4th arrondissements",
    "note": "Historic streets, galleries, cafés and boutiques in central Paris.",
    "lat": 48.8625,
    "lng": 2.365,
    "destinationId": "paris",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "paris-marche-bastille",
    "name": "Marché Bastille",
    "localName": "Marché Bastille",
    "kind": "food",
    "area": "Bastille",
    "note": "Large open-air food market on set days of the week.",
    "lat": 48.853,
    "lng": 2.369,
    "destinationId": "paris",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "paris-eiffel-tower",
    "name": "Eiffel Tower",
    "localName": "Tour Eiffel",
    "kind": "sight",
    "area": "7th arrondissement",
    "note": "Iron lattice tower; summit access is capacity-limited and booked ahead.",
    "lat": 48.8584,
    "lng": 2.2945,
    "destinationId": "paris",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "paris-gare-du-nord",
    "name": "Gare du Nord",
    "localName": "Gare du Nord",
    "kind": "other",
    "area": "10th arrondissement",
    "note": "Rail hub for northern France, Belgium, Netherlands and Eurostar services.",
    "lat": 48.8809,
    "lng": 2.3553,
    "destinationId": "paris",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rome-fiumicino-airport",
    "name": "Rome Fiumicino Airport",
    "localName": "Aeroporto di Roma-Fiumicino",
    "kind": "airport",
    "area": "Fiumicino",
    "note": "Main international gateway; Leonardo Express and regional trains reach Termini and Trastevere.",
    "lat": 41.8003,
    "lng": 12.25,
    "destinationId": "rome",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rome-colosseum",
    "name": "Colosseum",
    "localName": "Colosseo",
    "kind": "sight",
    "area": "Celio",
    "note": "Ancient amphitheatre; entry is timed and advance booking is standard.",
    "lat": 41.8902,
    "lng": 12.4922,
    "destinationId": "rome",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rome-trastevere",
    "name": "Trastevere",
    "localName": "Trastevere",
    "kind": "stay-area",
    "area": "Trastevere",
    "note": "Cobblestoned dining and nightlife district across the Tiber.",
    "lat": 41.8897,
    "lng": 12.4692,
    "destinationId": "rome",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rome-testaccio-market",
    "name": "Testaccio Market",
    "localName": "Mercato Testaccio",
    "kind": "food",
    "area": "Testaccio",
    "note": "Covered neighbourhood market with food stalls and local produce.",
    "lat": 41.876,
    "lng": 12.475,
    "destinationId": "rome",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rome-vatican-museums",
    "name": "Vatican Museums",
    "localName": "Musei Vaticani",
    "kind": "sight",
    "area": "Vatican City",
    "note": "Art collections ending at the Sistine Chapel; timed advance tickets are essential in season.",
    "lat": 41.9065,
    "lng": 12.4536,
    "destinationId": "rome",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "rome-roma-termini",
    "name": "Roma Termini Station",
    "localName": "Roma Termini",
    "kind": "other",
    "area": "Esquilino",
    "note": "Main rail and metro interchange for the city and national network.",
    "lat": 41.9009,
    "lng": 12.5019,
    "destinationId": "rome",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "reykjavik-keflavik-airport",
    "name": "Keflavík International Airport",
    "localName": "Keflavíkurflugvöllur",
    "kind": "airport",
    "area": "Reykjanesbær",
    "note": "Main international gateway, a substantial drive or coach ride from the city.",
    "lat": 63.985,
    "lng": -22.6056,
    "destinationId": "reykjavik",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "reykjavik-hallgrimskirkja",
    "name": "Hallgrímskirkja",
    "localName": "Hallgrímskirkja",
    "kind": "sight",
    "area": "Miðborg",
    "note": "Landmark church with a tower view over the city and bay.",
    "lat": 64.1417,
    "lng": -21.9266,
    "destinationId": "reykjavik",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "reykjavik-old-harbour",
    "name": "Old Harbour",
    "localName": "Gamla höfnin",
    "kind": "food",
    "area": "Old Harbour",
    "note": "Seafood restaurants, whale-watching boats and harbour museums.",
    "lat": 64.151,
    "lng": -21.94,
    "destinationId": "reykjavik",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "reykjavik-midborg",
    "name": "Miðborg (Downtown)",
    "localName": "Miðborg",
    "kind": "stay-area",
    "area": "Central Reykjavík",
    "note": "Main shopping, dining and nightlife streets including Laugavegur.",
    "lat": 64.1466,
    "lng": -21.9426,
    "destinationId": "reykjavik",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "reykjavik-harpa",
    "name": "Harpa Concert Hall",
    "localName": "Harpa",
    "kind": "sight",
    "area": "Harbourfront",
    "note": "Glass concert hall and conference centre on the waterfront.",
    "lat": 64.1504,
    "lng": -21.9325,
    "destinationId": "reykjavik",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "reykjavik-bsi-terminal",
    "name": "BSI Bus Terminal",
    "localName": "BSÍ Umferðarmiðstöðin",
    "kind": "other",
    "area": "Vatnsmýri",
    "note": "Hub for airport coaches and many highland and tour buses.",
    "lat": 64.137,
    "lng": -21.934,
    "destinationId": "reykjavik",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "istanbul-istanbul-airport",
    "name": "Istanbul Airport",
    "localName": "İstanbul Havalimanı",
    "kind": "airport",
    "area": "Arnavutköy",
    "note": "Main international gateway; metro, Havaist coaches and taxis link to the city.",
    "lat": 41.2753,
    "lng": 28.7519,
    "destinationId": "istanbul",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "istanbul-hagia-sophia",
    "name": "Hagia Sophia",
    "localName": "Ayasofya",
    "kind": "sight",
    "area": "Sultanahmet",
    "note": "Byzantine cathedral turned mosque and museum complex; visitor access rules apply.",
    "lat": 41.0086,
    "lng": 28.9802,
    "destinationId": "istanbul",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "istanbul-kadikoy",
    "name": "Kadıköy",
    "localName": "Kadıköy",
    "kind": "stay-area",
    "area": "Asian side",
    "note": "Ferry-linked food, market and nightlife district on the Asian shore.",
    "lat": 40.9903,
    "lng": 29.027,
    "destinationId": "istanbul",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "istanbul-grand-bazaar",
    "name": "Grand Bazaar",
    "localName": "Kapalıçarşı",
    "kind": "food",
    "area": "Beyazıt",
    "note": "Historic covered market; surrounding streets hold many eateries and tea houses.",
    "lat": 41.0106,
    "lng": 28.968,
    "destinationId": "istanbul",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "istanbul-beyoglu",
    "name": "Beyoğlu",
    "localName": "Beyoğlu",
    "kind": "stay-area",
    "area": "European side",
    "note": "İstiklal Avenue, Galata and Pera dining and cultural venues.",
    "lat": 41.0257,
    "lng": 28.9744,
    "destinationId": "istanbul",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "istanbul-eminonu-ferry",
    "name": "Eminönü Ferry Piers",
    "localName": "Eminönü Vapur İskeleleri",
    "kind": "other",
    "area": "Eminönü",
    "note": "Ferries to Kadıköy, Üsküdar and Bosphorus routes.",
    "lat": 41.0165,
    "lng": 28.9706,
    "destinationId": "istanbul",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "moscow-sheremetyevo-airport",
    "name": "Sheremetyevo Airport",
    "localName": "Аэропорт Шереметьево",
    "kind": "airport",
    "area": "Khimki",
    "note": "Major international gateway; Aeroexpress and buses link to the city when operating.",
    "lat": 55.9726,
    "lng": 37.4146,
    "destinationId": "moscow",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "moscow-red-square",
    "name": "Red Square and Kremlin",
    "localName": "Красная площадь",
    "kind": "sight",
    "area": "Tverskoy",
    "note": "Historic square and fortified seat of government; access rules and closures vary.",
    "lat": 55.7539,
    "lng": 37.6208,
    "destinationId": "moscow",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "moscow-arbat",
    "name": "Arbat",
    "localName": "Арбат",
    "kind": "stay-area",
    "area": "Arbat",
    "note": "Pedestrian street district west of the Kremlin with cafés and shops.",
    "lat": 55.749,
    "lng": 37.592,
    "destinationId": "moscow",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "moscow-danilovsky-market",
    "name": "Danilovsky Market",
    "localName": "Даниловский рынок",
    "kind": "food",
    "area": "Danilovsky",
    "note": "Covered food market with produce and prepared-food stalls.",
    "lat": 55.711,
    "lng": 37.623,
    "destinationId": "moscow",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "moscow-tretyakov-gallery",
    "name": "Tretyakov Gallery",
    "localName": "Третьяковская галерея",
    "kind": "sight",
    "area": "Zamoskvorechye",
    "note": "Major collection of Russian art across historic buildings.",
    "lat": 55.7414,
    "lng": 37.6208,
    "destinationId": "moscow",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "moscow-komsomolskaya-station",
    "name": "Komsomolskaya Station",
    "localName": "Комсомольская",
    "kind": "other",
    "area": "Krasnoselsky",
    "note": "Rail hub for several long-distance and suburban directions.",
    "lat": 55.776,
    "lng": 37.655,
    "destinationId": "moscow",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "dubai-dubai-airport",
    "name": "Dubai International Airport",
    "localName": "مطار دبي الدولي",
    "kind": "airport",
    "area": "Garhoud",
    "note": "Main international gateway; metro, buses and taxis serve the city.",
    "lat": 25.2532,
    "lng": 55.3657,
    "destinationId": "dubai",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "dubai-burj-khalifa",
    "name": "Burj Khalifa and Downtown",
    "localName": "برج خليفة",
    "kind": "sight",
    "area": "Downtown Dubai",
    "note": "World's tallest building with observation decks beside Dubai Mall and the fountain.",
    "lat": 25.1972,
    "lng": 55.2744,
    "destinationId": "dubai",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "dubai-deira",
    "name": "Deira",
    "localName": "ديرة",
    "kind": "stay-area",
    "area": "Deira",
    "note": "Older commercial district with souks across the Creek.",
    "lat": 25.2695,
    "lng": 55.309,
    "destinationId": "dubai",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "dubai-al-fahidi",
    "name": "Al Fahidi Historical Neighbourhood",
    "localName": "حي الفهيدي التاريخي",
    "kind": "sight",
    "area": "Bur Dubai",
    "note": "Wind-tower houses, museums and galleries near the Creek.",
    "lat": 25.2636,
    "lng": 55.2972,
    "destinationId": "dubai",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "dubai-dubai-marina",
    "name": "Dubai Marina",
    "localName": "مرسى دبي",
    "kind": "stay-area",
    "area": "Dubai Marina",
    "note": "High-rise waterfront district with promenade dining and beach access nearby.",
    "lat": 25.0805,
    "lng": 55.1403,
    "destinationId": "dubai",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "dubai-al-karama",
    "name": "Al Karama",
    "localName": "الكرامة",
    "kind": "food",
    "area": "Al Karama",
    "note": "Dense, affordable South and Southeast Asian restaurant scene.",
    "lat": 25.245,
    "lng": 55.304,
    "destinationId": "dubai",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "riyadh-king-khalid-airport",
    "name": "King Khalid International Airport",
    "localName": "مطار الملك خالد الدولي",
    "kind": "airport",
    "area": "North Riyadh",
    "note": "Main international gateway; metro, buses and taxis link to the city.",
    "lat": 24.9576,
    "lng": 46.6988,
    "destinationId": "riyadh",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "riyadh-diriyah",
    "name": "Diriyah (At-Turaif)",
    "localName": "الدرعية",
    "kind": "sight",
    "area": "Diriyah",
    "note": "UNESCO-listed mud-brick heritage district and cultural venues.",
    "lat": 24.734,
    "lng": 46.573,
    "destinationId": "riyadh",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "riyadh-al-olaya",
    "name": "Al Olaya",
    "localName": "العليا",
    "kind": "stay-area",
    "area": "Central Riyadh",
    "note": "Business, hotel and dining district along King Fahd Road.",
    "lat": 24.695,
    "lng": 46.685,
    "destinationId": "riyadh",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "riyadh-souq-al-zal",
    "name": "Souq Al Zal",
    "localName": "سوق الزل",
    "kind": "food",
    "area": "Al Dirah",
    "note": "Traditional market area with antiques, carpets and nearby eateries.",
    "lat": 24.631,
    "lng": 46.713,
    "destinationId": "riyadh",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "riyadh-national-museum",
    "name": "National Museum of Saudi Arabia",
    "localName": "المتحف الوطني",
    "kind": "sight",
    "area": "Al Murabba",
    "note": "Kingdom's history and heritage museum in the King Abdulaziz Historical Centre.",
    "lat": 24.647,
    "lng": 46.7107,
    "destinationId": "riyadh",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "riyadh-kafd",
    "name": "King Abdullah Financial District",
    "localName": "مركز الملك عبدالله المالي",
    "kind": "other",
    "area": "Al Aqiq",
    "note": "Modern financial district with distinctive towers and metro interchange.",
    "lat": 24.767,
    "lng": 46.64,
    "destinationId": "riyadh",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "muscat-muscat-airport",
    "name": "Muscat International Airport",
    "localName": "مطار مسقط الدولي",
    "kind": "airport",
    "area": "Seeb",
    "note": "Main international gateway; Mwasalat buses, taxis and rental cars serve the city.",
    "lat": 23.5933,
    "lng": 58.2844,
    "destinationId": "muscat",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "muscat-mutrah-souq",
    "name": "Mutrah Souq and Corniche",
    "localName": "سوق مطرح",
    "kind": "food",
    "area": "Mutrah",
    "note": "Covered souk and waterfront promenade with cafés and fish market nearby.",
    "lat": 23.618,
    "lng": 58.563,
    "destinationId": "muscat",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "muscat-grand-mosque",
    "name": "Sultan Qaboos Grand Mosque",
    "localName": "جامع السلطان قابوس الأكبر",
    "kind": "sight",
    "area": "Bawshar",
    "note": "Landmark mosque with set visitor hours and dress requirements.",
    "lat": 23.5836,
    "lng": 58.389,
    "destinationId": "muscat",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "muscat-al-mouj",
    "name": "Al Mouj",
    "localName": "الموج",
    "kind": "stay-area",
    "area": "Al Mouj",
    "note": "Marina, resort and dining district near the airport side of the city.",
    "lat": 23.651,
    "lng": 58.271,
    "destinationId": "muscat",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "muscat-old-muscat",
    "name": "Old Muscat",
    "localName": "مسقط القديمة",
    "kind": "sight",
    "area": "Old Muscat",
    "note": "Al Alam Palace quarter flanked by Portuguese-era forts.",
    "lat": 23.616,
    "lng": 58.594,
    "destinationId": "muscat",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "muscat-qurum",
    "name": "Qurum",
    "localName": "القرم",
    "kind": "stay-area",
    "area": "Qurum",
    "note": "Beach, cafés, malls and mid-range hotels in a central coastal district.",
    "lat": 23.614,
    "lng": 58.47,
    "destinationId": "muscat",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "tehran-imam-khomeini-airport",
    "name": "Imam Khomeini International Airport",
    "localName": "فرودگاه بین‌المللی امام خمینی",
    "kind": "airport",
    "area": "South of Tehran",
    "note": "Main international gateway; metro, buses and taxis link to the city when operating.",
    "lat": 35.4161,
    "lng": 51.1522,
    "destinationId": "tehran",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "tehran-golestan-palace",
    "name": "Golestan Palace",
    "localName": "کاخ گلستان",
    "kind": "sight",
    "area": "Panzdah-e Khordad",
    "note": "Qajar-era palace complex and UNESCO site near the bazaar.",
    "lat": 35.679,
    "lng": 51.42,
    "destinationId": "tehran",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "tehran-grand-bazaar",
    "name": "Tehran Grand Bazaar",
    "localName": "بازار بزرگ تهران",
    "kind": "food",
    "area": "Bazaar district",
    "note": "Vast covered bazaar with historic eateries and tea houses.",
    "lat": 35.676,
    "lng": 51.423,
    "destinationId": "tehran",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "tehran-vanak",
    "name": "Vanak",
    "localName": "ونک",
    "kind": "stay-area",
    "area": "North-central Tehran",
    "note": "Commercial and café district on Valiasr Street with metro access.",
    "lat": 35.757,
    "lng": 51.409,
    "destinationId": "tehran",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "tehran-azadi-tower",
    "name": "Azadi Tower",
    "localName": "برج آزادی",
    "kind": "sight",
    "area": "West Tehran",
    "note": "Landmark tower and museum at Azadi Square.",
    "lat": 35.6997,
    "lng": 51.338,
    "destinationId": "tehran",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "tehran-tajrish",
    "name": "Tajrish",
    "localName": "تجریش",
    "kind": "stay-area",
    "area": "Shemiran",
    "note": "Northern market, shrine and foothill dining district near Darband.",
    "lat": 35.805,
    "lng": 51.431,
    "destinationId": "tehran",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cairo-giza-plateau",
    "name": "Giza Plateau (Pyramids and Sphinx)",
    "localName": "أهرامات الجيزة",
    "kind": "sight",
    "area": "Giza",
    "note": "Pyramids of Khufu, Khafre and Menkaure with the Great Sphinx; exposed desert site, go early.",
    "lat": 29.9792,
    "lng": 31.1342,
    "destinationId": "cairo",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cairo-egyptian-museum",
    "name": "Egyptian Museum, Tahrir",
    "localName": "المتحف المصري",
    "kind": "sight",
    "area": "Downtown / Tahrir",
    "note": "Historic museum of Pharaonic antiquities; note collections also at the Grand Egyptian Museum near Giza.",
    "lat": 30.0478,
    "lng": 31.2336,
    "destinationId": "cairo",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cairo-khan-el-khalili",
    "name": "Khan el-Khalili",
    "localName": "خان الخليلي",
    "kind": "sight",
    "area": "Islamic Cairo",
    "note": "Historic bazaar of metalwork, textiles and cafes, adjoining Al-Hussein Mosque.",
    "lat": 30.0477,
    "lng": 31.2623,
    "destinationId": "cairo",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cairo-coptic-cairo",
    "name": "Coptic Cairo (Hanging Church)",
    "localName": "مصر القديمة",
    "kind": "sight",
    "area": "Old Cairo",
    "note": "Cluster of early churches, Ben Ezra Synagogue and the Coptic Museum within the Babylon Fortress walls.",
    "lat": 30.0059,
    "lng": 31.2299,
    "destinationId": "cairo",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cairo-zamalek",
    "name": "Zamalek",
    "localName": "الزمالك",
    "kind": "stay-area",
    "area": "Gezira Island",
    "note": "Leafy island neighbourhood of cafes, galleries and hotels between two Nile branches.",
    "lat": 30.0609,
    "lng": 31.2194,
    "destinationId": "cairo",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cairo-cai-airport",
    "name": "Cairo International Airport (CAI)",
    "localName": "مطار القاهرة الدولي",
    "kind": "airport",
    "area": "Heliopolis",
    "note": "Main international gateway northeast of the centre; allow ample time for traffic and security.",
    "lat": 30.1219,
    "lng": 31.4056,
    "destinationId": "cairo",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "marrakech-jemaa-el-fna",
    "name": "Jemaa el-Fna",
    "localName": "جامع الفنا",
    "kind": "sight",
    "area": "Medina",
    "note": "Main square of food stalls, performers and traders, busiest from late afternoon into the night.",
    "lat": 31.6258,
    "lng": -7.9891,
    "destinationId": "marrakech",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "marrakech-bahia-palace",
    "name": "Bahia Palace",
    "localName": "قصر الباهية",
    "kind": "sight",
    "area": "Medina",
    "note": "19th-century palace of carved cedar, zellige tilework and courtyards.",
    "lat": 31.6216,
    "lng": -7.9839,
    "destinationId": "marrakech",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "marrakech-majorelle-garden",
    "name": "Jardin Majorelle",
    "localName": "حديقة ماجوريل",
    "kind": "sight",
    "area": "Gueliz",
    "note": "Botanical garden with cobalt-blue villa; timed entry commonly required, book ahead in season.",
    "lat": 31.6417,
    "lng": -8.0033,
    "destinationId": "marrakech",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "marrakech-koutoubia",
    "name": "Koutoubia Mosque",
    "localName": "الكتبية",
    "kind": "sight",
    "area": "Medina edge",
    "note": "12th-century minaret landmark; interior generally open to worshippers only.",
    "lat": 31.624,
    "lng": -7.993,
    "destinationId": "marrakech",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "marrakech-gueliz",
    "name": "Gueliz",
    "localName": "جيليز",
    "kind": "stay-area",
    "area": "New town",
    "note": "Modern district of hotels, cafes and shops outside the medina walls.",
    "lat": 31.634,
    "lng": -8.008,
    "destinationId": "marrakech",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "marrakech-rak-airport",
    "name": "Marrakech Menara Airport (RAK)",
    "localName": "مطار مراكش المنارة",
    "kind": "airport",
    "area": "Southwest Marrakech",
    "note": "International airport a short drive from the medina and Gueliz.",
    "lat": 31.6069,
    "lng": -8.0363,
    "destinationId": "marrakech",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "nairobi-national-park",
    "name": "Nairobi National Park",
    "localName": "Hifadhi ya Taifa ya Nairobi",
    "kind": "sight",
    "area": "South of CBD",
    "note": "Savanna park with lions, rhinos and giraffes against the city skyline; entry via main gate on Lang'ata Road.",
    "lat": -1.373,
    "lng": 36.858,
    "destinationId": "nairobi",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "nairobi-national-museum",
    "name": "National Museum of Kenya",
    "localName": "Makumbusho ya Taifa",
    "kind": "sight",
    "area": "Museum Hill",
    "note": "Natural history, palaeontology and cultural galleries near the CBD.",
    "lat": -1.274,
    "lng": 36.814,
    "destinationId": "nairobi",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "nairobi-giraffe-centre",
    "name": "Giraffe Centre",
    "localName": "Kituo cha Twiga",
    "kind": "sight",
    "area": "Lang'ata",
    "note": "Rothschild's giraffe conservation and education centre with feeding platform.",
    "lat": -1.376,
    "lng": 36.744,
    "destinationId": "nairobi",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "nairobi-karen-blixen",
    "name": "Karen Blixen Museum",
    "localName": "Makumbusho ya Karen Blixen",
    "kind": "sight",
    "area": "Karen",
    "note": "Former home of the 'Out of Africa' author, with gardens and guided tours.",
    "lat": -1.352,
    "lng": 36.712,
    "destinationId": "nairobi",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "nairobi-westlands",
    "name": "Westlands",
    "localName": "Westlands",
    "kind": "stay-area",
    "area": "Northwest of CBD",
    "note": "Hotel, mall and restaurant district popular as a visitor base.",
    "lat": -1.263,
    "lng": 36.808,
    "destinationId": "nairobi",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "nairobi-nbo-airport",
    "name": "Jomo Kenyatta International Airport (NBO)",
    "localName": "Uwanja wa Ndege wa Jomo Kenyatta",
    "kind": "airport",
    "area": "Embakasi",
    "note": "Main international gateway southeast of the centre.",
    "lat": -1.319,
    "lng": 36.927,
    "destinationId": "nairobi",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cape-town-table-mountain",
    "name": "Table Mountain Cableway",
    "localName": "Tafelberg",
    "kind": "sight",
    "area": "City Bowl",
    "note": "Rotating cable cars to the summit plateau; weather-dependent, hiking routes also ascend.",
    "lat": -33.962,
    "lng": 18.403,
    "destinationId": "cape-town",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cape-town-va-waterfront",
    "name": "V&A Waterfront",
    "localName": "V&A Waterfront",
    "kind": "sight",
    "area": "Harbour",
    "note": "Working harbour district of shops, restaurants, aquarium and Robben Island ferry departure.",
    "lat": -33.903,
    "lng": 18.42,
    "destinationId": "cape-town",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cape-town-bo-kaap",
    "name": "Bo-Kaap",
    "localName": "Bo-Kaap",
    "kind": "sight",
    "area": "City Bowl",
    "note": "Historic Cape Malay neighbourhood of brightly painted houses and mosques.",
    "lat": -33.921,
    "lng": 18.415,
    "destinationId": "cape-town",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cape-town-kirstenbosch",
    "name": "Kirstenbosch National Botanical Garden",
    "localName": "Kirstenbosch",
    "kind": "sight",
    "area": "Newlands",
    "note": "Fynbos botanical garden on Table Mountain's eastern slopes.",
    "lat": -33.988,
    "lng": 18.432,
    "destinationId": "cape-town",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cape-town-sea-point",
    "name": "Sea Point",
    "localName": "Seepunt",
    "kind": "stay-area",
    "area": "Atlantic seaboard",
    "note": "Promenade suburb between the mountain and ocean, popular visitor base.",
    "lat": -33.916,
    "lng": 18.388,
    "destinationId": "cape-town",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "cape-town-cpt-airport",
    "name": "Cape Town International Airport (CPT)",
    "localName": "Kaapstad Internasionale Lughawe",
    "kind": "airport",
    "area": "Matroosfontein",
    "note": "Main international gateway east of the city.",
    "lat": -33.971,
    "lng": 18.602,
    "destinationId": "cape-town",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "lagos-nike-art-gallery",
    "name": "Nike Art Gallery",
    "localName": "Nike Art Gallery",
    "kind": "sight",
    "area": "Lekki",
    "note": "Large gallery of Nigerian art and textiles across several floors.",
    "lat": 6.447,
    "lng": 3.521,
    "destinationId": "lagos",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "lagos-lekki-conservation",
    "name": "Lekki Conservation Centre",
    "localName": "Lekki Conservation Centre",
    "kind": "sight",
    "area": "Lekki",
    "note": "Wetland reserve with raised boardwalks and a long canopy walkway.",
    "lat": 6.441,
    "lng": 3.537,
    "destinationId": "lagos",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "lagos-national-museum",
    "name": "National Museum Lagos",
    "localName": "National Museum Lagos",
    "kind": "sight",
    "area": "Onikan, Lagos Island",
    "note": "Nigerian antiquities including Nok terracottas and Benin works.",
    "lat": 6.441,
    "lng": 3.402,
    "destinationId": "lagos",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "lagos-victoria-island",
    "name": "Victoria Island",
    "localName": "Victoria Island",
    "kind": "stay-area",
    "area": "Island side",
    "note": "Business and hotel district of offices, restaurants and malls.",
    "lat": 6.428,
    "lng": 3.422,
    "destinationId": "lagos",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "lagos-ikeja",
    "name": "Ikeja",
    "localName": "Ikeja",
    "kind": "stay-area",
    "area": "Mainland",
    "note": "Mainland commercial hub near the airport, with markets and hotels.",
    "lat": 6.601,
    "lng": 3.351,
    "destinationId": "lagos",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "lagos-los-airport",
    "name": "Murtala Muhammed International Airport (LOS)",
    "localName": "Murtala Muhammed International Airport",
    "kind": "airport",
    "area": "Ikeja",
    "note": "Main international gateway on the mainland; transfers to the island are traffic-dependent.",
    "lat": 6.577,
    "lng": 3.321,
    "destinationId": "lagos",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "accra-independence-square",
    "name": "Independence Square (Black Star Square)",
    "localName": "Independence Square",
    "kind": "sight",
    "area": "Osu / coast",
    "note": "Ceremonial square with the Black Star Gate and Independence Arch.",
    "lat": 5.547,
    "lng": -0.192,
    "destinationId": "accra",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "accra-makola-market",
    "name": "Makola Market",
    "localName": "Makola Market",
    "kind": "food",
    "area": "Central Accra",
    "note": "Vast central market for foodstuffs, textiles and household goods.",
    "lat": 5.546,
    "lng": -0.208,
    "destinationId": "accra",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "accra-osu",
    "name": "Osu (Oxford Street)",
    "localName": "Osu",
    "kind": "stay-area",
    "area": "Central Accra",
    "note": "Restaurant, bar and shopping strip popular as a visitor base.",
    "lat": 5.556,
    "lng": -0.182,
    "destinationId": "accra",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "accra-jamestown",
    "name": "Jamestown and Lighthouse",
    "localName": "Jamestown",
    "kind": "sight",
    "area": "Old Accra",
    "note": "Historic Ga fishing district with colonial lighthouse and street art.",
    "lat": 5.535,
    "lng": -0.213,
    "destinationId": "accra",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "accra-labadi-beach",
    "name": "Labadi Beach",
    "localName": "Labadi Beach",
    "kind": "sight",
    "area": "La",
    "note": "Popular city beach with food stalls and weekend crowds; entry-fee beach clubs operate.",
    "lat": 5.562,
    "lng": -0.136,
    "destinationId": "accra",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "accra-acc-airport",
    "name": "Kotoka International Airport (ACC)",
    "localName": "Kotoka International Airport",
    "kind": "airport",
    "area": "Airport City",
    "note": "Main international gateway north of the centre.",
    "lat": 5.605,
    "lng": -0.167,
    "destinationId": "accra",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "addis-ababa-national-museum",
    "name": "National Museum of Ethiopia",
    "localName": "የኢትዮጵያ ብሔራዊ ሙዚየም",
    "kind": "sight",
    "area": "Arada / university area",
    "note": "Fossil and historical collections including Lucy (Dinknesh) material.",
    "lat": 9.039,
    "lng": 38.762,
    "destinationId": "addis-ababa",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "addis-ababa-merkato",
    "name": "Merkato",
    "localName": "መርካቶ",
    "kind": "sight",
    "area": "Addis Ketema",
    "note": "One of Africa's largest open-air markets; go with a guide and minimal valuables.",
    "lat": 9.034,
    "lng": 38.737,
    "destinationId": "addis-ababa",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "addis-ababa-meskel-square",
    "name": "Meskel Square",
    "localName": "መስቀል አደባባይ",
    "kind": "sight",
    "area": "Central Addis Ababa",
    "note": "Ceremonial square and light-rail hub below the old city.",
    "lat": 9.01,
    "lng": 38.763,
    "destinationId": "addis-ababa",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "addis-ababa-entoto",
    "name": "Entoto Hills",
    "localName": "እንጦጦ",
    "kind": "sight",
    "area": "North of the city",
    "note": "Eucalyptus hills, Entoto Maryam church and city viewpoints at higher altitude.",
    "lat": 9.083,
    "lng": 38.763,
    "destinationId": "addis-ababa",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "addis-ababa-bole",
    "name": "Bole",
    "localName": "ቦሌ",
    "kind": "stay-area",
    "area": "Southeast Addis Ababa",
    "note": "Hotel and restaurant district around the airport and African Union.",
    "lat": 8.99,
    "lng": 38.789,
    "destinationId": "addis-ababa",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "addis-ababa-add-airport",
    "name": "Addis Ababa Bole International Airport (ADD)",
    "localName": "ቦሌ ዓለም አቀፍ አየር ማረፊያ",
    "kind": "airport",
    "area": "Bole",
    "note": "Main international hub, Ethiopian Airlines' base.",
    "lat": 8.977,
    "lng": 38.799,
    "destinationId": "addis-ababa",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Palam / Aerocity",
    "id": "delhi-indira-gandhi-international-airport",
    "kind": "airport",
    "lat": 28.5562,
    "lng": 77.1,
    "localName": "इंदिरा गांधी अंतरराष्ट्रीय हवाई अड्डा",
    "name": "Indira Gandhi International Airport",
    "note": "Main international gateway, linked to New Delhi station by the Airport Express metro line.",
    "destinationId": "delhi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Old Delhi",
    "id": "delhi-red-fort",
    "kind": "sight",
    "lat": 28.6562,
    "lng": 77.241,
    "localName": "लाल क़िला",
    "name": "Red Fort",
    "note": "Mughal palace-fortress of Shah Jahan and a UNESCO World Heritage site at the edge of Chandni Chowk.",
    "destinationId": "delhi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Nizamuddin East",
    "id": "delhi-humayuns-tomb",
    "kind": "sight",
    "lat": 28.5933,
    "lng": 77.2507,
    "localName": "हुमायूँ का मकबरा",
    "name": "Humayun's Tomb",
    "note": "Garden tomb that preceded the Taj Mahal's design, set in a large charbagh complex.",
    "destinationId": "delhi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "New Delhi",
    "id": "delhi-connaught-place",
    "kind": "stay-area",
    "lat": 28.6315,
    "lng": 77.2167,
    "localName": "कनॉट प्लेस",
    "name": "Connaught Place",
    "note": "Georgian-style circular commercial centre with metro interchange, hotels, restaurants, and shops.",
    "destinationId": "delhi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Old Delhi",
    "id": "delhi-chandni-chowk",
    "kind": "food",
    "lat": 28.6506,
    "lng": 77.2303,
    "localName": "चाँदनी चौक",
    "name": "Chandni Chowk",
    "note": "Historic market street known for parathas, chaat, sweets, and spice lanes such as Khari Baoli.",
    "destinationId": "delhi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "South Delhi",
    "id": "delhi-hauz-khas-village",
    "kind": "stay-area",
    "lat": 28.5535,
    "lng": 77.1946,
    "localName": "हौज़ ख़ास",
    "name": "Hauz Khas Village",
    "note": "Reservoir-side neighbourhood mixing medieval ruins with cafes, boutiques, and nightlife.",
    "destinationId": "delhi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Andheri / Sahar",
    "id": "mumbai-chhatrapati-shivaji-maharaj-international-airport",
    "kind": "airport",
    "lat": 19.0896,
    "lng": 72.8656,
    "localName": "छत्रपति शिवाजी महाराज अंतरराष्ट्रीय विमानतळ",
    "name": "Chhatrapati Shivaji Maharaj International Airport",
    "note": "Main international and domestic gateway, split between terminals in Andheri and Santacruz.",
    "destinationId": "mumbai",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Colaba",
    "id": "mumbai-gateway-of-india",
    "kind": "sight",
    "lat": 18.922,
    "lng": 72.8347,
    "localName": "गेटवे ऑफ इंडिया",
    "name": "Gateway of India",
    "note": "Harbour-front arch and ferry departure point for Elephanta Caves.",
    "destinationId": "mumbai",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "South Mumbai",
    "id": "mumbai-colaba",
    "kind": "stay-area",
    "lat": 18.9067,
    "lng": 72.8147,
    "localName": "कुलाबा",
    "name": "Colaba",
    "note": "Heritage and shopping district with hotels, cafes, and Causeway market stalls.",
    "destinationId": "mumbai",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Western suburbs",
    "id": "mumbai-bandra-west",
    "kind": "stay-area",
    "lat": 19.0596,
    "lng": 72.8295,
    "localName": "वांद्रे पश्चिम",
    "name": "Bandra West",
    "note": "Cafe, restaurant, and nightlife neighbourhood near Bandstand and Linking Road.",
    "destinationId": "mumbai",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Fort / Crawford Market",
    "id": "mumbai-crawford-market",
    "kind": "food",
    "lat": 18.9475,
    "lng": 72.8338,
    "localName": "क्रॉफर्ड मार्केट",
    "name": "Crawford Market (Mahatma Jyotiba Phule Mandai)",
    "note": "Historic wholesale and retail market for fruit, spices, and dry goods in a colonial-era building.",
    "destinationId": "mumbai",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Dadar",
    "id": "mumbai-dadar-station",
    "kind": "other",
    "lat": 19.0178,
    "lng": 72.8478,
    "localName": "दादर स्थानक",
    "name": "Dadar Station",
    "note": "Major interchange between Western and Central suburban lines and long-distance services.",
    "destinationId": "mumbai",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Gaushala",
    "id": "kathmandu-tribhuvan-international-airport",
    "kind": "airport",
    "lat": 27.6966,
    "lng": 85.3591,
    "localName": "त्रिभुवन अन्तर्राष्ट्रिय विमानस्थल",
    "name": "Tribhuvan International Airport",
    "note": "Nepal's main international gateway and domestic hub for Pokhara and Lukla flights.",
    "destinationId": "kathmandu",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Old Kathmandu",
    "id": "kathmandu-durbar-square",
    "kind": "sight",
    "lat": 27.7045,
    "lng": 85.3076,
    "localName": "हनुमानढोका दरबार क्षेत्र",
    "name": "Kathmandu Durbar Square",
    "note": "Medieval palace square with temples, courtyards, and the Kumari Ghar.",
    "destinationId": "kathmandu",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Central Kathmandu",
    "id": "kathmandu-thamel",
    "kind": "stay-area",
    "lat": 27.715,
    "lng": 85.3123,
    "localName": "ठमेल",
    "name": "Thamel",
    "note": "Traveller district of hotels, trekking shops, agencies, cafes, and nightlife.",
    "destinationId": "kathmandu",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Boudha",
    "id": "kathmandu-boudhanath-stupa",
    "kind": "sight",
    "lat": 27.7215,
    "lng": 85.362,
    "localName": "बौद्धनाथ",
    "name": "Boudhanath Stupa",
    "note": "One of the largest stupas in Nepal, ringed by monasteries, shops, and rooftop cafes.",
    "destinationId": "kathmandu",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Lalitpur",
    "id": "kathmandu-patan-durbar-square",
    "kind": "sight",
    "lat": 27.6727,
    "lng": 85.3254,
    "localName": "पाटन दरबार क्षेत्र",
    "name": "Patan Durbar Square",
    "note": "Newari palace square famed for stone and metal craftsmanship and the Patan Museum.",
    "destinationId": "kathmandu",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Old Kathmandu",
    "id": "kathmandu-asan-bazaar",
    "kind": "food",
    "lat": 27.7076,
    "lng": 85.3095,
    "localName": "असन बजार",
    "name": "Asan Bazaar",
    "note": "Traditional market crossroads for spices, produce, textiles, and street snacks.",
    "destinationId": "kathmandu",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Katunayake / Negombo",
    "id": "colombo-bandaranaike-international-airport",
    "kind": "airport",
    "lat": 7.1808,
    "lng": 79.8841,
    "localName": "බණ්ඩාරනායක ජාත්‍යන්තර ගුවන්තොටුපළ",
    "name": "Bandaranaike International Airport",
    "note": "Main international gateway north of Colombo, linked by expressway to the city.",
    "destinationId": "colombo",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Fort / Galle Face",
    "id": "colombo-galle-face-green",
    "kind": "sight",
    "lat": 6.9271,
    "lng": 79.8448,
    "localName": "ගාලු මුවදොර පිටිය",
    "name": "Galle Face Green",
    "note": "Ocean-front promenade and lawn popular at sunset for street food and kite flying.",
    "destinationId": "colombo",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Pettah",
    "id": "colombo-pettah-market",
    "kind": "food",
    "lat": 6.9355,
    "lng": 79.8579,
    "localName": "පිටකොටුව",
    "name": "Pettah Market",
    "note": "Dense bazaar district of produce, spices, textiles, and street snacks beside Fort station.",
    "destinationId": "colombo",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Fort",
    "id": "colombo-fort-station",
    "kind": "other",
    "lat": 6.934,
    "lng": 79.85,
    "localName": "කොළඹ කොටුව දුම්රිය ස්ථානය",
    "name": "Colombo Fort Station",
    "note": "Principal railway station for Kandy, hill-country, and southern coastal lines.",
    "destinationId": "colombo",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Hunupitiya / Beira Lake",
    "id": "colombo-gangaramaya-temple",
    "kind": "sight",
    "lat": 6.9167,
    "lng": 79.8565,
    "localName": "ගංගාරාම විහාරය",
    "name": "Gangaramaya Temple",
    "note": "Buddhist temple complex with a museum-like collection beside Beira Lake.",
    "destinationId": "colombo",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Galle Road",
    "id": "colombo-kollupitiya",
    "kind": "stay-area",
    "lat": 6.899,
    "lng": 79.852,
    "localName": "කොල්ලුපිටිය",
    "name": "Kollupitiya (Colpetty)",
    "note": "Hotel, restaurant, and shopping stretch between Fort and Bambalapitiya.",
    "destinationId": "colombo",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Kurmitola",
    "id": "dhaka-hazrat-shahjalal-international-airport",
    "kind": "airport",
    "lat": 23.8433,
    "lng": 90.3978,
    "localName": "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর",
    "name": "Hazrat Shahjalal International Airport",
    "note": "Main international gateway in northern Dhaka, near Uttara and the metro corridor.",
    "destinationId": "dhaka",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Old Dhaka",
    "id": "dhaka-lalbagh-fort",
    "kind": "sight",
    "lat": 23.719,
    "lng": 90.388,
    "localName": "লালবাগ কেল্লা",
    "name": "Lalbagh Fort",
    "note": "Unfinished Mughal fort complex with mosque, tomb, and gardens.",
    "destinationId": "dhaka",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "North Dhaka",
    "id": "dhaka-gulshan",
    "kind": "stay-area",
    "lat": 23.7925,
    "lng": 90.4078,
    "localName": "গুলশান",
    "name": "Gulshan",
    "note": "Diplomatic and commercial district with hotels, restaurants, and shopping around Gulshan Lake.",
    "destinationId": "dhaka",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "North Dhaka",
    "id": "dhaka-banani",
    "kind": "stay-area",
    "lat": 23.793,
    "lng": 90.402,
    "localName": "বনানী",
    "name": "Banani",
    "note": "Restaurant and cafe district adjoining Gulshan, popular with visitors and expatriates.",
    "destinationId": "dhaka",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Old Dhaka / Buriganga",
    "id": "dhaka-sadarghat",
    "kind": "other",
    "lat": 23.7103,
    "lng": 90.41,
    "localName": "সদরঘাট",
    "name": "Sadarghat River Port",
    "note": "Launch terminal and riverfront where passenger boats depart for southern Bangladesh.",
    "destinationId": "dhaka",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Azimpur / Dhanmondi edge",
    "id": "dhaka-new-market",
    "kind": "food",
    "lat": 23.7333,
    "lng": 90.3856,
    "localName": "নিউ মার্কেট",
    "name": "New Market",
    "note": "Historic shopping complex for clothing, books, and snacks near Dhaka University.",
    "destinationId": "dhaka",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Samut Prakan",
    "id": "bangkok-suvarnabhumi-airport",
    "kind": "airport",
    "lat": 13.69,
    "lng": 100.7501,
    "localName": "ท่าอากาศยานสุวรรณภูมิ",
    "name": "Suvarnabhumi Airport",
    "note": "Main international gateway, linked to the city by the Airport Rail Link.",
    "destinationId": "bangkok",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Rattanakosin / Old City",
    "id": "bangkok-grand-palace",
    "kind": "sight",
    "lat": 13.75,
    "lng": 100.4913,
    "localName": "พระบรมมหาราชวัง",
    "name": "Grand Palace and Wat Phra Kaew",
    "note": "Royal palace complex and Temple of the Emerald Buddha beside the Chao Phraya.",
    "destinationId": "bangkok",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Samphanthawong",
    "id": "bangkok-yaowarat",
    "kind": "food",
    "lat": 13.74,
    "lng": 100.508,
    "localName": "เยาวราช",
    "name": "Yaowarat (Chinatown)",
    "note": "Chinatown main street famed for street food, gold shops, and night-time eating.",
    "destinationId": "bangkok",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Sukhumvit",
    "id": "bangkok-asok-sukhumvit",
    "kind": "stay-area",
    "lat": 13.737,
    "lng": 100.5601,
    "localName": "อโศก",
    "name": "Asok / Sukhumvit",
    "note": "BTS–MRT interchange hub with malls, hotels, restaurants, and nightlife.",
    "destinationId": "bangkok",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Chatuchak",
    "id": "bangkok-chatuchak-weekend-market",
    "kind": "other",
    "lat": 13.7999,
    "lng": 100.5505,
    "localName": "ตลาดนัดจตุจักร",
    "name": "Chatuchak Weekend Market",
    "note": "Vast weekend market for clothing, crafts, plants, antiques, and food near Mo Chit BTS.",
    "destinationId": "bangkok",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Bang Rak",
    "id": "bangkok-silom",
    "kind": "stay-area",
    "lat": 13.724,
    "lng": 100.534,
    "localName": "สีลม",
    "name": "Silom",
    "note": "Business and nightlife district beside Lumpini Park with BTS and MRT access.",
    "destinationId": "bangkok",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Changi",
    "id": "singapore-changi-airport",
    "kind": "airport",
    "lat": 1.3644,
    "lng": 103.9915,
    "localName": "Lapangan Terbang Changi",
    "name": "Singapore Changi Airport",
    "note": "Main international gateway with MRT connection to the city and Jewel complex.",
    "destinationId": "singapore",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Downtown Core",
    "id": "singapore-marina-bay",
    "kind": "sight",
    "lat": 1.2836,
    "lng": 103.8607,
    "localName": "Marina Bay",
    "name": "Marina Bay",
    "note": "Waterfront district of Gardens by the Bay, Marina Bay Sands, and the Merlion promenade.",
    "destinationId": "singapore",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Chinatown / Tanjong Pagar",
    "id": "singapore-maxwell-food-centre",
    "kind": "food",
    "lat": 1.2803,
    "lng": 103.8448,
    "localName": "麦士威熟食中心",
    "name": "Maxwell Food Centre",
    "note": "Famous hawker centre for Hainanese chicken rice and other local staples.",
    "destinationId": "singapore",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Bugis / Rochor",
    "id": "singapore-kampong-glam",
    "kind": "stay-area",
    "lat": 1.302,
    "lng": 103.859,
    "localName": "Kampong Glam",
    "name": "Kampong Glam",
    "note": "Historic Malay-Arab quarter around Sultan Mosque, Haji Lane, and Arab Street.",
    "destinationId": "singapore",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Bukit Merah",
    "id": "singapore-tiong-bahru",
    "kind": "stay-area",
    "lat": 1.2847,
    "lng": 103.828,
    "localName": "中峇鲁",
    "name": "Tiong Bahru",
    "note": "Art-deco housing estate with a beloved market, hawker centre, cafes, and bookshops.",
    "destinationId": "singapore",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Orchard",
    "id": "singapore-orchard-road",
    "kind": "other",
    "lat": 1.3048,
    "lng": 103.8318,
    "localName": "乌节路",
    "name": "Orchard Road",
    "note": "Main shopping boulevard of malls, hotels, and department stores on the MRT network.",
    "destinationId": "singapore",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Soc Son",
    "id": "hanoi-noi-bai-international-airport",
    "kind": "airport",
    "lat": 21.214,
    "lng": 105.802,
    "localName": "Sân bay quốc tế Nội Bài",
    "name": "Noi Bai International Airport",
    "note": "Main international gateway north of the city, served by express buses and app cars.",
    "destinationId": "hanoi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Hoan Kiem",
    "id": "hanoi-hoan-kiem-lake",
    "kind": "sight",
    "lat": 21.0285,
    "lng": 105.8542,
    "localName": "Hồ Hoàn Kiếm",
    "name": "Hoan Kiem Lake and Old Quarter",
    "note": "Central lake with Ngoc Son Temple, ringed by the Old Quarter's trade streets.",
    "destinationId": "hanoi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Dong Da",
    "id": "hanoi-temple-of-literature",
    "kind": "sight",
    "lat": 21.029,
    "lng": 105.8355,
    "localName": "Văn Miếu – Quốc Tử Giám",
    "name": "Temple of Literature",
    "note": "Confucian temple and Vietnam's first university, founded in the 11th century.",
    "destinationId": "hanoi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Old Quarter",
    "id": "hanoi-dong-xuan-market",
    "kind": "food",
    "lat": 21.0382,
    "lng": 105.849,
    "localName": "Chợ Đồng Xuân",
    "name": "Dong Xuan Market",
    "note": "Large covered wholesale market with food stalls around its edges.",
    "destinationId": "hanoi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Tay Ho",
    "id": "hanoi-west-lake-tay-ho",
    "kind": "stay-area",
    "lat": 21.06,
    "lng": 105.82,
    "localName": "Hồ Tây",
    "name": "West Lake (Tay Ho)",
    "note": "Lakeside district of cafes, restaurants, pagodas, and expatriate housing.",
    "destinationId": "hanoi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Ba Dinh",
    "id": "hanoi-ba-dinh-square",
    "kind": "sight",
    "lat": 21.0367,
    "lng": 105.8348,
    "localName": "Quảng trường Ba Đình",
    "name": "Ba Dinh Square",
    "note": "Ceremonial square fronting the Ho Chi Minh Mausoleum and Presidential Palace area.",
    "destinationId": "hanoi",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Pasay / Paranaque",
    "id": "manila-ninoy-aquino-international-airport",
    "kind": "airport",
    "lat": 14.5086,
    "lng": 121.0194,
    "localName": "Paliparang Pandaigdig ng Ninoy Aquino",
    "name": "Ninoy Aquino International Airport",
    "note": "Main international gateway with multiple terminals linked by road shuttles.",
    "destinationId": "manila",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "City of Manila",
    "id": "manila-intramuros",
    "kind": "sight",
    "lat": 14.5896,
    "lng": 120.9747,
    "localName": "Intramuros",
    "name": "Intramuros",
    "note": "Walled Spanish-colonial district with Fort Santiago, churches, and museums.",
    "destinationId": "manila",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "City of Manila",
    "id": "manila-binondo",
    "kind": "food",
    "lat": 14.6,
    "lng": 120.974,
    "localName": "Binondo",
    "name": "Binondo (Chinatown)",
    "note": "Historic Chinatown known for dumplings, noodles, bakeries, and gold shops.",
    "destinationId": "manila",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Makati",
    "id": "manila-poblacion-makati",
    "kind": "stay-area",
    "lat": 14.565,
    "lng": 121.032,
    "localName": "Poblacion",
    "name": "Poblacion, Makati",
    "note": "Restaurant, bar, and hostel district beside the Makati central business district.",
    "destinationId": "manila",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Taguig",
    "id": "manila-bonifacio-global-city",
    "kind": "stay-area",
    "lat": 14.55,
    "lng": 121.05,
    "localName": "Bonifacio Global City",
    "name": "Bonifacio Global City",
    "note": "Planned business and lifestyle district with malls, parks, and wide pavements.",
    "destinationId": "manila",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Ermita",
    "id": "manila-rizal-park",
    "kind": "sight",
    "lat": 14.5826,
    "lng": 120.9787,
    "localName": "Liwasang Rizal",
    "name": "Rizal Park",
    "note": "National park and monument ground between Intramuros and Manila Bay.",
    "destinationId": "manila",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Tangerang",
    "id": "jakarta-soekarno-hatta-international-airport",
    "kind": "airport",
    "lat": -6.1256,
    "lng": 106.6559,
    "localName": "Bandar Udara Internasional Soekarno–Hatta",
    "name": "Soekarno-Hatta International Airport",
    "note": "Main international gateway west of the city, linked by airport rail and toll roads.",
    "destinationId": "jakarta",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "West Jakarta",
    "id": "jakarta-kota-tua",
    "kind": "sight",
    "lat": -6.1352,
    "lng": 106.8133,
    "localName": "Kota Tua",
    "name": "Kota Tua (Old Town)",
    "note": "Dutch-colonial old town around Fatahillah Square with history and maritime museums.",
    "destinationId": "jakarta",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Central Jakarta",
    "id": "jakarta-menteng",
    "kind": "stay-area",
    "lat": -6.195,
    "lng": 106.832,
    "localName": "Menteng",
    "name": "Menteng",
    "note": "Leafy central district of colonial houses, cafes, galleries, and Jalan Surabaya antique market.",
    "destinationId": "jakarta",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "South/Central Jakarta",
    "id": "jakarta-scbd-sudirman",
    "kind": "stay-area",
    "lat": -6.224,
    "lng": 106.808,
    "localName": "Kawasan SCBD",
    "name": "SCBD / Sudirman",
    "note": "Business and lifestyle district of towers, malls, and restaurants on the MRT line.",
    "destinationId": "jakarta",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Central Jakarta",
    "id": "jakarta-gambir-station",
    "kind": "other",
    "lat": -6.1767,
    "lng": 106.8306,
    "localName": "Stasiun Gambir",
    "name": "Gambir Station",
    "note": "Principal long-distance rail station for executive trains across Java, near Monas.",
    "destinationId": "jakarta",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "area": "Central Jakarta",
    "id": "jakarta-jalan-sabang",
    "kind": "food",
    "lat": -6.185,
    "lng": 106.823,
    "localName": "Jalan Sabang",
    "name": "Jalan Sabang",
    "note": "Well-known evening street-food stretch near Sarinah and the Thamrin corridor.",
    "destinationId": "jakarta",
    "datum": "wgs84",
    "source": "Generic destination research from official tourism/transport/payment sources and established local platforms; coordinates approximate WGS-84.",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "sydney-opera-house",
    "name": "Sydney Opera House",
    "localName": "Sydney Opera House",
    "kind": "sight",
    "area": "Circular Quay / Bennelong Point",
    "note": "Harbour landmark with guided tours and performances; the surrounding promenade is a classic harbour viewpoint.",
    "lat": -33.8568,
    "lng": 151.2153,
    "destinationId": "sydney",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "sydney-harbour-bridge",
    "name": "Sydney Harbour Bridge",
    "localName": "Sydney Harbour Bridge",
    "kind": "sight",
    "area": "The Rocks / Milsons Point",
    "note": "Walk or cycle across the pedestrian path for harbour views, or book the guided BridgeClimb for the arch.",
    "lat": -33.8523,
    "lng": 151.2108,
    "destinationId": "sydney",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "sydney-bondi-beach",
    "name": "Bondi Beach",
    "localName": "Bondi Beach",
    "kind": "sight",
    "area": "Bondi",
    "note": "Famous surf beach and start of the Bondi to Coogee coastal walk; swim between the flags at the patrolled area.",
    "lat": -33.8915,
    "lng": 151.2767,
    "destinationId": "sydney",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "sydney-surry-hills",
    "name": "Surry Hills",
    "localName": "Surry Hills",
    "kind": "food",
    "area": "Surry Hills",
    "note": "Dense cluster of cafes, bakeries, wine bars and restaurants around Crown and Bourke Streets, a short walk from Central Station.",
    "lat": -33.8886,
    "lng": 151.2115,
    "destinationId": "sydney",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "sydney-circular-quay",
    "name": "Circular Quay",
    "localName": "Circular Quay",
    "kind": "other",
    "area": "CBD harbourfront",
    "note": "Main ferry wharves, train station and harbour promenade linking the Opera House, The Rocks and ferry suburbs such as Manly and Watsons Bay.",
    "lat": -33.8614,
    "lng": 151.2108,
    "destinationId": "sydney",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "sydney-airport",
    "name": "Sydney Kingsford Smith Airport",
    "localName": "Sydney Airport (SYD)",
    "kind": "airport",
    "area": "Mascot",
    "note": "Main international and domestic airport, connected to the CBD by airport train, bus, taxi and rideshare.",
    "lat": -33.9399,
    "lng": 151.1753,
    "destinationId": "sydney",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "auckland-sky-tower",
    "name": "Sky Tower",
    "localName": "Sky Tower",
    "kind": "sight",
    "area": "CBD",
    "note": "Tallest freestanding structure in the Southern Hemisphere, with observation decks over both harbours.",
    "lat": -36.8484,
    "lng": 174.7622,
    "destinationId": "auckland",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "auckland-museum",
    "name": "Auckland War Memorial Museum",
    "localName": "Tāmaki Paenga Hira",
    "kind": "sight",
    "area": "Auckland Domain, Parnell",
    "note": "Major museum of Māori and Pacific taonga, natural history and war memorial galleries in the Auckland Domain.",
    "lat": -36.8604,
    "lng": 174.7778,
    "destinationId": "auckland",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "auckland-mount-eden",
    "name": "Mount Eden",
    "localName": "Maungawhau / Mount Eden",
    "kind": "sight",
    "area": "Mount Eden",
    "note": "Volcanic cone with a crater and panoramic views; a significant Māori site where visitors should stay on formed paths.",
    "lat": -36.877,
    "lng": 174.764,
    "destinationId": "auckland",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "auckland-viaduct-harbour",
    "name": "Viaduct Harbour",
    "localName": "Viaduct Harbour",
    "kind": "other",
    "area": "Waterfront CBD",
    "note": "Marina, restaurants and bars beside the ferry terminals and Wynyard Quarter, busy on summer evenings.",
    "lat": -36.842,
    "lng": 174.761,
    "destinationId": "auckland",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "auckland-ponsonby-road",
    "name": "Ponsonby Road",
    "localName": "Ponsonby Road",
    "kind": "food",
    "area": "Ponsonby",
    "note": "Cafe, bakery and restaurant strip in a character inner suburb, with boutiques and bars along the ridge.",
    "lat": -36.858,
    "lng": 174.744,
    "destinationId": "auckland",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "auckland-airport",
    "name": "Auckland Airport",
    "localName": "Auckland Airport (AKL)",
    "kind": "airport",
    "area": "Māngere",
    "note": "Main international gateway, linked to the CBD by airport bus services, taxi and rideshare; allow generous time in peak traffic.",
    "lat": -37.0082,
    "lng": 174.785,
    "destinationId": "auckland",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "suva-fiji-museum",
    "name": "Fiji Museum",
    "localName": "Fiji Museum",
    "kind": "sight",
    "area": "Thurston Gardens, CBD",
    "note": "National museum of Fijian archaeology, ethnography and history, set in the botanical gardens near Albert Park.",
    "lat": -18.149,
    "lng": 178.425,
    "destinationId": "suva",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "suva-municipal-market",
    "name": "Suva Municipal Market",
    "localName": "Suva Municipal Market",
    "kind": "food",
    "area": "CBD waterfront",
    "note": "Large produce market for tropical fruit, root crops, seafood and spices, with handicraft stalls nearby; busiest on Saturdays.",
    "lat": -18.1386,
    "lng": 178.4237,
    "destinationId": "suva",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "suva-grand-pacific-hotel",
    "name": "Grand Pacific Hotel",
    "localName": "Grand Pacific Hotel",
    "kind": "stay-area",
    "area": "Victoria Parade, CBD",
    "note": "Historic harbourfront hotel anchoring central Suva's hotel and dining strip near Albert Park.",
    "lat": -18.1417,
    "lng": 178.4208,
    "destinationId": "suva",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "suva-thurston-gardens",
    "name": "Thurston Gardens",
    "localName": "Thurston Gardens",
    "kind": "sight",
    "area": "CBD",
    "note": "Botanical gardens around the Fiji Museum with mature Pacific plantings and shaded paths.",
    "lat": -18.15,
    "lng": 178.424,
    "destinationId": "suva",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "suva-albert-park",
    "name": "Albert Park",
    "localName": "Albert Park",
    "kind": "other",
    "area": "CBD",
    "note": "Open green and sports ground between the Grand Pacific Hotel and government buildings, used for events and rugby.",
    "lat": -18.145,
    "lng": 178.42,
    "destinationId": "suva",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  },
  {
    "id": "suva-nausori-airport",
    "name": "Nausori International Airport",
    "localName": "Nausori Airport (SUV)",
    "kind": "airport",
    "area": "Nausori",
    "note": "Suva's airport for domestic and some regional services, north-east of the CBD; most long-haul visitors arrive via Nadi and transfer across Viti Levu.",
    "lat": -18.043,
    "lng": 178.559,
    "destinationId": "suva",
    "datum": "wgs84",
    "source": "Official entry/transit/payment authorities and local-ecosystem sources named in the country pack; checked 2026-12-30, recheck time-sensitive items",
    "checkedOn": "2026-12-30",
    "recheck": true
  }
]

export const PACK_CONTENT: Record<
  string,
  Pick<SourcePack, 'sources' | 'practicalities'>
> = {
  "ae": {
    "sources": [
      {
        "name": "RTA Dubai",
        "localName": "هيئة الطرق والمواصلات",
        "kind": "transit",
        "language": "Arabic",
        "note": "Dubai metro, tram, bus and nol card authority."
      },
      {
        "name": "Careem",
        "localName": "كريم",
        "kind": "transit",
        "language": "Arabic",
        "note": "Regional ride-hailing, food and grocery super-app."
      },
      {
        "name": "Talabat",
        "localName": "طلبات",
        "kind": "food",
        "language": "Arabic",
        "note": "Major food and grocery delivery platform in the UAE."
      },
      {
        "name": "noon",
        "localName": "نون",
        "kind": "search",
        "language": "Arabic",
        "note": "Regional e-commerce marketplace headquartered in the region."
      },
      {
        "name": "Dubizzle",
        "localName": "دوبيزل",
        "kind": "search",
        "language": "English",
        "note": "UAE classifieds for property, cars and goods."
      },
      {
        "name": "Emirates",
        "localName": "طيران الإمارات",
        "kind": "booking",
        "language": "English",
        "note": "Dubai-based flag carrier and stopover sponsor for visas."
      }
    ],
    "practicalities": [
      "nol card covers metro, tram, bus and some water transport; keep the card for repeat trips.",
      "Alcohol is served only in licensed venues and public intoxication or disorderly behaviour is an offence.",
      "Check medication import rules; some common medicines are controlled substances in the UAE.",
      "Summer heat is dangerous at midday; plan outdoor activity for early morning or evening."
    ]
  },
  "ar": {
    "sources": [
      {
        "name": "Google Maps",
        "localName": "Google Maps",
        "kind": "maps",
        "language": "es",
        "note": "Maps, transit and restaurant listings."
      },
      {
        "name": "Mercado Pago Argentina",
        "localName": "Mercado Pago",
        "kind": "payments",
        "language": "es",
        "note": "Dominant local wallet and QR payment system."
      },
      {
        "name": "PedidosYa Argentina",
        "localName": "PedidosYa",
        "kind": "food",
        "language": "es",
        "note": "Food delivery platform."
      },
      {
        "name": "Guia Oleo",
        "localName": "Guia Oleo",
        "kind": "food",
        "language": "es",
        "note": "Long-standing local restaurant guide and reviews."
      },
      {
        "name": "SUBE",
        "localName": "Tarjeta SUBE",
        "kind": "transit",
        "language": "es",
        "note": "Rechargeable card for Subte, colectivos and trains; contactless bank cards expanding."
      },
      {
        "name": "Cabify Argentina",
        "localName": "Cabify",
        "kind": "transit",
        "language": "es",
        "note": "Ride-hailing alongside Uber and DiDi."
      }
    ],
    "practicalities": [
      "Exchange-rate, inflation and card-versus-cash conditions change frequently; verify current official rules close to travel.",
      "Unregistered SUBE cards have paid higher fares than registered cards or contactless bank cards; check current transit payment rules.",
      "Dinner starts late by many visitors' standards; restaurants fill late in the evening.",
      "WhatsApp runs bookings for restaurants, tours and small businesses."
    ]
  },
  "au": {
    "sources": [
      {
        "name": "Transport for NSW Trip Planner",
        "localName": "Transport for NSW",
        "kind": "transit",
        "language": "en",
        "note": "Official NSW public transport planner, Opal fares and service alerts for Sydney trains, metro, buses, light rail and ferries."
      },
      {
        "name": "Broadsheet Sydney",
        "localName": "Broadsheet Sydney",
        "kind": "food",
        "language": "en",
        "note": "Australian city guide covering Sydney restaurants, cafes, bars and openings, useful for neighbourhood food planning."
      },
      {
        "name": "Sydney.com",
        "localName": "Sydney.com",
        "kind": "search",
        "language": "en",
        "note": "Destination NSW's official visitor site for Sydney attractions, events and itineraries."
      },
      {
        "name": "Bureau of Meteorology",
        "localName": "Bureau of Meteorology (BOM)",
        "kind": "search",
        "language": "en",
        "note": "Official Australian weather forecasts, warnings for heat, storms, fire weather and flooding, and marine conditions."
      },
      {
        "name": "PayID",
        "localName": "PayID",
        "kind": "payments",
        "language": "en",
        "note": "Explains Australia's PayID bank-transfer addressing system; mainly resident-facing, but useful context for local payments."
      },
      {
        "name": "Qantas",
        "localName": "Qantas",
        "kind": "booking",
        "language": "en",
        "note": "Australian flag carrier for domestic and international flights, including Sydney hub connections."
      }
    ],
    "practicalities": [
      "Australia has strict biosecurity: declare food, plant material, animal products and dirty outdoor gear on arrival, and expect inspection or disposal of risk items.",
      "Driving is on the left, seatbelts are compulsory, and speed and mobile-phone enforcement is strict; in Sydney, Opal/contactless public transport usually beats CBD driving and parking.",
      "Tipping is not expected as a routine obligation, though rounding up or adding a tip for good table service is appreciated.",
      "Sun protection matters year-round: use sunscreen, a hat and shade, and swim only between the red-and-yellow flags at patrolled beaches.",
      "Tap water is safe to drink in Sydney and other major cities; carry a refillable bottle in hot weather."
    ]
  },
  "bd": {
    "sources": [
      {
        "kind": "payments",
        "language": "en/bn",
        "localName": "বিকাশ",
        "name": "bKash",
        "note": "Bangladesh's dominant mobile-money service for transfers, QR payments, and bills among residents."
      },
      {
        "kind": "transit",
        "language": "en/bn",
        "localName": "Pathao",
        "name": "Pathao Bangladesh",
        "note": "Ride-hailing for motorbikes and cars plus food and parcel delivery in Dhaka and other cities."
      },
      {
        "kind": "food",
        "language": "en/bn",
        "localName": "foodpanda",
        "name": "Foodpanda Bangladesh",
        "note": "Food and grocery delivery platform covering Dhaka's main restaurant districts."
      },
      {
        "kind": "search",
        "language": "en/bn",
        "localName": "Daraz",
        "name": "Daraz Bangladesh",
        "note": "E-commerce marketplace for everyday goods and price checks in Bangladesh."
      },
      {
        "kind": "booking",
        "language": "en/bn",
        "localName": "সহজ",
        "name": "Shohoz",
        "note": "Bangladeshi platform for bus, launch, and event ticketing plus ride services."
      },
      {
        "kind": "rail",
        "language": "en/bn",
        "localName": "বাংলাদেশ রেলওয়ে",
        "name": "Bangladesh Railway E-Ticket",
        "note": "Official online ticketing for Bangladesh Railway intercity trains."
      }
    ],
    "practicalities": [
      "Dhaka traffic is extreme; cluster activities by neighbourhood and allow far more travel time than map distance suggests.",
      "bKash and Nagad mobile money dominate local payments, but visitors generally rely on cash and cards in larger establishments.",
      "Book intercity trains through the official Bangladesh Railway e-ticket system and buses or launches via Shohoz where available.",
      "Monsoon waterlogging and hartals (strikes) can disrupt movement; check local news and PAGASA-style flood updates in season.",
      "Friday is the weekly holiday and many offices and some shops close or open late; plan official business accordingly."
    ]
  },
  "br": {
    "sources": [
      {
        "name": "Google Maps",
        "localName": "Google Maps",
        "kind": "maps",
        "language": "pt",
        "note": "Maps, transit and business listings."
      },
      {
        "name": "Waze",
        "localName": "Waze",
        "kind": "maps",
        "language": "pt",
        "note": "Driving navigation in major cities."
      },
      {
        "name": "iFood",
        "localName": "iFood",
        "kind": "food",
        "language": "pt",
        "note": "Dominant Brazilian food-delivery platform."
      },
      {
        "name": "99",
        "localName": "99",
        "kind": "transit",
        "language": "pt",
        "note": "Brazilian ride-hailing app alongside Uber."
      },
      {
        "name": "Banco Central do Brasil",
        "localName": "Banco Central / Pix",
        "kind": "payments",
        "language": "pt",
        "note": "Central bank behind Pix instant payments, which require a Brazilian account."
      },
      {
        "name": "RioCard Mais",
        "localName": "RioCard Mais",
        "kind": "transit",
        "language": "pt",
        "note": "Rio transit card for Metro, BRT, bus and VLT."
      }
    ],
    "practicalities": [
      "Pix requires a Brazilian bank account; visitors rely on cards and small real cash despite locals paying by Pix QR.",
      "Portuguese is the language of daily life; English is limited outside hotels and major tourist services.",
      "Carry minimal valuables and keep phones discreet on streets and beaches; robbery risk varies by neighbourhood and hour.",
      "Carnival, New Year and major football dates sharply raise lodging demand in Rio and other host cities."
    ]
  },
  "ca": {
    "sources": [
      {
        "name": "Google Maps",
        "localName": "Google Maps",
        "kind": "maps",
        "language": "en/fr",
        "note": "Maps and transit directions in most cities."
      },
      {
        "name": "TransLink",
        "localName": "TransLink",
        "kind": "transit",
        "language": "en",
        "note": "Metro Vancouver SkyTrain, bus and SeaBus authority."
      },
      {
        "name": "Compass Card",
        "localName": "Compass Card",
        "kind": "transit",
        "language": "en",
        "note": "Metro Vancouver fare card; contactless payment also accepted."
      },
      {
        "name": "Yelp Canada",
        "localName": "Yelp",
        "kind": "food",
        "language": "en/fr",
        "note": "Restaurant and local-business reviews."
      },
      {
        "name": "Interac",
        "localName": "Interac",
        "kind": "payments",
        "language": "en/fr",
        "note": "Domestic debit and e-Transfer network; visitors mainly use cards."
      },
      {
        "name": "SkipTheDishes",
        "localName": "SkipTheDishes",
        "kind": "food",
        "language": "en/fr",
        "note": "Canadian food-delivery platform."
      }
    ],
    "practicalities": [
      "French is an official language alongside English and predominates in Quebec; signage and services reflect province and city.",
      "Tipping is customary in hospitality and taxis, and sales taxes are added at checkout at rates varying by province.",
      "Winter conditions vary sharply by region; check road, ferry and avalanche conditions for mountain travel.",
      "Contactless payment is near-universal in cities; Interac e-Transfer requires a Canadian bank account."
    ]
  },
  "cl": {
    "sources": [
      {
        "name": "Google Maps",
        "localName": "Google Maps",
        "kind": "maps",
        "language": "es",
        "note": "Maps, Metro and bus directions."
      },
      {
        "name": "Metro de Santiago",
        "localName": "Metro de Santiago",
        "kind": "transit",
        "language": "es",
        "note": "Capital metro network information."
      },
      {
        "name": "Red Movilidad",
        "localName": "Red Movilidad",
        "kind": "transit",
        "language": "es",
        "note": "Santiago bus and integrated transit system using bip! card."
      },
      {
        "name": "Mercado Pago Chile",
        "localName": "Mercado Pago",
        "kind": "payments",
        "language": "es",
        "note": "Local wallet and QR payments."
      },
      {
        "name": "PedidosYa Chile",
        "localName": "PedidosYa",
        "kind": "food",
        "language": "es",
        "note": "Food delivery platform."
      },
      {
        "name": "Cabify Chile",
        "localName": "Cabify",
        "kind": "transit",
        "language": "es",
        "note": "Ride-hailing alongside Uber and DiDi."
      }
    ],
    "practicalities": [
      "Keep the PDI entry receipt issued on arrival; hotels may request it and it is needed on departure.",
      "Cards and contactless payment are widely accepted; cash helps for small market vendors.",
      "Winter smog in Santiago can affect air quality and Andes views; check conditions if sensitive.",
      "Chile is long and climatically varied; internal flights and long bus rides need separate seasonal planning."
    ]
  },
  "cn": {
    "sources": [
      {
        "kind": "maps",
        "language": "Chinese/English (limited)",
        "localName": "高德地图",
        "name": "Amap",
        "note": "Leading local map and navigation app with accurate POI, transit and driving data; the practical default in mainland China."
      },
      {
        "kind": "search",
        "language": "Chinese",
        "localName": "百度",
        "name": "Baidu Maps",
        "note": "Dominant search engine; Baidu Maps and Baidu Translate are also widely used locally."
      },
      {
        "kind": "food",
        "language": "Chinese",
        "localName": "大众点评",
        "name": "Dianping",
        "note": "Central restaurant and local-services review platform, integrated with Meituan deals and reservations."
      },
      {
        "kind": "social",
        "language": "Chinese",
        "localName": "小红书",
        "name": "Xiaohongshu",
        "note": "Lifestyle and travel-discovery platform that strongly influences where locals eat, shop and sightsee."
      },
      {
        "kind": "payments",
        "language": "Chinese/English",
        "localName": "支付宝",
        "name": "Alipay",
        "note": "Dominant payment app with visitor onboarding for foreign cards; also hosts transport QR codes and mini-programs."
      },
      {
        "kind": "rail",
        "language": "Chinese/English",
        "localName": "铁路12306",
        "name": "12306",
        "note": "Official high-speed and conventional train booking; passport-based booking is supported for foreigners."
      },
      {
        "kind": "booking",
        "language": "Chinese/English",
        "localName": "携程",
        "name": "Ctrip",
        "note": "Largest domestic online travel agency for hotels, flights and trains; its international arm is Trip.com."
      }
    ],
    "practicalities": [
      "Set up Alipay and/or WeChat Pay with a foreign card before arrival and test them early; cash is a fallback, not the default.",
      "Many foreign apps and websites are blocked or unreliable; download offline maps, translation packs and bookings before arrival and check current rules on connectivity tools.",
      "Major sights such as the Forbidden City require advance, passport-linked reservations and sell out; book as soon as sales open.",
      "Carry your passport (or a clear copy where accepted) for train stations, hotels and ID-checked sights.",
      "Use Amap for navigation and Dianping for restaurants; global map listings and reviews are sparse or outdated in mainland China."
    ]
  },
  "co": {
    "sources": [
      {
        "name": "Google Maps",
        "localName": "Google Maps",
        "kind": "maps",
        "language": "es",
        "note": "Maps, transit and business listings."
      },
      {
        "name": "Waze",
        "localName": "Waze",
        "kind": "maps",
        "language": "es",
        "note": "Driving navigation in major cities."
      },
      {
        "name": "Rappi Colombia",
        "localName": "Rappi",
        "kind": "food",
        "language": "es",
        "note": "Colombian-founded delivery platform for food, groceries and couriers."
      },
      {
        "name": "Nequi",
        "localName": "Nequi",
        "kind": "payments",
        "language": "es",
        "note": "Dominant local wallet tied to Colombian accounts and phone numbers."
      },
      {
        "name": "Daviplata",
        "localName": "Daviplata",
        "kind": "payments",
        "language": "es",
        "note": "Major local mobile wallet."
      },
      {
        "name": "TransMilenio",
        "localName": "TransMilenio",
        "kind": "transit",
        "language": "es",
        "note": "Bogota bus rapid transit; TuLlave card for TransMilenio and SITP."
      }
    ],
    "practicalities": [
      "Nequi and Daviplata require Colombian accounts; visitors rely on cards and peso cash.",
      "Keep phones discreet on streets and in transit; phone snatching is a leading visitor risk.",
      "Altitude in Bogota and other Andean cities affects exertion; pace arrival days.",
      "App-based transport is generally preferred over hailing taxis, especially at night and from airports."
    ]
  },
  "cr": {
    "sources": [
      {
        "name": "Waze",
        "localName": "Waze",
        "kind": "maps",
        "language": "es",
        "note": "House-standard driving app for traffic, closures and road hazards."
      },
      {
        "name": "Google Maps",
        "localName": "Google Maps",
        "kind": "maps",
        "language": "es",
        "note": "Maps and business listings; weaker than Waze for live road conditions."
      },
      {
        "name": "Uber Costa Rica",
        "localName": "Uber",
        "kind": "transit",
        "language": "es",
        "note": "Ride-hailing strongest in the greater San Jose area."
      },
      {
        "name": "DiDi Costa Rica",
        "localName": "DiDi",
        "kind": "transit",
        "language": "es",
        "note": "Ride-hailing alternative in the Central Valley."
      },
      {
        "name": "Banco Central de Costa Rica",
        "localName": "BCCR / SINPE",
        "kind": "payments",
        "language": "es/en",
        "note": "Central bank behind SINPE Movil transfers and SINPE-TP transit payment."
      },
      {
        "name": "Visit Costa Rica",
        "localName": "Visit Costa Rica",
        "kind": "search",
        "language": "es/en",
        "note": "Official tourism information."
      }
    ],
    "practicalities": [
      "SINPE Movil requires a Costa Rican bank account; visitors rely on cards and cash despite locals paying by phone transfer.",
      "Colones and U.S. dollars both circulate in tourism; confirm currency and rate before paying.",
      "Bus payment is in transition to contactless SINPE-TP; carry small colon notes and coins for buses that still take cash.",
      "Road conditions, river crossings and volcanic activity can change routes; check conditions before driving to coasts or volcanoes."
    ]
  },
  "cu": {
    "sources": [
      {
        "name": "ETECSA",
        "localName": "Empresa de Telecomunicaciones de Cuba",
        "kind": "search",
        "language": "es",
        "note": "State telecom provider for mobile data, SIM and Wi-Fi access."
      },
      {
        "name": "Cuba Travel",
        "localName": "Cuba Travel",
        "kind": "search",
        "language": "es/en",
        "note": "Official tourism portal; verify entry rules against consular sources."
      },
      {
        "name": "eVisaCuba",
        "localName": "eVisaCuba",
        "kind": "booking",
        "language": "es/en",
        "note": "Official eVisa channel replacing the paper tourist card; payment via consular channels."
      },
      {
        "name": "OsmAnd",
        "localName": "OsmAnd",
        "kind": "maps",
        "language": "en/es",
        "note": "Offline maps useful where connectivity is limited; download Cuba before arrival."
      },
      {
        "name": "Revolico",
        "localName": "Revolico",
        "kind": "social",
        "language": "es",
        "note": "Cuban classifieds site locals use; exercise caution with any transaction."
      }
    ],
    "practicalities": [
      "FLAGGED: legality depends on the traveller's own nationality and sanctions regime; some tourist travel is prohibited or restricted, so obtain authoritative advice first.",
      "Expect power, water, fuel, internet and supply shortages; download offline maps, documents and translations before arrival.",
      "Many foreign cards do not work and card acceptance is unreliable; lawful visitors need a cash and exchange plan under current official rules.",
      "Medical insurance valid in Cuba and the D'Viajeros arrival form are part of entry; keep printed and offline copies."
    ]
  },
  "eg": {
    "sources": [
      {
        "name": "Talabat Egypt",
        "localName": "طلبات",
        "kind": "food",
        "language": "Arabic / English",
        "note": "Major food and grocery delivery platform in Cairo and other cities."
      },
      {
        "name": "Careem Egypt",
        "localName": "كريم",
        "kind": "transit",
        "language": "Arabic / English",
        "note": "Ride-hailing and delivery super-app operating in Cairo."
      },
      {
        "name": "Egyptian National Railways",
        "localName": "السكك الحديدية المصرية",
        "kind": "rail",
        "language": "Arabic / English",
        "note": "State railway for Cairo-Alexandria, Luxor and Aswan trains; booking rules differ for foreigners."
      },
      {
        "name": "InstaPay Egypt",
        "localName": "إنستاباي",
        "kind": "payments",
        "language": "Arabic / English",
        "note": "Central-bank instant bank-transfer app used domestically; requires an Egyptian bank account."
      },
      {
        "name": "Elmenus",
        "localName": "المنيوز",
        "kind": "food",
        "language": "Arabic / English",
        "note": "Egyptian restaurant discovery and ordering platform."
      }
    ],
    "practicalities": [
      "Plugs are type C/F (220V); bring a euro-style adapter.",
      "Arabic is the official language; English is common in hotels and tourism, less so in taxis and markets.",
      "Baksheesh (small tips) is expected for many small services; keep small EGP notes.",
      "SIM purchase requires passport registration; buy at official operator shops or the airport.",
      "Driving is on the right, but Cairo traffic and pedestrian conditions make self-driving impractical for most visitors."
    ]
  },
  "et": {
    "sources": [
      {
        "name": "RIDE Ethiopia",
        "localName": "ራይድ",
        "kind": "transit",
        "language": "Amharic / English",
        "note": "Long-established Addis Ababa ride-hailing app with phone dispatch; cash birr payment standard."
      },
      {
        "name": "Feres Ethiopia",
        "localName": "ፈረስ",
        "kind": "transit",
        "language": "Amharic / English",
        "note": "Main local rival ride-hailing app in Addis Ababa with scheduled rides."
      },
      {
        "name": "Ethio telecom telebirr",
        "localName": "ቴሌብር",
        "kind": "payments",
        "language": "Amharic / English",
        "note": "State operator's mobile-money wallet, alongside Safaricom Ethiopia's M-Pesa."
      },
      {
        "name": "Ethiopian Airlines",
        "localName": "የኢትዮጵያ አየር መንገድ",
        "kind": "booking",
        "language": "Amharic / English",
        "note": "National carrier and Bole hub operator; domestic network to historic-circuit cities."
      },
      {
        "name": "Ethiopian Railways Corporation",
        "localName": "የኢትዮጵያ የባቡር ኮርፖሬሽን",
        "kind": "rail",
        "language": "Amharic / English",
        "note": "State railway corporation, including the Addis Ababa-Djibouti line; city light rail is separately operated."
      }
    ],
    "practicalities": [
      "Plugs are mainly type C/E/F (220V); Amharic is the federal working language; English is used in hotels, airlines and government-facing services.",
      "Addis Ababa sits around 2,355 m: take altitude seriously on arrival, especially before Entoto or onward highland travel.",
      "Ethiopia uses its own calendar and clock conventions in local contexts; confirm dates/times explicitly as Gregorian/international when booking.",
      "Cash birr in small notes is essential; foreign cards and mobile money have limited visitor usability.",
      "Coffee ceremony invitations are a core social ritual; fasting periods (Orthodox) shape restaurant menus on Wednesdays/Fridays and Lent."
    ]
  },
  "fj": {
    "sources": [
      {
        "name": "Tourism Fiji",
        "localName": "Tourism Fiji",
        "kind": "search",
        "language": "en",
        "note": "National tourism organisation's visitor information on regions, culture and activities across Fiji."
      },
      {
        "name": "Fiji Airways",
        "localName": "Fiji Airways",
        "kind": "booking",
        "language": "en",
        "note": "National carrier for international flights via Nadi and domestic connections including Suva/Nausori."
      },
      {
        "name": "Pacific Transport",
        "localName": "Pacific Transport",
        "kind": "transit",
        "language": "en",
        "note": "Fijian bus operator with Suva-based city and intercity services along Viti Levu's main roads."
      },
      {
        "name": "Sunbeam Transport",
        "localName": "Sunbeam Transport",
        "kind": "transit",
        "language": "en",
        "note": "Long-established Fijian coach operator linking Suva, Nadi and towns along the Queens and Kings Roads."
      },
      {
        "name": "Digicel Pacific",
        "localName": "Digicel Fiji",
        "kind": "payments",
        "language": "en",
        "note": "Mobile network and MyCash mobile-money services used for payments and transfers in Fiji."
      },
      {
        "name": "Fiji Immigration Department",
        "localName": "Fiji Immigration Department",
        "kind": "search",
        "language": "en",
        "note": "Official source for visitor permits, visa-required nationalities and entry requirements."
      }
    ],
    "practicalities": [
      "Sunday is widely observed as a day of rest and worship, so many smaller shops and services close or run reduced hours, especially outside Suva.",
      "Village visits follow protocol: dress modestly, remove hats and sunglasses where asked, and expect a sevusevu kava presentation arranged through your host or guide.",
      "Carry Fijian-dollar cash for markets, small eateries and rural travel; card acceptance drops sharply outside hotels and larger Suva businesses.",
      "City buses in Suva use the eTransport card rather than cash fares, so obtain and top up a card before relying on bus travel.",
      "In cyclone season (roughly November–April), monitor Fiji Meteorological Service warnings and keep inter-island plans flexible."
    ]
  },
  "fr": {
    "sources": [
      {
        "name": "SNCF Connect",
        "localName": "SNCF Connect",
        "kind": "rail",
        "language": "French",
        "note": "Official SNCF booking for TGV, Intercités and regional TER trains."
      },
      {
        "name": "RATP",
        "localName": "RATP",
        "kind": "transit",
        "language": "French",
        "note": "Paris Métro, RER, bus and tram operator information."
      },
      {
        "name": "TheFork France",
        "localName": "TheFork",
        "kind": "food",
        "language": "French",
        "note": "Restaurant reservations widely used across France."
      },
      {
        "name": "BlaBlaCar",
        "localName": "BlaBlaCar",
        "kind": "booking",
        "language": "French",
        "note": "French-founded carpooling and coach platform for intercity trips."
      },
      {
        "name": "Leboncoin",
        "localName": "Leboncoin",
        "kind": "search",
        "language": "French",
        "note": "Dominant French classifieds site for rentals, goods and services."
      }
    ],
    "practicalities": [
      "Navigo and contactless options have largely replaced paper Métro tickets; check which pass fits the trip length and zones.",
      "Many museums close one weekday (often Monday or Tuesday); verify before planning around a specific collection.",
      "Restaurant service is usually included in the bill; small additional rounding-up is customary for good service.",
      "Strike notices (grèves) can affect rail and transit at short notice; SNCF and RATP alerts are the authoritative check."
    ]
  },
  "gb": {
    "sources": [
      {
        "name": "Transport for London",
        "localName": "Transport for London",
        "kind": "transit",
        "language": "English",
        "note": "Official Tube, bus, Overground and fare information for London."
      },
      {
        "name": "National Rail",
        "localName": "National Rail",
        "kind": "rail",
        "language": "English",
        "note": "Official GB rail journey planner and live departure information."
      },
      {
        "name": "Trainline",
        "localName": "Trainline",
        "kind": "rail",
        "language": "English",
        "note": "Widely used rail and coach ticket booking platform."
      },
      {
        "name": "Deliveroo",
        "localName": "Deliveroo",
        "kind": "food",
        "language": "English",
        "note": "Restaurant and grocery delivery across UK cities."
      },
      {
        "name": "Citymapper",
        "localName": "Citymapper",
        "kind": "maps",
        "language": "English",
        "note": "Multimodal journey planning founded in London, strong on TfL detail."
      },
      {
        "name": "OpenTable UK",
        "localName": "OpenTable",
        "kind": "food",
        "language": "English",
        "note": "Restaurant reservations in London and other UK cities."
      }
    ],
    "practicalities": [
      "Contactless payment on TfL gives daily and weekly fare capping without buying a separate travelcard in most cases.",
      "Many national museums are free-entry but may use timed tickets at peak periods; book ahead in school holidays.",
      "Drive on the left; central London has a Congestion Charge zone and the wider ULEZ emissions zone.",
      "UK plugs are type G and mains voltage differs from continental Europe; bring the right adapter."
    ]
  },
  "gh": {
    "sources": [
      {
        "name": "Yango Ghana",
        "localName": "Yango",
        "kind": "transit",
        "language": "English",
        "note": "Ride-hailing widely used in Accra and Kumasi, competing with Bolt and Uber."
      },
      {
        "name": "MTN Ghana MoMo",
        "localName": "MoMo",
        "kind": "payments",
        "language": "English",
        "note": "Dominant mobile-money wallet for payments, transfers and bills."
      },
      {
        "name": "Glovo Ghana",
        "localName": "Glovo",
        "kind": "food",
        "language": "English",
        "note": "Food and grocery delivery in Accra alongside Bolt Food and Chowdeck."
      },
      {
        "name": "Jumia Ghana",
        "localName": "Jumia",
        "kind": "search",
        "language": "English",
        "note": "E-commerce marketplace for goods and groceries."
      },
      {
        "name": "Ghana Railway Development Authority",
        "localName": "GRDA",
        "kind": "rail",
        "language": "English",
        "note": "Railway authority; passenger services are limited (Accra-Tema and western line segments)."
      },
      {
        "name": "Tonaton",
        "localName": "Tonaton",
        "kind": "search",
        "language": "English",
        "note": "Ghanaian classifieds site for goods, vehicles and property."
      }
    ],
    "practicalities": [
      "Plugs are type G (230V); English is official and widely spoken, with Twi, Ga, Ewe and Hausa are common, Ga being indigenous to Accra.",
      "MTN MoMo is the default payment rail; visitors without it should carry cedi cash in small notes.",
      "SIM registration is tied to Ghana Card for residents, with passport-based options for visitors at official shops.",
      "Use the right hand for giving/receiving and greet before making requests.",
      "Greetings matter and periodic power cuts (dumsor) occur; hotels commonly run generators."
    ]
  },
  "id": {
    "sources": [
      {
        "kind": "transit",
        "language": "id/en",
        "localName": "Gojek",
        "name": "Gojek",
        "note": "Indonesian super-app for motorbike and car rides, food delivery, and GoPay payments."
      },
      {
        "kind": "transit",
        "language": "id/en",
        "localName": "Grab",
        "name": "Grab Indonesia",
        "note": "Ride-hailing and food-delivery app competing with Gojek across Indonesian cities."
      },
      {
        "kind": "payments",
        "language": "id/en",
        "localName": "OVO",
        "name": "OVO",
        "note": "Major Indonesian e-wallet for QRIS payments, transfers, and bills among residents."
      },
      {
        "kind": "payments",
        "language": "id/en",
        "localName": "DANA",
        "name": "DANA",
        "note": "Indonesian digital wallet used for QRIS payments and online transactions."
      },
      {
        "kind": "search",
        "language": "id/en",
        "localName": "Tokopedia",
        "name": "Tokopedia",
        "note": "Indonesian e-commerce marketplace for everyday goods and price checks."
      },
      {
        "kind": "booking",
        "language": "id/en",
        "localName": "Traveloka",
        "name": "Traveloka",
        "note": "Indonesian travel platform for flights, hotels, trains, and activities across the archipelago."
      },
      {
        "kind": "rail",
        "language": "id/en",
        "localName": "PT Kereta Api Indonesia",
        "name": "KAI (Kereta Api Indonesia)",
        "note": "Official state railway for long-distance and commuter train booking across Java and Sumatra."
      }
    ],
    "practicalities": [
      "QRIS QR payments and e-wallets (OVO, DANA, GoPay) dominate locally but generally need Indonesian accounts; keep cash and cards as the visitor base.",
      "Jakarta traffic is severe at peak hours; combine MRT, LRT, KRL, and TransJakarta with Gojek or Grab for last-mile trips.",
      "Book long-distance trains through KAI or Traveloka early for holiday periods, when Java routes sell out.",
      "Wet-season flooding affects low-lying districts; monitor BMKG warnings and keep airport transfers flexible.",
      "Foreign phones used with local SIMs for longer stays may need IMEI registration; check current rules before relying on a local number."
    ]
  },
  "in": {
    "sources": [
      {
        "kind": "rail",
        "language": "en/hi",
        "localName": "Indian Railway Catering and Tourism Corporation",
        "name": "IRCTC",
        "note": "Official Indian Railways booking platform for reserved long-distance trains, Tatkal quotas, and station information."
      },
      {
        "kind": "food",
        "language": "en/hi",
        "localName": "Zomato",
        "name": "Zomato",
        "note": "Restaurant discovery, menus, reviews, and food delivery across Indian cities."
      },
      {
        "kind": "food",
        "language": "en",
        "localName": "Swiggy",
        "name": "Swiggy",
        "note": "Food and grocery delivery platform widely used in Delhi, Mumbai, and other metros."
      },
      {
        "kind": "booking",
        "language": "en/hi",
        "localName": "MakeMyTrip",
        "name": "MakeMyTrip",
        "note": "Indian travel platform for domestic flights, hotels, trains, buses, and holiday packages."
      },
      {
        "kind": "payments",
        "language": "en/hi",
        "localName": "PhonePe",
        "name": "PhonePe",
        "note": "Major UPI payments app; useful context for India's QR-payment ecosystem, though visitor use needs an eligible account."
      },
      {
        "kind": "transit",
        "language": "en/hi",
        "localName": "redBus",
        "name": "redBus",
        "note": "Intercity bus booking platform covering state and private operators across India."
      },
      {
        "kind": "transit",
        "language": "en/hi",
        "localName": "Ola",
        "name": "Ola",
        "note": "Indian ride-hailing service for cabs and autos in major cities, alongside Uber and Rapido."
      }
    ],
    "practicalities": [
      "UPI QR payments are everywhere but generally require an Indian bank account or a supported visitor product; keep cards and cash as the dependable base.",
      "Book reserved trains on IRCTC well ahead for popular routes and festival periods; Tatkal last-minute quotas sell out fast.",
      "Use app cabs or prepaid airport taxis and insist on meter/app pricing for autos to avoid fare disputes.",
      "Winter fog in northern India and monsoon flooding in Mumbai can disrupt flights and trains; build buffer time into connections.",
      "Tap water is generally not drunk; use bottled or treated water and be selective with street-food hygiene."
    ]
  },
  "ir": {
    "sources": [
      {
        "name": "Snapp",
        "localName": "اسنپ",
        "kind": "transit",
        "language": "Persian",
        "note": "Dominant Iranian ride-hailing and delivery super-app."
      },
      {
        "name": "Divar",
        "localName": "دیوار",
        "kind": "search",
        "language": "Persian",
        "note": "Largest Iranian classifieds platform for goods and rentals."
      },
      {
        "name": "Digikala",
        "localName": "دیجی‌کالا",
        "kind": "search",
        "language": "Persian",
        "note": "Major Iranian e-commerce marketplace."
      },
      {
        "name": "Aparat",
        "localName": "آپارات",
        "kind": "social",
        "language": "Persian",
        "note": "Iranian video-sharing platform."
      },
      {
        "name": "Iran Air",
        "localName": "هما",
        "kind": "booking",
        "language": "Persian",
        "note": "Flag carrier; international network and payment channels are sanctions-constrained."
      },
      {
        "name": "RAJA Rail",
        "localName": "رجا",
        "kind": "rail",
        "language": "Persian",
        "note": "Passenger rail operator for intercity trains."
      }
    ],
    "practicalities": [
      "FLAGGED: foreign cards generally do not work; cash exchange, insurance and consular support must be verified before any travel.",
      "FLAGGED: many governments advise against travel; detention risk for some foreign and dual nationals is documented.",
      "Prices are quoted in tomans while notes are in rials (1 toman = 10 rials); confirm the unit before paying.",
      "Dress law including hijab requirements, alcohol prohibition and photography restrictions are strictly enforced."
    ]
  },
  "is": {
    "sources": [
      {
        "name": "Strætó",
        "localName": "Strætó",
        "kind": "transit",
        "language": "Icelandic",
        "note": "Capital-area and country bus operator with app ticketing."
      },
      {
        "name": "Road.is",
        "localName": "Vegagerðin",
        "kind": "maps",
        "language": "Icelandic",
        "note": "Official road conditions, closures and webcam information."
      },
      {
        "name": "SafeTravel.is",
        "localName": "SafeTravel.is",
        "kind": "search",
        "language": "English",
        "note": "Official travel-plan registration and safety alerts for Iceland."
      },
      {
        "name": "Guide to Iceland",
        "localName": "Guide to Iceland",
        "kind": "booking",
        "language": "English",
        "note": "Tours, rental cars and travel packages marketplace."
      },
      {
        "name": "Wolt",
        "localName": "Wolt",
        "kind": "food",
        "language": "English",
        "note": "Restaurant and grocery delivery in the capital area."
      }
    ],
    "practicalities": [
      "Check road.is and vedur.is before every drive; weather can close roads and cancel tours at short notice.",
      "Card payment is accepted almost everywhere, including rural fuel stations; cash is rarely needed.",
      "Tap water is safe and high quality; geothermal hot water smells of sulphur and is normal.",
      "Respect barriers at waterfalls, beaches and geothermal areas; several sites have fatal accident histories."
    ]
  },
  "it": {
    "sources": [
      {
        "name": "Trenitalia",
        "localName": "Trenitalia",
        "kind": "rail",
        "language": "Italian",
        "note": "State rail operator: Frecce high-speed, Intercity and regional trains."
      },
      {
        "name": "Italo",
        "localName": "Italo",
        "kind": "rail",
        "language": "Italian",
        "note": "Private high-speed rail operator on major intercity routes."
      },
      {
        "name": "ATAC Roma",
        "localName": "ATAC",
        "kind": "transit",
        "language": "Italian",
        "note": "Rome metro, tram and bus operator information."
      },
      {
        "name": "TheFork Italia",
        "localName": "TheFork",
        "kind": "food",
        "language": "Italian",
        "note": "Restaurant reservations across Italian cities."
      },
      {
        "name": "Glovo",
        "localName": "Glovo",
        "kind": "food",
        "language": "Italian",
        "note": "Food and grocery delivery operating in Rome and other cities."
      }
    ],
    "practicalities": [
      "Regional train tickets bought in stations may need validation before boarding; app tickets follow their own check-in rules.",
      "Major sights use timed, named tickets; buying only from official channels avoids invalid resale tickets.",
      "Many historic centres are ZTL limited-traffic zones; driving in without a permit leads to fines.",
      "Coperto (cover charge) on restaurant bills is normal in much of Italy and is not a tip."
    ]
  },
  "jp": {
    "sources": [
      {
        "kind": "maps",
        "language": "Japanese/English",
        "localName": "NAVITIME",
        "name": "NAVITIME",
        "note": "Local transit routing with detailed train, bus and walking directions; strong for complex rail journeys."
      },
      {
        "kind": "food",
        "language": "Japanese/English",
        "localName": "食べログ",
        "name": "Tabelog",
        "note": "Dominant restaurant review and reservation platform; ratings are strict, so mid-3 scores are often good."
      },
      {
        "kind": "search",
        "language": "Japanese",
        "localName": "Yahoo! JAPAN",
        "name": "Yahoo! JAPAN",
        "note": "Major local portal and search engine, useful for Japanese-language listings, weather and news."
      },
      {
        "kind": "social",
        "language": "Japanese/English",
        "localName": "LINE",
        "name": "LINE",
        "note": "Dominant messaging app; also used by businesses for bookings, coupons and customer contact."
      },
      {
        "kind": "rail",
        "language": "Japanese/English",
        "localName": "スマートEX",
        "name": "SmartEX",
        "note": "Official JR Central/West/Kyushu service for Tokaido, Sanyo and Kyushu shinkansen reservations."
      },
      {
        "kind": "payments",
        "language": "Japanese",
        "localName": "PayPay",
        "name": "PayPay",
        "note": "Leading QR-code payment app among locals; visitor use generally requires Japanese registration, so cards/cash/IC remain the visitor default."
      },
      {
        "kind": "booking",
        "language": "Japanese",
        "localName": "じゃらん",
        "name": "Jalan",
        "note": "Major domestic travel booking site for hotels, ryokan and activities, often with Japan-only inventory."
      }
    ],
    "practicalities": [
      "Get a mobile Suica or Pasmo (or a physical IC card) on arrival; it covers trains, subways, buses and small purchases nationwide in most cities.",
      "Cash is still useful: many small eateries, shrines and rural businesses are cash-only, and convenience-store ATMs reliably accept foreign cards.",
      "Trains stop around midnight in Tokyo; plan nightlife around last trains or budget for a taxi.",
      "Popular restaurants, museums and shinkansen seats in peak seasons book out; reserve through Tabelog, official sites or SmartEX in advance.",
      "Keep voices low on trains and avoid eating while walking in crowded areas; rubbish bins are scarce, so carry a small bag."
    ]
  },
  "ke": {
    "sources": [
      {
        "name": "Safaricom M-PESA",
        "localName": "M-PESA",
        "kind": "payments",
        "language": "English / Swahili",
        "note": "Dominant mobile-money system; till and paybill numbers used by businesses nationwide."
      },
      {
        "name": "Bolt Kenya",
        "localName": "Bolt",
        "kind": "transit",
        "language": "English",
        "note": "Ride-hailing in Nairobi and other cities, often cheaper than alternatives."
      },
      {
        "name": "Little Cab",
        "localName": "Little",
        "kind": "transit",
        "language": "English",
        "note": "Kenyan ride-hailing app, also offering shuttle and corporate services."
      },
      {
        "name": "Jumia Kenya",
        "localName": "Jumia",
        "kind": "search",
        "language": "English",
        "note": "E-commerce marketplace for goods and groceries in Nairobi."
      },
      {
        "name": "Kenya Railways",
        "localName": "Shirika la Reli la Kenya",
        "kind": "rail",
        "language": "English / Swahili",
        "note": "Operator of the Nairobi commuter rail and Madaraka Express SGR to Mombasa."
      },
      {
        "name": "Uber Eats Kenya",
        "localName": "Uber Eats",
        "kind": "food",
        "language": "English",
        "note": "Restaurant delivery in Nairobi alongside Glovo and Bolt Food."
      }
    ],
    "practicalities": [
      "Plugs are type G (240V, British-style three-pin).",
      "English and Swahili are official; English is widely spoken in Nairobi.",
      "Driving is on the left; Nairobi traffic and matatu behaviour make ride-hailing the practical default.",
      "A Safaricom SIM unlocks M-Pesa, but registration needs a passport and wallet limits apply to new lines.",
      "Plastic carrier bags are banned; pack reusable bags and avoid bringing single-use plastic bags."
    ]
  },
  "kg": {
    "sources": [
      {
        "kind": "maps",
        "language": "Kyrgyz/Russian/English",
        "localName": "2ГИС",
        "name": "2GIS",
        "note": "Best city maps for Bishkek and Osh, with building entrances, business listings and marshrutka routes offline."
      },
      {
        "kind": "transit",
        "language": "Kyrgyz/Russian/English",
        "localName": "Yandex Go",
        "name": "Yandex Go",
        "note": "Main taxi app in Bishkek, Osh and around Issyk-Kul, with upfront fares and cash or card payment."
      },
      {
        "kind": "food",
        "language": "Kyrgyz/Russian/English",
        "localName": "Namba",
        "name": "Namba",
        "note": "Local ecosystem covering Namba Taxi and Namba Food delivery in Bishkek."
      },
      {
        "kind": "payments",
        "language": "Kyrgyz/Russian/English",
        "localName": "MBANK",
        "name": "MBank",
        "note": "Dominant mobile-banking and QR-payment app (Bakai Bank); requires a Kyrgyz number/account, so visitors cannot normally use it."
      },
      {
        "kind": "payments",
        "language": "Kyrgyz/Russian",
        "localName": "O!Деньги",
        "name": "O!Dengi",
        "note": "Mobile wallet from operator O! (Nurtelecom), part of the national ELQR QR-payment system for locals."
      },
      {
        "kind": "food",
        "language": "Kyrgyz/Russian/English",
        "localName": "Glovo",
        "name": "Glovo Kyrgyzstan",
        "note": "Food and grocery delivery in Bishkek, alongside Namba Food and Yandex Eats."
      },
      {
        "kind": "search",
        "language": "Kyrgyz/Russian",
        "localName": "Lalafo",
        "name": "Lalafo",
        "note": "Major local classifieds platform for goods, rentals and services; a window into local prices."
      }
    ],
    "practicalities": [
      "Carry som cash: QR wallets such as MBank and O!Dengi are for locals with Kyrgyz accounts, and bazaars, homestays and shared taxis are cash-only.",
      "Download Bishkek and Osh in 2GIS plus offline mountain maps before travelling; signal disappears on high trails.",
      "Use Yandex Go or Namba Taxi in cities rather than negotiating with street or airport touts.",
      "Agree shared-taxi and driver prices in som before departure, and confirm what is included on multi-day mountain trips.",
      "Altitude, weather and road conditions govern mountain itineraries; build in buffer days and proper insurance."
    ]
  },
  "kp": {
    "sources": [
      {
        "kind": "search",
        "language": "Korean/English and others",
        "localName": "내나라",
        "name": "Naenara",
        "note": "Official DPRK portal; a state information source, not a booking or visitor-services platform, and often unreachable."
      },
      {
        "kind": "search",
        "language": "Korean/English and others",
        "localName": "조선중앙통신",
        "name": "KCNA (Korean Central News Agency)",
        "note": "State news agency; useful only as an official-position source, not for travel logistics."
      },
      {
        "kind": "search",
        "language": "Korean/English",
        "localName": "로동신문",
        "name": "Rodong Sinmun",
        "note": "Party newspaper and state media outlet; no visitor services."
      },
      {
        "kind": "booking",
        "language": "Korean/English",
        "localName": "고려항공",
        "name": "Air Koryo",
        "note": "State airline operating the limited international routes when they run; tickets are normally arranged through tour packages."
      },
      {
        "kind": "booking",
        "language": "English",
        "localName": "Koryo Tours",
        "name": "Koryo Tours",
        "note": "Long-standing specialist operator (based outside the DPRK) that publishes current access status; not a local platform."
      },
      {
        "kind": "booking",
        "language": "English",
        "localName": "Young Pioneer Tours",
        "name": "Young Pioneer Tours",
        "note": "Specialist operator (based outside the DPRK) publishing access-status updates; not a local platform."
      }
    ],
    "practicalities": [
      "There are no visitor apps, local maps, payment platforms or independent booking channels; access, if permitted at all, is only via approved guided tours.",
      "Assume no internet, no mobile data and no card payment; packages are prepaid and on-the-ground spending is foreign-currency cash.",
      "Check both DPRK admission rules for your nationality and your own government's travel ban/advisory before considering any trip.",
      "Strict rules govern photography, religious and political material, and behaviour at monuments; guides' instructions must be followed exactly.",
      "Consular assistance may be unavailable or severely limited; insurance and evacuation options are highly constrained."
    ]
  },
  "kr": {
    "sources": [
      {
        "kind": "maps",
        "language": "Korean/English",
        "localName": "네이버 지도",
        "name": "Naver Map",
        "note": "Leading local map with the most complete listings, reviews and transit detail; global maps are comparatively weak in Korea."
      },
      {
        "kind": "maps",
        "language": "Korean/English",
        "localName": "카카오맵",
        "name": "KakaoMap",
        "note": "Major alternative map app, well integrated with Kakao services and local business data."
      },
      {
        "kind": "search",
        "language": "Korean",
        "localName": "네이버",
        "name": "Naver",
        "note": "Dominant search portal; Naver blogs, cafes and place pages drive local restaurant and shopping discovery."
      },
      {
        "kind": "transit",
        "language": "Korean/English",
        "localName": "카카오 T",
        "name": "Kakao T",
        "note": "Main taxi-hailing app from Kakao Mobility; also covers parking, designated drivers and some intercity transport."
      },
      {
        "kind": "rail",
        "language": "Korean/English",
        "localName": "코레일",
        "name": "Korail (Let's Korail)",
        "note": "Official Korea Railroad booking for KTX high-speed and conventional trains."
      },
      {
        "kind": "food",
        "language": "Korean",
        "localName": "배달의민족",
        "name": "Baemin (Baedal Minjok)",
        "note": "Leading food-delivery app; ordering generally assumes a Korean phone number and payment method."
      },
      {
        "kind": "payments",
        "language": "Korean/English",
        "localName": "티머니",
        "name": "T-money",
        "note": "Standard transport stored-value card for subway, bus and taxis, also accepted in convenience stores."
      },
      {
        "name": "CatchTable",
        "localName": "캐치테이블",
        "kind": "food",
        "language": "ko",
        "note": "Restaurant reservations and waitlists, widely used for popular Seoul dining; Korean-first app/web."
      }
    ],
    "practicalities": [
      "Use Naver Map or KakaoMap rather than global maps for walking directions, bus arrivals and business hours.",
      "Buy and top up a T-money card at convenience stores or stations; it works on subways and buses nationwide.",
      "Card payment is near-universal, but local apps such as KakaoPay, Naver Pay and Baemin generally need Korean registration, so keep a physical card.",
      "KakaoTalk is how hotels, clinics and small businesses expect to communicate; install it before arrival.",
      "KTX trains on popular routes and holiday periods sell out; book on Korail as soon as sales open."
    ]
  },
  "kz": {
    "sources": [
      {
        "kind": "maps",
        "language": "Kazakh/Russian/English",
        "localName": "2ГИС",
        "name": "2GIS",
        "note": "Leading local map and directory with building entrances, opening hours and public-transport routes; works offline."
      },
      {
        "kind": "payments",
        "language": "Kazakh/Russian",
        "localName": "Kaspi.kz",
        "name": "Kaspi.kz",
        "note": "Dominant super-app for QR payments, transfers, shopping and travel; accounts generally require a Kazakh number and IIN."
      },
      {
        "kind": "transit",
        "language": "Kazakh/Russian/English",
        "localName": "Yandex Go",
        "name": "Yandex Go",
        "note": "Main ride-hailing app in Almaty, Astana and other cities, with upfront fares."
      },
      {
        "kind": "rail",
        "language": "Kazakh/Russian/English",
        "localName": "Қазақстан темір жолы",
        "name": "KTZ (Kazakhstan Temir Zholy) tickets",
        "note": "Official national railway ticket site (bilet.railways.kz) for Talgo and conventional long-distance trains."
      },
      {
        "kind": "food",
        "language": "Kazakh/Russian/English",
        "localName": "Wolt",
        "name": "Wolt Kazakhstan",
        "note": "Popular restaurant and grocery delivery in Almaty and Astana."
      },
      {
        "kind": "booking",
        "language": "Kazakh/Russian",
        "localName": "Chocotravel",
        "name": "Chocotravel",
        "note": "Local online travel agency for flights, hotels and tours."
      },
      {
        "kind": "search",
        "language": "Kazakh/Russian/English",
        "localName": "eGov.kz",
        "name": "eGov.kz",
        "note": "Official government services portal; reference point for entry, registration and public-service information."
      }
    ],
    "practicalities": [
      "Download 2GIS city data offline; it beats global maps for entrances, transit and local business detail.",
      "Kaspi QR codes are everywhere but Kaspi accounts are effectively closed to short-stay visitors; plan on Visa/Mastercard plus tenge cash.",
      "Use Yandex Go or inDrive for city rides and ignore airport touts; confirm the Almaty departure station (Almaty-1 vs Almaty-2) on train tickets.",
      "Mountain and canyon trips from Almaty need a hired car or tour and offline maps; signal is patchy outside the city.",
      "Winter air pollution and ice affect Almaty; seismic awareness is prudent given the city's earthquake zone."
    ]
  },
  "lk": {
    "sources": [
      {
        "kind": "transit",
        "language": "en/si/ta",
        "localName": "PickMe",
        "name": "PickMe",
        "note": "Sri Lanka's main ride-hailing app for cars, tuk-tuks, and delivery, with transparent pricing."
      },
      {
        "kind": "search",
        "language": "en/si/ta",
        "localName": "Daraz",
        "name": "Daraz Sri Lanka",
        "note": "E-commerce marketplace for everyday goods and price checks in Sri Lanka."
      },
      {
        "kind": "search",
        "language": "en/si/ta",
        "localName": "ikman.lk",
        "name": "ikman.lk",
        "note": "Sri Lanka's large classifieds site for vehicles, property, services, and second-hand goods."
      },
      {
        "kind": "search",
        "language": "en",
        "localName": "Kapruka",
        "name": "Kapruka",
        "note": "Sri Lankan e-commerce and gifting platform delivering island-wide."
      },
      {
        "kind": "search",
        "language": "en",
        "localName": "Sri Lanka Tourism Promotion Bureau",
        "name": "Sri Lanka Tourism",
        "note": "Official tourism authority site for destinations, events, and visitor information."
      },
      {
        "kind": "rail",
        "language": "en/si/ta",
        "localName": "ශ්‍රී ලංකා දුම්රිය දෙපාර්තමේන්තුව",
        "name": "Sri Lanka Railways",
        "note": "Official railway site for timetables and reserved-seat booking channels on hill-country and coastal lines."
      }
    ],
    "practicalities": [
      "Use PickMe or metered tuk-tuks to avoid fare negotiation, especially around Fort, Pettah, and the airport.",
      "Reserved seats on popular trains (Kandy, Ella, southern coast) sell out early; book through official channels as soon as dates are fixed.",
      "Cash in Sri Lankan rupees is needed for markets, small eateries, and tuk-tuks; cards work in hotels, malls, and larger restaurants.",
      "Ocean currents can be dangerous even at city beaches; swim only where local guidance and conditions allow.",
      "Dress modestly and remove shoes and hats at Buddhist temples; alcohol sales are restricted on Poya (full-moon) days."
    ]
  },
  "ma": {
    "sources": [
      {
        "name": "Glovo Morocco",
        "localName": "Glovo",
        "kind": "food",
        "language": "French / Arabic",
        "note": "Food, grocery and parcel delivery in Marrakech and other Moroccan cities."
      },
      {
        "name": "ONCF",
        "localName": "المكتب الوطني للسكك الحديدية",
        "kind": "rail",
        "language": "French / Arabic",
        "note": "National railway for Marrakech-Casablanca-Rabat-Tangier trains including Al Boraq high-speed services."
      },
      {
        "name": "inDrive Morocco",
        "localName": "inDrive",
        "kind": "transit",
        "language": "French / Arabic / English",
        "note": "Fare-negotiation ride-hailing widely used in Marrakech where Uber does not operate."
      },
      {
        "name": "Avito.ma",
        "localName": "Avito",
        "kind": "search",
        "language": "French / Arabic",
        "note": "Morocco's main classifieds site for goods, rentals and services."
      },
      {
        "name": "Jumia Morocco",
        "localName": "Jumia",
        "kind": "search",
        "language": "French / Arabic",
        "note": "E-commerce marketplace for electronics and household goods."
      }
    ],
    "practicalities": [
      "Plugs are type C/E (220V).",
      "French is widely used in business and tourism alongside Moroccan Arabic (Darija) and Tamazight; English is growing in tourist areas.",
      "Dirham is a closed currency: exchange inside Morocco, keep receipts for reconversion, and expect cash in souks and petit taxis.",
      "Haggling is normal in souks; agree taxi fares or insist on the meter before moving.",
      "Alcohol is available in licensed hotels/restaurants and shops, not in the medina generally; dress modestly outside resorts."
    ]
  },
  "mn": {
    "sources": [
      {
        "kind": "transit",
        "language": "Mongolian/English",
        "localName": "UBCab",
        "name": "UBCab",
        "note": "Main local ride-hailing app in Ulaanbaatar, dispatching registered taxis with in-app or cash payment."
      },
      {
        "kind": "payments",
        "language": "Mongolian/English",
        "localName": "QPay",
        "name": "QPay",
        "note": "Dominant QR-payment standard in shops and restaurants; full use generally requires a Mongolian bank account."
      },
      {
        "kind": "payments",
        "language": "Mongolian/English",
        "localName": "SocialPay",
        "name": "SocialPay",
        "note": "Golomt Bank's wallet and QR-payment app, widely accepted alongside QPay for locals."
      },
      {
        "kind": "payments",
        "language": "Mongolian/English",
        "localName": "Хаан Банк",
        "name": "Khan Bank",
        "note": "Largest retail bank; its app and ATMs are ubiquitous, though accounts are for residents."
      },
      {
        "kind": "booking",
        "language": "Mongolian/English",
        "localName": "e-Mongolia",
        "name": "e-Mongolia",
        "note": "Government digital-services platform; useful reference for official procedures and some visitor-facing services."
      },
      {
        "kind": "rail",
        "language": "Mongolian",
        "localName": "Монголын төмөр зам",
        "name": "Mongolian Railways (MTZ)",
        "note": "National railway operator for the Trans-Mongolian line and domestic services."
      },
      {
        "kind": "booking",
        "language": "Mongolian/English",
        "localName": "Tapatrip",
        "name": "Tapatrip",
        "note": "Local online travel agency for flights, hotels and tours within Mongolia."
      }
    ],
    "practicalities": [
      "Carry tögrög cash in small notes: QPay/SocialPay QR codes are everywhere but generally need a local bank account.",
      "Use UBCab or another ride-hailing app in Ulaanbaatar rather than negotiating with unmarked street taxis.",
      "Download offline maps before leaving the capital; mobile coverage thins quickly on countryside routes.",
      "Book countryside tours through licensed operators with a written itinerary, vehicle and driver details, and clear inclusions.",
      "Winter visitors need serious cold-weather clothing and should expect severe air pollution in the capital."
    ]
  },
  "mx": {
    "sources": [
      {
        "name": "Google Maps",
        "localName": "Google Maps",
        "kind": "maps",
        "language": "es",
        "note": "Maps, transit and business listings; download offline areas for dead zones."
      },
      {
        "name": "Waze",
        "localName": "Waze",
        "kind": "maps",
        "language": "es",
        "note": "Crowd-sourced driving navigation, strong for traffic and hazards."
      },
      {
        "name": "Uber Mexico",
        "localName": "Uber",
        "kind": "transit",
        "language": "es",
        "note": "Ride-hailing in major cities; confirm plate and driver before boarding."
      },
      {
        "name": "DiDi Mexico",
        "localName": "DiDi",
        "kind": "transit",
        "language": "es",
        "note": "Ride-hailing competitor in many cities."
      },
      {
        "name": "Rappi Mexico",
        "localName": "Rappi",
        "kind": "food",
        "language": "es",
        "note": "Food, grocery and courier delivery."
      },
      {
        "name": "OpenTable Mexico",
        "localName": "OpenTable",
        "kind": "food",
        "language": "es",
        "note": "Restaurant reservations in major dining cities."
      }
    ],
    "practicalities": [
      "Cash in small peso denominations remains essential for markets, street food and small transport despite wide card acceptance.",
      "WhatsApp is how many restaurants, tours and small businesses confirm bookings; keep mobile data active.",
      "Altitude in Mexico City and other highland cities affects exertion and alcohol tolerance; pace the first days.",
      "Use app-based or official taxis, especially at airports and at night, and agree or confirm fares in advance where no meter or app price applies."
    ]
  },
  "ng": {
    "sources": [
      {
        "name": "Chowdeck",
        "localName": "Chowdeck",
        "kind": "food",
        "language": "English",
        "note": "Nigerian food and grocery delivery platform founded in Lagos, operating in major cities."
      },
      {
        "name": "OPay Nigeria",
        "localName": "OPay",
        "kind": "payments",
        "language": "English",
        "note": "Widely used wallet for transfers, bills and agent cash-in/out across Nigeria."
      },
      {
        "name": "Bolt Nigeria",
        "localName": "Bolt",
        "kind": "transit",
        "language": "English",
        "note": "Major ride-hailing platform in Lagos and other Nigerian cities."
      },
      {
        "name": "inDrive Nigeria",
        "localName": "inDrive",
        "kind": "transit",
        "language": "English",
        "note": "Fare-negotiation ride-hailing widely used in Lagos."
      },
      {
        "name": "Jumia Nigeria",
        "localName": "Jumia",
        "kind": "search",
        "language": "English",
        "note": "E-commerce marketplace for goods, groceries and food in Lagos."
      },
      {
        "name": "Nigerian Railway Corporation",
        "localName": "Nigerian Railway Corporation",
        "kind": "rail",
        "language": "English",
        "note": "State railway; Lagos-Ibadan standard-gauge and Lagos rail services operate with cashless ticketing in Lagos."
      }
    ],
    "practicalities": [
      "Plugs are type G (230V); English is official, with Nigerian Pidgin, Yoruba, Igbo and Hausa are widely spoken, Yoruba predominating in Lagos.",
      "Local SIM registration requires a National Identity Number (NIN), a barrier for short-term visitors; plan roaming/eSIM or host-assisted connectivity.",
      "Bank transfer and wallet payments (OPay, PalmPay) dominate; foreign cards have limited acceptance, so arrange a local payment route.",
      "Lagos regulated transport (BRT, Blue/Red Line rail, ferries) uses the Cowry card rather than cash.",
      "Power supply is unreliable; generator/inverter backup is a standard feature of formal hotels and apartments."
    ]
  },
  "np": {
    "sources": [
      {
        "kind": "payments",
        "language": "en/ne",
        "localName": "eSewa",
        "name": "eSewa",
        "note": "Nepal's leading digital wallet for QR payments, bills, and transfers among residents."
      },
      {
        "kind": "payments",
        "language": "en/ne",
        "localName": "Khalti",
        "name": "Khalti",
        "note": "Digital wallet and payment gateway used for QR payments, ticketing, and bills."
      },
      {
        "kind": "transit",
        "language": "en/ne",
        "localName": "Pathao",
        "name": "Pathao Nepal",
        "note": "Ride-hailing for motorbikes and cars plus food delivery in Kathmandu and other cities."
      },
      {
        "kind": "food",
        "language": "en",
        "localName": "Foodmandu",
        "name": "Foodmandu",
        "note": "Kathmandu food-delivery platform listing local and international restaurants."
      },
      {
        "kind": "search",
        "language": "en/ne",
        "localName": "Daraz",
        "name": "Daraz Nepal",
        "note": "E-commerce marketplace useful for prices and availability of gear and everyday goods in Nepal."
      },
      {
        "kind": "booking",
        "language": "en",
        "localName": "Buddha Air",
        "name": "Buddha Air",
        "note": "Major domestic carrier for Pokhara, Lukla-region, and other internal routes plus mountain flights."
      },
      {
        "kind": "booking",
        "language": "en",
        "localName": "Yeti Airlines",
        "name": "Yeti Airlines",
        "note": "Domestic airline serving trunk and remote routes from Kathmandu."
      }
    ],
    "practicalities": [
      "Cash in Nepalese rupees remains essential outside hotels and larger restaurants; eSewa and Khalti QR payments mainly serve residents with local accounts.",
      "Domestic mountain flights are weather-dependent and frequently delayed or cancelled; keep buffer days before international departures.",
      "Trekking in regulated areas requires permits and, for many routes, licensed guides; verify current rules before committing.",
      "Kathmandu traffic and air pollution are significant; use Pathao or negotiated taxis and consider a mask in winter.",
      "Power cuts and variable lodge Wi-Fi are normal outside the capital; carry a power bank for trekking regions."
    ]
  },
  "nz": {
    "sources": [
      {
        "name": "Auckland Transport",
        "localName": "Auckland Transport",
        "kind": "transit",
        "language": "en",
        "note": "Official Auckland buses, trains, ferries, AT HOP fares and service alerts."
      },
      {
        "name": "Bookme",
        "localName": "Bookme",
        "kind": "booking",
        "language": "en",
        "note": "New Zealand activities and attractions booking platform with discounted same-day and advance deals."
      },
      {
        "name": "First Table",
        "localName": "First Table",
        "kind": "food",
        "language": "en",
        "note": "Restaurant booking platform offering discounted early sittings at participating New Zealand restaurants."
      },
      {
        "name": "Great Journeys New Zealand",
        "localName": "Great Journeys New Zealand",
        "kind": "rail",
        "language": "en",
        "note": "KiwiRail's scenic long-distance trains and Interislander ferries, including the Northern Explorer from Auckland."
      },
      {
        "name": "Neighbourly",
        "localName": "Neighbourly",
        "kind": "social",
        "language": "en",
        "note": "New Zealand neighbourhood community platform, useful for local notices and suburb-level context."
      },
      {
        "name": "EFTPOS NZ",
        "localName": "EFTPOS NZ",
        "kind": "payments",
        "language": "en",
        "note": "Explains New Zealand's domestic EFTPOS debit system, still widely used alongside contactless cards."
      },
      {
        "name": "Aucklandnz.com",
        "localName": "Aucklandnz.com",
        "kind": "search",
        "language": "en",
        "note": "Official Auckland visitor site for attractions, events and island day trips."
      }
    ],
    "practicalities": [
      "New Zealand biosecurity is among the world's strictest: declare all food, plant and animal products and outdoor equipment, and clean hiking boots before arrival.",
      "Driving is on the left and roads outside cities can be narrow, winding and single-lane-bridge country; allow more time than distances suggest.",
      "Respect Māori cultural protocols: do not climb on or sit on significant sites, follow signage at volcanic cones and marae, and ask before photographing people or ceremonies.",
      "UV levels are high even when cool or cloudy; use sunscreen and cover up for harbour, beach and alpine days.",
      "Tipping is not customary, though it is accepted for exceptional service; prices generally include GST."
    ]
  },
  "om": {
    "sources": [
      {
        "name": "Mwasalat",
        "localName": "مواصلات",
        "kind": "transit",
        "language": "Arabic",
        "note": "National transport company running Muscat buses and ferries."
      },
      {
        "name": "Oman Air",
        "localName": "الطيران العماني",
        "kind": "booking",
        "language": "Arabic",
        "note": "Flag carrier based at Muscat International Airport."
      },
      {
        "name": "Talabat Oman",
        "localName": "طلبات عُمان",
        "kind": "food",
        "language": "Arabic",
        "note": "Food and grocery delivery in Muscat and other cities."
      },
      {
        "name": "OpenSooq Oman",
        "localName": "السوق المفتوح",
        "kind": "search",
        "language": "Arabic",
        "note": "Classifieds for property, cars and goods in Oman."
      },
      {
        "name": "Thawani",
        "localName": "ثواني",
        "kind": "payments",
        "language": "Arabic",
        "note": "Omani mobile payments platform."
      }
    ],
    "practicalities": [
      "Districts are spread out; budget taxi or rental-car time between Mutrah, Qurum and the airport area.",
      "Mosque visits require modest dress and set visitor hours; non-Muslim entry is limited to designated times.",
      "Wadis can flood after rain even under clear local skies; check conditions before entering.",
      "Alcohol is available only in licensed hotels and venues; public drinking is an offence."
    ]
  },
  "pa": {
    "sources": [
      {
        "name": "Google Maps",
        "localName": "Google Maps",
        "kind": "maps",
        "language": "es",
        "note": "Maps and business listings in the capital and main corridors."
      },
      {
        "name": "Waze",
        "localName": "Waze",
        "kind": "maps",
        "language": "es",
        "note": "Driving navigation for heavy capital traffic."
      },
      {
        "name": "Metro de Panama",
        "localName": "Metro de Panama",
        "kind": "transit",
        "language": "es",
        "note": "Capital metro lines including the airport link."
      },
      {
        "name": "MiBus",
        "localName": "MiBus",
        "kind": "transit",
        "language": "es",
        "note": "Capital bus network using a rechargeable card."
      },
      {
        "name": "Yappy",
        "localName": "Yappy",
        "kind": "payments",
        "language": "es",
        "note": "Dominant local phone-payment app tied to Panamanian bank accounts."
      },
      {
        "name": "Visit Panama",
        "localName": "Visit Panama",
        "kind": "search",
        "language": "es/en",
        "note": "Official tourism information."
      }
    ],
    "practicalities": [
      "Panama uses U.S. dollars with balboa coins; cards work widely in the capital, cash helps elsewhere.",
      "Yappy requires a local bank account; visitors should not expect to pay small vendors by phone transfer.",
      "Heat, humidity and rainy-season flooding shape walking and driving; plan outdoor sightseeing early or late.",
      "Airport, canal and Casco Viejo trips cross heavy traffic; allow generous transfer time."
    ]
  },
  "pe": {
    "sources": [
      {
        "name": "Google Maps",
        "localName": "Google Maps",
        "kind": "maps",
        "language": "es",
        "note": "Maps, transit and business listings."
      },
      {
        "name": "Waze",
        "localName": "Waze",
        "kind": "maps",
        "language": "es",
        "note": "Driving navigation in Lima traffic."
      },
      {
        "name": "Rappi Peru",
        "localName": "Rappi",
        "kind": "food",
        "language": "es",
        "note": "Food and grocery delivery."
      },
      {
        "name": "PedidosYa Peru",
        "localName": "PedidosYa",
        "kind": "food",
        "language": "es",
        "note": "Food delivery platform."
      },
      {
        "name": "Yape",
        "localName": "Yape",
        "kind": "payments",
        "language": "es",
        "note": "Ubiquitous local phone-payment app tied to Peruvian accounts."
      },
      {
        "name": "Plin",
        "localName": "Plin",
        "kind": "payments",
        "language": "es",
        "note": "Interbank phone-payment system locals use alongside Yape."
      }
    ],
    "practicalities": [
      "Yape and Plin require Peruvian accounts; visitors rely on cards and sol cash from bank ATMs.",
      "Use app-based or hotel-arranged transport rather than hailing taxis, especially at night.",
      "Lima's garua mist makes coastal months grey and cool despite the desert setting; pack layers.",
      "Book celebrated restaurants well ahead; markets and menu del dia lunches need no reservation."
    ]
  },
  "ph": {
    "sources": [
      {
        "kind": "payments",
        "language": "en/fil",
        "localName": "GCash",
        "name": "GCash",
        "note": "The Philippines' dominant e-wallet for QR payments, transfers, and bills among residents."
      },
      {
        "kind": "payments",
        "language": "en/fil",
        "localName": "Maya",
        "name": "Maya",
        "note": "Digital bank and e-wallet competing with GCash for QR payments and online purchases."
      },
      {
        "kind": "transit",
        "language": "en/fil",
        "localName": "Grab",
        "name": "Grab Philippines",
        "note": "Main ride-hailing and food-delivery app in Metro Manila and major cities."
      },
      {
        "kind": "transit",
        "language": "en/fil",
        "localName": "Angkas",
        "name": "Angkas",
        "note": "Motorbike taxi platform useful for beating Metro Manila traffic on short trips."
      },
      {
        "kind": "search",
        "language": "en/fil",
        "localName": "Shopee",
        "name": "Shopee Philippines",
        "note": "E-commerce marketplace widely used for everyday goods and price checks."
      },
      {
        "kind": "food",
        "language": "en/fil",
        "localName": "foodpanda",
        "name": "Foodpanda Philippines",
        "note": "Food and grocery delivery platform covering Metro Manila restaurant districts."
      }
    ],
    "practicalities": [
      "GCash and Maya QR payments dominate locally but generally need a Philippine-registered account; carry cash and cards as the visitor base.",
      "Metro Manila traffic is severe and NAIA terminals are separate; allow generous buffers for flights and cross-city trips.",
      "Typhoon season brings flooding and cancellations; monitor PAGASA bulletins and keep island connections flexible.",
      "Use Grab or Angkas rather than unmetered street taxis, and keep valuables discreet in crowds.",
      "Complete eTravel registration before arrival and confirm visa-exemption length with the Bureau of Immigration."
    ]
  },
  "ru": {
    "sources": [
      {
        "name": "Yandex Maps",
        "localName": "Яндекс Карты",
        "kind": "maps",
        "language": "Russian",
        "note": "Dominant local maps, transit and business listings platform."
      },
      {
        "name": "Yandex Go",
        "localName": "Яндекс Go",
        "kind": "transit",
        "language": "Russian",
        "note": "Ride-hailing and delivery super-app; foreign payment methods may fail."
      },
      {
        "name": "Russian Railways (RZD)",
        "localName": "РЖД",
        "kind": "rail",
        "language": "Russian",
        "note": "State rail operator for long-distance and suburban trains."
      },
      {
        "name": "Avito",
        "localName": "Авито",
        "kind": "search",
        "language": "Russian",
        "note": "Largest Russian classifieds platform for goods, rentals and services."
      },
      {
        "name": "VK",
        "localName": "VK",
        "kind": "social",
        "language": "Russian",
        "note": "Major Russian social network and media platform."
      },
      {
        "name": "Sberbank",
        "localName": "Сбербанк",
        "kind": "payments",
        "language": "Russian",
        "note": "Largest Russian bank; Mir cards and SberPay dominate local payments."
      }
    ],
    "practicalities": [
      "FLAGGED: foreign-issued cards generally do not work; payment, insurance and consular support must be verified before any travel.",
      "FLAGGED: many governments advise against travel; check current advisories, exit routings and detention-risk guidance.",
      "Foreign guests face registration requirements through hotels or hosts within set deadlines.",
      "Many international websites and services are blocked or degraded; local platforms such as Yandex and VK substitute."
    ]
  },
  "sa": {
    "sources": [
      {
        "name": "Saudi Arabia Railways",
        "localName": "الخطوط الحديدية السعودية",
        "kind": "rail",
        "language": "Arabic",
        "note": "Operator of Riyadh–Dammam and Haramain high-speed services."
      },
      {
        "name": "Royal Commission for Riyadh City",
        "localName": "الهيئة الملكية لمدينة الرياض",
        "kind": "transit",
        "language": "Arabic",
        "note": "Authority behind Riyadh Metro and bus network information."
      },
      {
        "name": "HungerStation",
        "localName": "هنقرستيشن",
        "kind": "food",
        "language": "Arabic",
        "note": "Saudi-founded food and grocery delivery platform."
      },
      {
        "name": "Jahez",
        "localName": "جاهز",
        "kind": "food",
        "language": "Arabic",
        "note": "Saudi food-delivery platform operating nationwide."
      },
      {
        "name": "STC Pay",
        "localName": "STC Pay",
        "kind": "payments",
        "language": "Arabic",
        "note": "Widely used Saudi digital wallet and payments app."
      },
      {
        "name": "Haraj",
        "localName": "حراج",
        "kind": "search",
        "language": "Arabic",
        "note": "Popular Saudi classifieds for cars, property and goods."
      }
    ],
    "practicalities": [
      "Tourist eVisa, visa-on-arrival and Umrah permissions are distinct categories; confirm which applies before booking.",
      "Alcohol is prohibited nationwide, including importation, with severe penalties.",
      "Dress and public-behaviour norms are conservative; photography of people and government sites needs care.",
      "Riyadh distances are long and summer heat extreme; metro coverage helps on main corridors but ride-hailing remains default."
    ]
  },
  "sg": {
    "sources": [
      {
        "kind": "transit",
        "language": "en",
        "localName": "Grab",
        "name": "Grab Singapore",
        "note": "Dominant ride-hailing, food-delivery, and payments super-app in Singapore."
      },
      {
        "kind": "transit",
        "language": "en",
        "localName": "EZ-Link",
        "name": "EZ-Link",
        "note": "Stored-value card system for MRT, LRT, and bus fares, alongside contactless bank-card payment."
      },
      {
        "kind": "payments",
        "language": "en",
        "localName": "DBS",
        "name": "DBS Bank (PayNow)",
        "note": "Major local bank; PayNow is Singapore's instant bank-transfer system for residents."
      },
      {
        "kind": "food",
        "language": "en",
        "localName": "Burpple",
        "name": "Burpple",
        "note": "Singapore food-discovery platform with hawker, cafe, and restaurant reviews and deals."
      },
      {
        "kind": "search",
        "language": "en",
        "localName": "Carousell",
        "name": "Carousell Singapore",
        "note": "Singapore-founded marketplace for second-hand goods, rentals, and services."
      },
      {
        "kind": "booking",
        "language": "en",
        "localName": "SISTIC",
        "name": "SISTIC",
        "note": "Ticketing platform for concerts, theatre, attractions, and events in Singapore."
      }
    ],
    "practicalities": [
      "Contactless bank cards and mobile wallets work on MRT and buses, so a separate transit card is optional for most visitors.",
      "Hawker centres are the best-value eating in the city; bring small cash for stalls that do not take cards or QR.",
      "Strict laws cover littering, smoking zones, jaywalking enforcement areas, and drug offences; penalties are severe and enforced.",
      "Heat, humidity, and sudden storms shape the day; plan indoor breaks and carry water and rain cover.",
      "Complete the SG Arrival Card before arrival and confirm visa requirements with the ICA in advance."
    ]
  },
  "th": {
    "sources": [
      {
        "kind": "transit",
        "language": "en/th",
        "localName": "Grab",
        "name": "Grab Thailand",
        "note": "Main ride-hailing and food-delivery app in Bangkok and major Thai cities."
      },
      {
        "kind": "food",
        "language": "th/en",
        "localName": "วงใน",
        "name": "Wongnai",
        "note": "Thailand's leading restaurant review and discovery platform, integrated with LINE MAN delivery."
      },
      {
        "kind": "payments",
        "language": "en/th",
        "localName": "ธนาคารแห่งประเทศไทย",
        "name": "Bank of Thailand (PromptPay)",
        "note": "Central bank information on PromptPay and Thailand's QR payment ecosystem."
      },
      {
        "kind": "booking",
        "language": "en/th",
        "localName": "Agoda",
        "name": "Agoda",
        "note": "Bangkok-founded hotel and travel booking platform strong across Thailand and Asia."
      },
      {
        "kind": "booking",
        "language": "en/th",
        "localName": "12Go",
        "name": "12Go",
        "note": "Aggregator for Thai trains, buses, ferries, and transfers, useful for island and intercity routes."
      },
      {
        "kind": "transit",
        "language": "en/th",
        "localName": "รถไฟฟ้าบีทีเอส",
        "name": "BTS Skytrain",
        "note": "Official BTS site for Skytrain lines, stations, fares, and service notices in Bangkok."
      }
    ],
    "practicalities": [
      "PromptPay QR payments require a Thai bank account for most uses; visitors should carry cash for street food and markets alongside cards.",
      "Insist on taxi meters or use Grab, and agree tuk-tuk fares before departure to avoid inflated prices.",
      "Temples require covered shoulders and knees and shoes removed; royal and religious imagery must be treated respectfully.",
      "BTS and MRT use separate ticketing ecosystems historically, so check current card and contactless acceptance before relying on one card.",
      "Monsoon downpours can flood streets quickly; use elevated rail where possible and allow extra time for airport transfers."
    ]
  },
  "tr": {
    "sources": [
      {
        "name": "Turkish Airlines",
        "localName": "Türk Hava Yolları",
        "kind": "booking",
        "language": "Turkish",
        "note": "Flag carrier with extensive domestic and international network via Istanbul."
      },
      {
        "name": "TCDD Taşımacılık",
        "localName": "TCDD Taşımacılık",
        "kind": "rail",
        "language": "Turkish",
        "note": "State rail operator including high-speed YHT services."
      },
      {
        "name": "İETT",
        "localName": "İETT",
        "kind": "transit",
        "language": "Turkish",
        "note": "Istanbul bus operator and public transport information."
      },
      {
        "name": "Yemeksepeti",
        "localName": "Yemeksepeti",
        "kind": "food",
        "language": "Turkish",
        "note": "Long-established Turkish food-delivery platform."
      },
      {
        "name": "Getir",
        "localName": "Getir",
        "kind": "food",
        "language": "Turkish",
        "note": "Turkish-founded rapid grocery and food delivery app."
      },
      {
        "name": "Sahibinden",
        "localName": "Sahibinden.com",
        "kind": "search",
        "language": "Turkish",
        "note": "Dominant Turkish classifieds for property, cars and goods."
      }
    ],
    "practicalities": [
      "Istanbulkart is the practical way to pay across metro, tram, ferry and bus, including transfer discounts.",
      "High inflation means lira prices change quickly; check current prices rather than relying on older guides.",
      "Museum and site entry pricing often differs for foreign visitors; official channels list current categories.",
      "Use metered or app-booked taxis in Istanbul and confirm the route; airport taxis have regulated fare structures."
    ]
  },
  "tw": {
    "sources": [
      {
        "kind": "transit",
        "language": "Chinese/English",
        "localName": "台北捷運",
        "name": "Taipei Metro",
        "note": "Official MRT operator site and app ecosystem for routes, fares and service notices in greater Taipei."
      },
      {
        "kind": "rail",
        "language": "Chinese/English",
        "localName": "台灣高鐵",
        "name": "Taiwan High Speed Rail (THSR)",
        "note": "Official high-speed rail booking for the west-coast corridor between Taipei and Zuoying (Kaohsiung)."
      },
      {
        "kind": "rail",
        "language": "Chinese/English",
        "localName": "臺鐵",
        "name": "Taiwan Railways",
        "note": "Official conventional-rail booking, essential for east-coast and round-island routes."
      },
      {
        "kind": "payments",
        "language": "Chinese/English",
        "localName": "悠遊卡",
        "name": "EasyCard",
        "note": "Stored-value card for MRT, buses, YouBike and small purchases; the default visitor transit card."
      },
      {
        "kind": "social",
        "language": "Chinese",
        "localName": "Dcard",
        "name": "Dcard",
        "note": "Major anonymous forum popular with younger users; useful for current local food and travel chatter."
      },
      {
        "kind": "social",
        "language": "Chinese",
        "localName": "批踢踢",
        "name": "PTT",
        "note": "Long-running bulletin-board system with active local boards for food, travel and events."
      },
      {
        "kind": "food",
        "language": "Chinese/English",
        "localName": "foodpanda",
        "name": "foodpanda Taiwan",
        "note": "Major food-delivery platform alongside Uber Eats; useful for night-market and restaurant delivery."
      }
    ],
    "practicalities": [
      "Carry cash in small notes for night markets, temples and small eateries; cards are for malls, chains and hotels.",
      "An EasyCard covers MRT, buses and YouBike; register it if you plan to use bike-share.",
      "LINE is the default messaging and business-contact app; many small businesses take bookings through it.",
      "Summer and early autumn bring typhoons: keep rail and coastal plans flexible and follow Central Weather Administration alerts.",
      "Book THSR and east-coast Taiwan Railways trains early for weekends and holidays, when seats sell out."
    ]
  },
  "us": {
    "sources": [
      {
        "name": "Google Maps",
        "localName": "Google Maps",
        "kind": "maps",
        "language": "en",
        "note": "Default maps, transit directions and business listings."
      },
      {
        "name": "Yelp",
        "localName": "Yelp",
        "kind": "food",
        "language": "en",
        "note": "Restaurant and local-business reviews, strong in major cities."
      },
      {
        "name": "Resy",
        "localName": "Resy",
        "kind": "food",
        "language": "en",
        "note": "Restaurant reservations in major dining cities."
      },
      {
        "name": "MTA",
        "localName": "Metropolitan Transportation Authority",
        "kind": "transit",
        "language": "en",
        "note": "New York subway, bus and commuter-rail information; OMNY is tap-to-pay."
      },
      {
        "name": "Venmo",
        "localName": "Venmo",
        "kind": "payments",
        "language": "en",
        "note": "Peer-to-peer payments locals use for splitting bills; visitors usually rely on cards."
      },
      {
        "name": "Reddit",
        "localName": "Reddit",
        "kind": "social",
        "language": "en",
        "note": "City subreddits for local advice; verify claims against official sources."
      }
    ],
    "practicalities": [
      "Tipping is customary in restaurants, bars, taxis and personal services; check whether a service charge is already included.",
      "Contactless cards and phone wallets work almost everywhere, including transit in major cities; carry small cash for markets and tips.",
      "Sales tax is added at checkout and varies by state and city, so shelf prices are not final prices.",
      "Distances and transit quality vary enormously by city; check the specific metro system rather than assuming national coverage."
    ]
  },
  "uz": {
    "sources": [
      {
        "kind": "maps",
        "language": "Uzbek/Russian/English",
        "localName": "Яндекс Карты",
        "name": "Yandex Maps",
        "note": "Strong local map detail for Tashkent and other cities, including public-transport routes."
      },
      {
        "kind": "transit",
        "language": "Uzbek/Russian/English",
        "localName": "Yandex Go",
        "name": "Yandex Go",
        "note": "Main ride-hailing app across Uzbekistan, with upfront fares and cash or card payment."
      },
      {
        "kind": "social",
        "language": "Uzbek/Russian/English",
        "localName": "Telegram",
        "name": "Telegram",
        "note": "Dominant messaging and channel platform; hotels, drivers and small businesses commonly operate through it."
      },
      {
        "kind": "payments",
        "language": "Uzbek/Russian/English",
        "localName": "Click",
        "name": "Click",
        "note": "Major local payment app built around Uzbek bank cards (Uzcard/Humo); limited use for short-stay visitors."
      },
      {
        "kind": "payments",
        "language": "Uzbek/Russian/English",
        "localName": "Payme",
        "name": "Payme",
        "note": "Major local payment platform for bills, transfers and merchant payments; requires local cards/verification."
      },
      {
        "kind": "rail",
        "language": "Uzbek/Russian/English",
        "localName": "O'zbekiston temir yo'llari",
        "name": "Uzbekistan Railways",
        "note": "Official railway; Afrosiyob and other trains are sold via its e-ticket site (eticket.railway.uz) and app."
      },
      {
        "kind": "food",
        "language": "Uzbek/Russian",
        "localName": "Uzum",
        "name": "Uzum",
        "note": "Local e-commerce and fintech ecosystem; Uzum Tezkor handles food and grocery delivery in major cities."
      }
    ],
    "practicalities": [
      "Install Yandex Go and Telegram before arrival; together they handle most taxis, hotel contact and driver coordination.",
      "Carry so'm cash for bazaars, cash taxis and smaller cities; Click and Payme generally require Uzbek bank cards.",
      "Book Afrosiyob high-speed trains on the official railway site/app as soon as sales open in peak season.",
      "Hotels normally handle guest registration; keep accommodation receipts and a passport copy with you.",
      "Use only official exchange channels and app-based or clearly metered taxis to avoid common scams."
    ]
  },
  "vn": {
    "sources": [
      {
        "kind": "transit",
        "language": "vi/en",
        "localName": "Grab",
        "name": "Grab Vietnam",
        "note": "Main ride-hailing and food-delivery app in Hanoi, Ho Chi Minh City, and other cities."
      },
      {
        "kind": "payments",
        "language": "vi/en",
        "localName": "MoMo",
        "name": "MoMo",
        "note": "Vietnam's leading e-wallet for QR payments, bills, and transfers among residents."
      },
      {
        "kind": "social",
        "language": "vi",
        "localName": "Zalo",
        "name": "Zalo",
        "note": "Vietnam's dominant messaging and social platform, also used by businesses and services."
      },
      {
        "kind": "search",
        "language": "vi/en",
        "localName": "Shopee",
        "name": "Shopee Vietnam",
        "note": "E-commerce marketplace widely used for everyday goods and price checks in Vietnam."
      },
      {
        "kind": "booking",
        "language": "vi/en",
        "localName": "VeXeRe",
        "name": "VeXeRe",
        "note": "Vietnamese platform for intercity bus, train, and transfer booking."
      },
      {
        "kind": "food",
        "language": "vi",
        "localName": "Foody",
        "name": "Foody",
        "note": "Restaurant discovery and review platform covering Hanoi and other Vietnamese cities."
      }
    ],
    "practicalities": [
      "Cash in dong remains essential for street food and markets; MoMo, ZaloPay, and VietQR mainly serve residents with local accounts.",
      "Use Grab or reputable taxi firms and confirm the fare or meter to avoid disputes, especially at airports and stations.",
      "Crossing streets means walking slowly and predictably through motorbike flow; pavements are often parking, not walkways.",
      "Book intercity buses and trains via VeXeRe or official railway channels, and keep buffer time in typhoon season.",
      "E-visa entry points and stay lengths are specific; confirm them with Vietnam's Immigration Department before booking."
    ]
  },
  "za": {
    "sources": [
      {
        "name": "Mr D",
        "localName": "Mr D",
        "kind": "food",
        "language": "English",
        "note": "South African food delivery platform (formerly Mr D Food) in Cape Town and other cities."
      },
      {
        "name": "Gautrain",
        "localName": "Gautrain",
        "kind": "rail",
        "language": "English",
        "note": "Rapid rail in Gauteng (Johannesburg-Pretoria-airport); no equivalent in Cape Town, where Metrorail/MyCiTi serve local routes."
      },
      {
        "name": "Takealot",
        "localName": "Takealot",
        "kind": "search",
        "language": "English",
        "note": "South Africa's largest general e-commerce retailer."
      },
      {
        "name": "SnapScan",
        "localName": "SnapScan",
        "kind": "payments",
        "language": "English",
        "note": "QR-code payment app used by cafes, markets and small businesses."
      },
      {
        "name": "Bolt South Africa",
        "localName": "Bolt",
        "kind": "transit",
        "language": "English",
        "note": "Ride-hailing alongside Uber in Cape Town and other metros."
      },
      {
        "name": "Uber Eats South Africa",
        "localName": "Uber Eats",
        "kind": "food",
        "language": "English",
        "note": "Restaurant delivery widely used in Cape Town."
      }
    ],
    "practicalities": [
      "Plugs are type M (large three-pin) and newer type N; many hotels provide multi-adapters, but bring a type M adapter.",
      "English is the main business/tourism language; Afrikaans and isiXhosa are widely spoken in the Western Cape.",
      "Driving is on the left; an International Driving Permit is advisable with a foreign licence for rentals.",
      "Load shedding rotates power cuts by area and stage; check schedules and keep devices charged.",
      "Tipping around 10% in restaurants and small amounts for parking attendants (car guards) is customary."
    ]
  }
}
