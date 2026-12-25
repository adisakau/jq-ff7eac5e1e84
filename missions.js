// Japan Quest itinerary (updated 25 Dec 2026). ✅ = checked against official 2026-27 notices; ⚠️ = usual pattern.
const DAYS=[
 {
  "id": "e0",
  "title": "Thu 31 Dec · Arrive → Ginza",
  "intro": "Land Narita T2 18:05 (UO646). Stay: Hotel Musse Ginza Meitetsu (31 Dec–4 Jan).",
  "stops": [
   {
    "name": "🚆 Transfer: Narita T2 → Ginza",
    "q": "Narita Airport Terminal 2 Station",
    "t": "18:05",
    "mins": 90,
    "how": "1. Immigration + customs: show your Visit Japan Web QR codes (one each).<br>2. Turn on the Docomo SIM now (not in Hong Kong).<br>3. <b>Out before ~19:05?</b> Go down to the station (B1) → Keisei <b>Access Express 19:18</b>, direct to <b>Higashi-ginza</b> (~75 min). Check the screen says Higashi-ginza / Asakusa Line.<br>4. <b>Later or tired?</b> Limousine Bus counter in arrivals → <b>20:40</b> bus to the Courtyard Ginza stop (¥3,100–3,600). Buy on the day, not ahead.",
    "see": "Get some yen at an airport ATM (7-Bank) while you wait.",
    "tips": "Limousine bus allow ~2 h with traffic.",
    "ph": "narita",
    "lat": 35.7732,
    "lng": 140.38721,
    "r": 400,
    "kind": "move"
   },
   {
    "name": "🏨 Hotel Musse Ginza Meitetsu",
    "q": "Hotel Musse Ginza Meitetsu",
    "t": "~21:00",
    "mins": 20,
    "how": "Higashi-ginza station or Courtyard Ginza bus stop → short walk (use the Walk button).",
    "see": "Check-in until 24:00. Pay ~HK$59 tax at the desk. Breakfast included every morning.",
    "tips": "",
    "ph": "hotel",
    "lat": 35.66787,
    "lng": 139.76356,
    "r": 100,
    "kind": "move"
   },
   {
    "name": "🔔 Tsukiji Hongwanji – New Year bell (optional)",
    "q": "Tsukiji Hongwanji",
    "t": "21:00–23:00",
    "mins": 40,
    "how": "Walk ~10 min east from the hotel.",
    "see": "Indian-style Buddhist temple. On New Year's Eve <b>anyone can ring the temple bell, 21:00–23:00</b>, free. Organ concert 22:00.",
    "tips": "✅ Confirmed by the temple's 2026-27 notice.",
    "ph": "tsukijihongwanji",
    "lat": 35.6666,
    "lng": 139.77213,
    "r": 100,
    "kind": "spot"
   }
  ],
  "side": [
   {
    "name": "Sushi Zanmai Tsukiji (main store, 24 h)",
    "q": "Sushi Zanmai Honten Tsukiji",
    "note": "✅ open 24 h, no booking"
   }
  ]
 },
 {
  "id": "e1",
  "title": "Fri 1 Jan · Meiji Jingu, Omotesando, Shibuya",
  "intro": "New Year's Day – most museums closed, so today is shrine, park and architecture outdoors. Shibuya Sky is closed today.",
  "stops": [
   {
    "name": "⛩️ Meiji Jingu (first shrine visit)",
    "q": "Meiji Jingu",
    "t": "08:00",
    "mins": 120,
    "how": "Ginza Line from Ginza → <b>Omotesando</b> (~15 min), change to Chiyoda Line 1 stop → <b>Meiji-jingumae</b>. Or walk 15 min from Omotesando. Enter by the south gate next to JR Harajuku.",
    "see": "Huge wooden torii gate, forest path, wall of sake barrels, main hall. New Year crowds – go early and expect a queue at the main hall.",
    "tips": "✅ Open from midnight to 18:30 on 1 Jan. Inner garden 8:00–16:30.",
    "ph": "meiji",
    "lat": 35.67611,
    "lng": 139.69917,
    "r": 250,
    "kind": "spot"
   },
   {
    "name": "🌳 Yoyogi Park",
    "q": "Yoyogi Park",
    "t": "10:30",
    "mins": 40,
    "how": "Next door – walk ~10 min from the shrine.",
    "see": "Quiet winter walk, fountain, big lawns.",
    "tips": "",
    "ph": "yoyogi",
    "lat": 35.67141,
    "lng": 139.69517,
    "r": 300,
    "kind": "spot"
   },
   {
    "name": "🏛️ Omotesando architecture walk",
    "q": "Omotesando Hills",
    "t": "11:30",
    "mins": 90,
    "how": "Walk from Harajuku crossing down Omotesando avenue towards Aoyama.",
    "see": "Look for, in order: <b>Tokyu Plaza Harajuku</b> mirrored entrance (at the Jingumae crossing) → <b>Omotesando Hills</b> (Tadao Ando) → <b>Tod's</b> (Toyo Ito, tree-branch concrete) → <b>Dior</b> (SANAA) → <b>Prada Aoyama</b> (glass bubble building, a side street at the end). Shops mostly closed today – that's fine, it's the buildings.",
    "tips": "",
    "ph": "omotesando",
    "lat": 35.66721,
    "lng": 139.7089,
    "r": 300,
    "kind": "spot"
   },
   {
    "name": "🚦 Shibuya Crossing (dusk)",
    "q": "Shibuya Scramble Crossing",
    "t": "16:00",
    "mins": 45,
    "how": "Ginza Line 1 stop Omotesando → Shibuya, or walk ~20 min.",
    "see": "The famous scramble. Watch from above inside the station area, then cross it yourselves. Hachiko statue is beside it.",
    "tips": "Back to the hotel: Ginza Line Shibuya → Ginza, direct.",
    "ph": "shibuyacross",
    "lat": 35.6595,
    "lng": 139.7005,
    "r": 150,
    "kind": "spot"
   }
  ],
  "side": [
   {
    "name": "Ichiran ramen Shibuya",
    "q": "Ichiran Shibuya",
    "note": ""
   },
   {
    "name": "Uobei Shibuya (touch-screen sushi)",
    "q": "Uobei Shibuya Dogenzaka",
    "note": ""
   },
   {
    "name": "Genki Sushi Shibuya",
    "q": "Genki Sushi Shibuya",
    "note": ""
   }
  ]
 },
 {
  "id": "e2",
  "title": "Sat 2 Jan · Ueno, Nezu, Yanaka, Asakusa",
  "intro": "Ginza Line from Ginza → Ueno direct (~12 min). Finish in Asakusa and ride the same line straight back.",
  "stops": [
   {
    "name": "🏯 Tokyo National Museum",
    "q": "Tokyo National Museum",
    "t": "09:30",
    "mins": 150,
    "how": "From Ueno station walk ~10 min through Ueno Park.",
    "see": "Japan's oldest and biggest museum. Main hall (Japanese art: samurai armour, screens, kimono), then the <b>Gallery of Horyuji Treasures</b> – a calm modern building by Yoshio Taniguchi with a reflecting pool. Ticket ¥1,000.",
    "tips": "✅ Open 2 Jan, 9:30–20:00.",
    "ph": "tnm",
    "lat": 35.7189,
    "lng": 139.7764,
    "r": 200,
    "kind": "spot"
   },
   {
    "name": "🌙 Kiyomizu Kannon-do",
    "q": "Kiyomizu Kannon-do Ueno",
    "t": "12:15",
    "mins": 20,
    "how": "Walk ~10 min inside Ueno Park.",
    "see": "Red temple on a platform. Look for the round 'moon pine' – frame Benten-do through it.",
    "tips": "✅ 9:00–17:00.",
    "ph": "kiyomizu",
    "lat": 35.71273,
    "lng": 139.77353,
    "r": 100,
    "kind": "spot"
   },
   {
    "name": "🪷 Shinobazu Pond & Bentendo",
    "q": "Shinobazu Pond Bentendo",
    "t": "12:40",
    "mins": 30,
    "how": "Down the steps from Kiyomizu.",
    "see": "Octagonal temple on an island in the pond.",
    "tips": "✅ 9:00–17:00. Lunch nearby (see side quests).",
    "ph": "benten",
    "lat": 35.71214,
    "lng": 139.77115,
    "r": 150,
    "kind": "spot"
   },
   {
    "name": "⛩️ Nezu Shrine – red torii tunnel",
    "q": "Nezu Shrine",
    "t": "14:30",
    "mins": 45,
    "how": "Walk ~15–20 min west from the pond (or Chiyoda Line to Nezu).",
    "see": "Tunnel of small red torii gates on the hillside, a beautiful lacquered gate and main hall (Important Cultural Property).",
    "tips": "✅ Gates close 17:00 – be here by 15:00.",
    "ph": "nezu",
    "lat": 35.71997,
    "lng": 139.76066,
    "r": 150,
    "kind": "spot"
   },
   {
    "name": "🏘️ Yanaka & Yuyake Dandan (sunset)",
    "q": "Yuyake Dandan",
    "t": "16:00",
    "mins": 60,
    "how": "Walk ~20 min north through Yanaka, or Chiyoda Line 1 stop Nezu → Sendagi.",
    "see": "Old wooden streets, small temples, Yanaka Cemetery. Be at the <b>Yuyake Dandan</b> steps for sunset (~16:40), looking down Yanaka Ginza.",
    "tips": "Then walk to Nippori station (~3 min).",
    "ph": "yuyake",
    "lat": 35.72765,
    "lng": 139.76717,
    "r": 150,
    "kind": "spot"
   },
   {
    "name": "🏮 Senso-ji lit up",
    "q": "Senso-ji",
    "t": "17:30",
    "mins": 75,
    "how": "From Nippori: JR Yamanote to Ueno → Ginza Line to <b>Asakusa</b> (~25 min).",
    "see": "Kaminarimon gate with the giant lantern, Nakamise street, Hozomon gate and five-storey pagoda – all lit after dark.",
    "tips": "✅ Lights from sunset to 23:00. Main hall closes 19:30 – go there first.",
    "ph": "sensoji",
    "lat": 35.71472,
    "lng": 139.79675,
    "r": 200,
    "kind": "spot"
   },
   {
    "name": "🌉 Sumida River – Skytree view",
    "q": "Azumabashi Bridge",
    "t": "19:00",
    "mins": 20,
    "how": "Walk 5 min east from Kaminarimon.",
    "see": "From Azumabashi bridge: Skytree lit up, and the Asahi building with the gold 'flame'.",
    "tips": "",
    "ph": "azumabashi",
    "lat": 35.71011,
    "lng": 139.79893,
    "r": 150,
    "kind": "spot"
   }
  ],
  "side": [
   {
    "name": "Conveyor sushi near Ueno station (lunch)",
    "q": "conveyor belt sushi near Ueno Station",
    "note": ""
   },
   {
    "name": "Ootoya set meals Ueno (lunch)",
    "q": "Ootoya Ueno",
    "note": ""
   },
   {
    "name": "Kura Sushi Asakusa ROX (dinner)",
    "q": "Kura Sushi Asakusa ROX",
    "note": "✅ 10:20–23:00"
   }
  ]
 },
 {
  "id": "e3",
  "title": "Sun 3 Jan · Zojoji, Mori Art, Ginza, Marunouchi",
  "intro": "Morning Tokyo Tower area, afternoon back in Ginza on foot, sunset over Tokyo Station.",
  "stops": [
   {
    "name": "🗼 Zojoji Temple + Tokyo Tower",
    "q": "Zojoji Temple",
    "t": "09:00",
    "mins": 60,
    "how": "From Higashi-ginza: Toei Asakusa Line 2 stops → <b>Daimon</b> (~5 min), walk ~5 min.",
    "see": "Big temple hall with Tokyo Tower right behind – the classic photo is from the courtyard. Rows of small Jizo statues with red caps behind the hall.",
    "tips": "✅ Main hall 6:00–17:30. The big main gate passage is closed until 17:00 today – follow the side route.",
    "ph": "zojoji",
    "lat": 35.65748,
    "lng": 139.74838,
    "r": 150,
    "kind": "spot"
   },
   {
    "name": "🎨 Mori Art Museum + Tokyo City View",
    "q": "Mori Art Museum",
    "t": "10:30",
    "mins": 150,
    "how": "Toei Oedo Line Akabanebashi → Roppongi (2 stops), or walk ~25 min past Tokyo Tower.",
    "see": "Exhibition: <b>Mariko Mori</b> (31 Oct 2026 – 28 Mar 2027). Same ticket gives the 52F city view with Tokyo Tower.",
    "tips": "✅ Open 10:00–22:00. Buy a timed ticket online. Alternative: Suntory Museum of Art (Lotus Sutra Buddhist art, 10:00–18:00).",
    "ph": "mori",
    "lat": 35.66029,
    "lng": 139.72958,
    "r": 200,
    "kind": "spot"
   },
   {
    "name": "🧊 Maison Hermès (glass blocks)",
    "q": "Maison Hermes Ginza",
    "t": "14:00",
    "mins": 40,
    "how": "Hibiya Line Roppongi → <b>Ginza</b> direct (~10 min).",
    "see": "Renzo Piano's glass-block building – glows at dusk. Free art gallery 'Le Forum' on 8F: Ann Veronica Janssens exhibition.",
    "tips": "✅ 11:00–19:00.",
    "ph": "hermes",
    "lat": 35.67196,
    "lng": 139.76339,
    "r": 100,
    "kind": "spot"
   },
   {
    "name": "🎭 Kabukiza Theatre",
    "q": "Kabukiza",
    "t": "14:50",
    "mins": 15,
    "how": "Walk ~5 min.",
    "see": "Traditional theatre facade (outside view).",
    "tips": "",
    "ph": "kabukiza",
    "lat": 35.66966,
    "lng": 139.76811,
    "r": 100,
    "kind": "spot"
   },
   {
    "name": "🌿 GINZA SIX rooftop garden",
    "q": "GINZA SIX",
    "t": "15:10",
    "mins": 30,
    "how": "Walk ~5 min. Lift to the top floor.",
    "see": "Free rooftop garden with Ginza views.",
    "tips": "✅ 7:00–23:00.",
    "ph": "ginzasix",
    "lat": 35.66953,
    "lng": 139.76405,
    "r": 100,
    "kind": "spot"
   },
   {
    "name": "🚢 Tokyo International Forum",
    "q": "Tokyo International Forum",
    "t": "15:50",
    "mins": 30,
    "how": "Walk ~10 min north to Yurakucho.",
    "see": "Glass hall shaped like a ship's hull – look up from the ground floor. Free.",
    "tips": "⚠️ Usually open daily; no 2026-27 notice found.",
    "ph": "tif",
    "lat": 35.67679,
    "lng": 139.76354,
    "r": 100,
    "kind": "spot"
   },
   {
    "name": "🌇 KITTE rooftop garden – sunset",
    "q": "KITTE Marunouchi",
    "t": "16:30",
    "mins": 45,
    "how": "Walk ~5 min.",
    "see": "6F garden looking straight down on the red-brick <b>Tokyo Station</b> as its lights come on.",
    "tips": "✅ 11:00–20:00.",
    "ph": "kitte",
    "lat": 35.67986,
    "lng": 139.76478,
    "r": 100,
    "kind": "spot"
   },
   {
    "name": "🌉 Nijubashi Bridge",
    "q": "Nijubashi Bridge Imperial Palace",
    "t": "17:30",
    "mins": 30,
    "how": "Walk ~15 min west along Gyoko-dori.",
    "see": "The Imperial Palace bridge with the moat and a watchtower.",
    "tips": "✅ Outer garden open 24 h. Back: walk ~25 min, or Marunouchi Line Tokyo → Ginza.",
    "ph": "nijubashi",
    "lat": 35.68022,
    "lng": 139.7536,
    "r": 200,
    "kind": "spot"
   }
  ],
  "side": [
   {
    "name": "Roppongi Hills restaurants (lunch)",
    "q": "Roppongi Hills restaurants",
    "note": ""
   },
   {
    "name": "Sushi Zanmai Ginza (dinner)",
    "q": "Sushi Zanmai Ginza",
    "note": ""
   },
   {
    "name": "Ootoya Ginza (dinner)",
    "q": "Ootoya Ginza",
    "note": ""
   }
  ]
 },
 {
  "id": "e4",
  "title": "Mon 4 Jan · Hamarikyu → Kawaguchiko",
  "intro": "Garden after breakfast, then bus to Fuji. Stay: Fuji Lake Hotel (4–6 Jan), dinner + breakfast included.",
  "stops": [
   {
    "name": "🍵 Hamarikyu Gardens",
    "q": "Hamarikyu Gardens",
    "t": "09:00",
    "mins": 60,
    "how": "Walk ~15–20 min from the hotel.",
    "see": "Tea house on a tidal pond with the Shiodome towers behind – old and new in one photo. 300-year-old pine.",
    "tips": "⚠️ 9:00–17:00 (closed only 29 Dec–1 Jan; no 2026-27 notice). Back to the hotel by 10:10, check out by 11:00.",
    "ph": "hamarikyu",
    "lat": 35.66018,
    "lng": 139.76382,
    "r": 300,
    "kind": "spot"
   },
   {
    "name": "🚌 Transfer: Tokyo Station → Kawaguchiko",
    "q": "Tokyo Station Yaesu South Exit highway bus stop",
    "t": "10:50",
    "mins": 130,
    "how": "1. Taxi from the hotel (~10 min) to <b>Tokyo Station Yaesu South Exit highway bus stop</b>.<br>2. Fujikyu bus <b>11:10 → Kawaguchiko Station 13:17</b> (backup 12:10 → 14:17). Usually platform 8 – check the signs.<br>3. Show the web ticket in the browser (screenshots not accepted). Suitcases go under the bus.",
    "see": "Book on Fujiyama Connect / JapanBusOnline. ¥2,300 each.",
    "tips": "There are two Tokyo Station bus points – yours is Yaesu SOUTH.",
    "ph": "",
    "lat": 35.6797,
    "lng": 139.76828,
    "r": 200,
    "kind": "move"
   },
   {
    "name": "🚉 Kawaguchiko Station",
    "q": "Kawaguchiko Station",
    "t": "13:17",
    "mins": 20,
    "how": "Bus arrives here.",
    "see": "Call the hotel <b>0555-72-2209</b> for the free shuttle (10:00–17:00) and leave your bags (check-in from 15:00). Ask the desk to <b>book a taxi for 6 Jan ~8:15</b>.",
    "tips": "",
    "ph": "kawaguchikostn",
    "lat": 35.49835,
    "lng": 138.76861,
    "r": 200,
    "kind": "move"
   },
   {
    "name": "👘 Itchiku Kubota Art Museum",
    "q": "Itchiku Kubota Art Museum",
    "t": "14:30",
    "mins": 75,
    "how": "Red Line sightseeing bus from Kawaguchiko Station (check the time at the bus stop).",
    "see": "Kimono art painted like landscapes, inside stone buildings and a garden that look Gaudí-inspired.",
    "tips": "✅ Open today (Mon) 10:00–16:30, last entry 16:00. It's closed on Tue 5 Jan.",
    "ph": "kubota",
    "lat": 35.52736,
    "lng": 138.75976,
    "r": 100,
    "kind": "spot"
   },
   {
    "name": "🗻 Oishi Park – Fuji at sunset",
    "q": "Oishi Park Kawaguchiko",
    "t": "15:50",
    "mins": 60,
    "how": "Walk ~20 min along the lake, or Red Line 1 stop.",
    "see": "Fuji across the lake, best as the sun goes down (~16:45).",
    "tips": "✅ Open 24 h. Bus back: 17:57 (last 18:27) → station, then taxi to the hotel. Dinner must start before 19:30.",
    "ph": "oishi",
    "lat": 35.52329,
    "lng": 138.74654,
    "r": 250,
    "kind": "spot"
   },
   {
    "name": "♨️ Fuji Lake Hotel",
    "q": "Fuji Lake Hotel",
    "t": "18:45",
    "mins": 0,
    "how": "Taxi from Kawaguchiko Station (~5 min).",
    "see": "Buffet dinner (start before 19:30), then your private hot spring bath. Pay ~¥600 hot spring tax.",
    "tips": "",
    "ph": "",
    "lat": 35.50417,
    "lng": 138.76639,
    "r": 100,
    "kind": "move"
   }
  ],
  "side": [
   {
    "name": "Hoto Fudo (local hoto noodle stew)",
    "q": "Hoto Fudo Higashi Koiji",
    "note": ""
   }
  ]
 },
 {
  "id": "e5",
  "title": "Tue 5 Jan · Fuji day",
  "intro": "Fuji is clearest in the morning, so the pagoda comes first.",
  "stops": [
   {
    "name": "⛩️ Chureito Pagoda + Fuji",
    "q": "Chureito Pagoda Arakurayama Sengen Park",
    "t": "08:00",
    "mins": 100,
    "how": "Walk ~10 min to Kawaguchiko Station → Fujikyu train <b>8:03 → Shimoyoshida 8:17</b> (next 9:00). Walk ~10 min, then ~400 steps up.",
    "see": "Five-storey red pagoda with Fuji behind – the classic Japan photo, from the viewing deck above the pagoda.",
    "tips": "✅ Open 24 h.",
    "ph": "chureito",
    "lat": 35.50107,
    "lng": 138.80189,
    "r": 250,
    "kind": "spot"
   },
   {
    "name": "🚡 Kachi Kachi Ropeway",
    "q": "Mt Fuji Panoramic Ropeway Kawaguchiko",
    "t": "11:00",
    "mins": 90,
    "how": "Train back to Kawaguchiko, then walk ~15 min or bus.",
    "see": "Cable car up Mt Tenjo: lake + Fuji view, rabbit-and-raccoon folk-tale statues at the top.",
    "tips": "✅ Operating 5 Jan. 9:00, last ride up 16:20.",
    "ph": "ropeway",
    "lat": 35.50378,
    "lng": 138.77441,
    "r": 200,
    "kind": "spot"
   },
   {
    "name": "🛖 Saiko Iyashi-no-Sato Nenba",
    "q": "Saiko Iyashi no Sato Nenba",
    "t": "14:00",
    "mins": 120,
    "how": "Green Line sightseeing bus from Kawaguchiko Station (check the time at the stop).",
    "see": "Restored village of thatched-roof houses with Fuji behind – crafts and small museums inside.",
    "tips": "✅ 9:30–16:30 (last entry 16:00). <b>Last bus back 17:40</b> → station 18:15.",
    "ph": "nenba",
    "lat": 35.50523,
    "lng": 138.66152,
    "r": 200,
    "kind": "spot"
   },
   {
    "name": "♨️ Back to Fuji Lake Hotel",
    "q": "Fuji Lake Hotel",
    "t": "18:30",
    "mins": 0,
    "how": "Taxi or walk ~10 min from the station.",
    "see": "Dinner before 19:30, hot spring.",
    "tips": "",
    "ph": "",
    "lat": 35.50417,
    "lng": 138.76639,
    "r": 100,
    "kind": "move"
   }
  ],
  "side": [
   {
    "name": "Hoto Fudo Higashi Koiji (lunch)",
    "q": "Hoto Fudo Higashi Koiji",
    "note": "⚠️ usually 11:00–20:00"
   }
  ]
 },
 {
  "id": "e6",
  "title": "Wed 6 Jan · Home",
  "intro": "Flight UO871 Narita T2 16:55. Be at the airport by 13:55.",
  "stops": [
   {
    "name": "🚕 Taxi → Kawaguchiko Station",
    "q": "Kawaguchiko Station",
    "t": "08:15",
    "mins": 25,
    "how": "Breakfast from 7:00, check out, taxi booked by the front desk at ~8:15.",
    "see": "Fujikyu bus <b>8:40 → Busta Shinjuku 10:25</b> (backup 7:40). Web ticket in browser – no screenshots.",
    "tips": "✅ 8:40 bus confirmed on the official booking site for 6 Jan.",
    "ph": "kawaguchikostn",
    "lat": 35.49835,
    "lng": 138.76861,
    "r": 200,
    "kind": "move"
   },
   {
    "name": "🚄 Transfer: Busta Shinjuku → Narita Express",
    "q": "Busta Shinjuku",
    "t": "10:25",
    "mins": 60,
    "how": "1. Bus arrives at Busta Shinjuku (above JR Shinjuku).<br>2. Go down to the JR <b>New South Gate</b> (~2 min).<br>3. Buy Narita Express (N'EX) tickets at a JR machine or counter.<br>4. Take the first N'EX you can – <b>11:38 at the latest</b> → Narita T2 12:54.",
    "see": "",
    "tips": "",
    "ph": "busta",
    "lat": 35.68814,
    "lng": 139.70079,
    "r": 200,
    "kind": "move"
   },
   {
    "name": "✈️ Narita Airport T2",
    "q": "Narita Airport Terminal 2",
    "t": "12:54",
    "mins": 0,
    "how": "N'EX arrives under Terminal 2.",
    "see": "HK Express check-in. Flight UO871 16:55.",
    "tips": "",
    "ph": "nex",
    "lat": 35.7732,
    "lng": 140.38721,
    "r": 400,
    "kind": "move"
   }
  ],
  "side": []
 }
];
