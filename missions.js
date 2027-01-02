// Japan trip itinerary v9 (1 Jan 2027): live weather + Tsukiji Hongwanji rescheduled. Stop 'k' keys keep saved progress.
const DAYS=[
 {
  "id": "f0",
  "title": "Thu 31 Dec · Arrive → Ginza",
  "intro": "Land Narita T2 18:05 (UO646). Hotel Musse Ginza Meitetsu, 31 Dec–4 Jan.",
  "stops": [
   {
    "name": "🚆 Narita T2 → Ginza",
    "q": "Narita Airport Terminal 2 Station",
    "t": "18:05",
    "mins": 90,
    "how": "1. Immigration + customs: show your Visit Japan Web QR codes (one each).<br>2. Turn on the Docomo SIM now.<br>3. <b>Out before ~19:05?</b> Go down to the station → Keisei <b>Access Express 19:18</b>, no change, to <b>Higashi-ginza</b> (~75 min). Check the screen says Higashi-ginza / Asakusa Line.<br>4. <b>Later or tired?</b> Limousine Bus counter in arrivals → <b>20:40</b> bus to stop 'Courtyard by Marriott Tokyo Ginza' (¥3,100–3,600, buy on the day).",
    "see": "Get yen at an airport ATM while you wait.",
    "tips": "",
    "ph": "narita",
    "lat": 35.7732,
    "lng": 140.38721,
    "r": 400,
    "kind": "move",
    "route": [],
    "ride": [
     "T1",
     "T1b"
    ],
    "k": "f0_0"
   },
   {
    "name": "🏨 Hotel Musse Ginza Meitetsu",
    "q": "Hotel Musse Ginza Meitetsu",
    "t": "~21:00",
    "mins": 20,
    "how": "<b>From Higashi-ginza: Exit A1</b> (has a lift) → turn left to Showa-dori → right (south) ~250 m past the Courtyard Marriott → right into Hanatsubaki-dori → hotel ~120 m on the right (6 min).<br><b>From the bus stop:</b> south on Showa-dori 150 m → right into Hanatsubaki-dori (3 min).",
    "see": "Check-in until 24:00. ~HK$59 tax at the desk. Breakfast buffet every morning – ask staff which dishes contain pork.",
    "tips": "",
    "ph": "hotel",
    "lat": 35.66787,
    "lng": 139.76356,
    "r": 100,
    "kind": "move",
    "route": [],
    "ride": [],
    "k": "f0_1"
   },
   {
    "name": "🔔 Tsukiji Hongwanji – New Year bell (optional)",
    "q": "Tsukiji Hongwanji",
    "t": "21:00–23:00",
    "mins": 40,
    "how": "Walk east on Hanatsubaki-dori, cross Showa-dori, keep going east to Shin-Ohashi-dori. Enter by the main gate facing that road (10 min).",
    "see": "Indian-style Buddhist temple. On New Year's Eve <b>anyone can ring the bell, 21:00–23:00</b>, free. Organ concert 22:00.",
    "tips": "✅ Temple's 2026-27 notice.",
    "ph": "tsukijihongwanji",
    "lat": 35.6666,
    "lng": 139.77213,
    "r": 100,
    "kind": "spot",
    "route": [],
    "ride": [],
    "k": "f0_2"
   },
   {
    "name": "🍽 Dinner ~21:30 (near the hotel)",
    "q": "",
    "t": "21:30",
    "mins": 60,
    "how": "",
    "see": "",
    "tips": "",
    "ph": "",
    "lat": 35.66787,
    "lng": 139.76356,
    "r": 300,
    "kind": "meal",
    "route": [],
    "meal": [
     {
      "cat": "1 Popular",
      "name": "Sushi Zanmai Tsukiji (main store)",
      "food": "Sushi",
      "lab": "⚪ pork-free dishes",
      "st": "✅ 24 h · 12 min walk",
      "q": "Sushi Zanmai Honten Tsukiji",
      "pick": true
     },
     {
      "cat": "2 Hidden gem",
      "name": "Yakiniku Ushio Ginza (3F, private rooms)",
      "food": "A5 wagyu grill (yakiniku)",
      "lab": "⚪ pork-free dishes",
      "st": "⚠️ usually to 23:00 · 3 min · call 03-6264-2229",
      "q": "焼肉 うしお 銀座",
      "pick": false
     },
     {
      "cat": "3 Cool design",
      "name": "Kissa Miyazawa",
      "food": "1970s Ginza coffee house (kissaten)",
      "lab": "⚪ pork-free dishes",
      "st": "⚠️ usually to 04:00 · 6 min",
      "q": "喫茶 宮沢 銀座",
      "pick": false
     },
     {
      "cat": "4 Nice view",
      "name": "Ginza Saisai (4F)",
      "food": "Creative Japanese / sukiyaki – ask to swap the prosciutto starter",
      "lab": "⚪ pork-free dishes",
      "st": "✅ 31 Dec to 23:00 · 7 min · book",
      "q": "銀座 際際",
      "pick": false
     },
     {
      "cat": "5 Easy grab",
      "name": "Café 'Tracks', Dai-ichi Hotel Tokyo 2F",
      "food": "Hotel café, light meals, train view",
      "lab": "⚪ pork-free dishes",
      "st": "✅ open to 05:00 · 9 min",
      "q": "第一ホテル東京 トラックス",
      "pick": false
     }
    ],
    "ride": [],
    "k": "f0_3"
   }
  ],
  "wx": [
   35.67,
   139.765
  ],
  "date": "2026-12-31",
  "wxname": "Tokyo",
  "log": [
   "🚆 Took the Keisei Access Express bound for Haneda Airport (found it on the platform). Got off at Higashi-ginza as planned.",
   "🌧️ Walked to Hotel Musse Ginza Meitetsu in the rain.",
   "🔔 Skipped the Tsukiji Hongwanji bell (moved to 1 Jan night / 4 Jan morning).",
   "🍣 Sushi Zanmai was too crowded, so we ate at <b>Sushidokoro Unitora</b> (すし処 うにとら) instead – a quiet sushi place in a small passage-alley nearby. 1F, 4-10-16 Tsukiji. <a style=\"color:#9cf\" href=\"https://maps.app.goo.gl/hHKWQ3gZqwuv4XS27\" target=\"_blank\">map</a>"
  ]
 },
 {
  "id": "f1",
  "title": "Fri 1 Jan · Meiji Jingu, Omotesando, Shibuya",
  "intro": "New Year's Day. Shibuya malls (Scramble Square, Hikarie, PARCO, Miyashita Park) are closed; Omotesando shops mostly closed – we're there for the buildings.",
  "stops": [
   {
    "name": "⛩️ Meiji Jingu",
    "q": "Meiji Jingu",
    "t": "08:00",
    "mins": 80,
    "how": "Ginza Line <b>Ginza → Omotesando</b> (13 min) → change to Chiyoda Line, 1 stop → <b>Meiji-jingumae</b>. <b>Exit 2</b> → 1–2 min to Jingu Bridge and the first torii.",
    "see": "First shrine visit of the year – Tokyo's biggest. Expect queues at the main hall.",
    "tips": "✅ Open 0:00–18:30 on 1 Jan.",
    "ph": "meiji",
    "lat": 35.67611,
    "lng": 139.69917,
    "r": 300,
    "kind": "spot",
    "route": [
     [
      "First torii at Jingu Bridge",
      5,
      3
     ],
     [
      "Wall of sake barrels",
      5,
      3
     ],
     [
      "Great torii (Otorii)",
      5,
      5
     ],
     [
      "Main hall – queue, look at the cedar courtyard",
      25,
      0
     ]
    ],
    "ride": [
     "T2"
    ],
    "k": "f1_0"
   },
   {
    "name": "🌳 Yoyogi Park",
    "q": "Yoyogi Park",
    "t": "09:45",
    "mins": 25,
    "how": "Walk back down the shrine approach (15 min) → past JR Harajuku → 3 min to the <b>Harajuku Gate</b>.",
    "see": "Quiet winter walk, fountain, big lawns.",
    "tips": "",
    "ph": "yoyogi",
    "lat": 35.67141,
    "lng": 139.69517,
    "r": 300,
    "kind": "spot",
    "route": [],
    "ride": [],
    "k": "f1_1"
   },
   {
    "name": "🏛️ Omotesando architecture walk",
    "q": "Omokado Tokyu Plaza Omotesando",
    "t": "14:30",
    "mins": 105,
    "how": "From the hotel walk 6 min to Ginza <b>Exit A3</b> → Ginza Line toward 渋谷 (Shibuya) → <b>Omotesando</b> (13 min, no change, ¥180 IC). <b>Exit A5</b> → Prada is 3 min down Miyuki-dori.",
    "see": "Seven famous buildings in walking order (shops may be closed – it's the buildings that matter).",
    "tips": "Walk from Prada back to Omotesando crossing, then up the avenue towards Harajuku – ends at the Jingumae crossing (~16:15). Shops mostly closed today – it's about the buildings.",
    "ph": "omotesando",
    "lat": 35.66721,
    "lng": 139.7089,
    "r": 400,
    "kind": "spot",
    "route": [
     [
      "Prada Aoyama – glass 'diamond' (turn left into Miyuki-dori)",
      10,
      0
     ],
     [
      "Dior – SANAA layered-glass box",
      5,
      2
     ],
     [
      "Louis Vuitton – stacked-trunk facade",
      5,
      2
     ],
     [
      "Tod's – Toyo Ito's tree-branch concrete",
      5,
      8
     ],
     [
      "Omotesando Hills – Tadao Ando, long low facade",
      15,
      1
     ],
     [
      "Harakado (Tokyu Plaza Harajuku, 2024) – facade; rooftop probably closed 1 Jan",
      10,
      4
     ],
     [
      "Omokado (Tokyu Plaza Omotesando) – mirrored kaleidoscope entrance",
      15,
      2
     ]
    ],
    "ride": [],
    "k": "f1_2"
   },
   {
    "name": "☕ Snack break (optional – lunch skipped)",
    "q": "",
    "t": "16:15",
    "mins": 30,
    "how": "Near the Jingumae crossing, if you're hungry before dinner.",
    "see": "",
    "tips": "",
    "ph": "",
    "lat": 35.66721,
    "lng": 139.7089,
    "r": 300,
    "kind": "meal",
    "route": [],
    "meal": [
     {
      "cat": "1 Popular",
      "name": "Harajuku Sakuratei",
      "food": "Cook-your-own okonomiyaki – order seafood/veg (pork is a topping)",
      "lab": "⚪ pork-free dishes",
      "st": "✅ open every day over New Year (shorter hours) · 9 min",
      "q": "原宿 さくら亭",
      "pick": true
     },
     {
      "cat": "2 Hidden gem",
      "name": "Café Mori no Terrace (Meiji Jingu forest)",
      "food": "Japanese café in the shrine woods",
      "lab": "⚪ pork-free dishes",
      "st": "✅ 1–6 Jan from 9:00",
      "q": "フォレストテラス明治神宮 杜のテラス",
      "pick": false
     },
     {
      "cat": "3 Cool design",
      "name": "Aoyama Flower Market GREEN HOUSE",
      "food": "Café inside a plant glasshouse",
      "lab": "⚪ pork-free dishes",
      "st": "⚠️ usually 10:00–21:00 · Omotesando Exit A5",
      "q": "Aoyama Flower Market Green House Minami Aoyama",
      "pick": false
     },
     {
      "cat": "4 Nice view",
      "name": "Forest Terrace Meiji Jingu 'Yoyogi'",
      "food": "Japanese New Year set, forest view",
      "lab": "⚪ pork-free dishes",
      "st": "✅ 1–6 Jan, lunch last order 14:30 · book",
      "q": "フォレストテラス明治神宮 よよぎ",
      "pick": false
     },
     {
      "cat": "5 Easy grab",
      "name": "Gonpachi NORI-TEMAKI Harajuku",
      "food": "Hand-roll counter",
      "lab": "🟡 Muslim-friendly",
      "st": "⚠️ usually 11:30–23:00",
      "q": "Gonpachi Nori Temaki Harajuku",
      "pick": false
     }
    ],
    "ride": [],
    "k": "f1_3"
   },
   {
    "name": "🚦 Shibuya Crossing",
    "q": "Shibuya Scramble Crossing",
    "t": "16:45",
    "mins": 60,
    "how": "From the Jingumae crossing: Meiji-jingumae station → Fukutoshin Line toward 渋谷 (Shibuya) → <b>Shibuya</b> (1 stop, ¥180 IC), follow <b>ハチ公口 Hachiko Exit</b> signs. Or walk ~15 min down Cat Street.",
    "see": "The famous scramble.",
    "tips": "🌆 Sunset ~16:38 – you arrive at dusk as the screens light up. Best time for the crossing.",
    "ph": "shibuyacross",
    "lat": 35.6595,
    "lng": 139.7005,
    "r": 200,
    "kind": "spot",
    "route": [
     [
      "Hachiko statue and square – watch the crossing from ground level",
      10,
      0
     ],
     [
      "Cross the scramble yourselves (try the diagonal)",
      10,
      2
     ],
     [
      "MAGNET by Shibuya109 rooftop 'Crossing View' – paid, ⚠️ check if open",
      20,
      0
     ]
    ],
    "ride": [],
    "k": "f1_4"
   },
   {
    "name": "🍽 Dinner 17:30 (Shibuya)",
    "q": "",
    "t": "17:30",
    "mins": 60,
    "how": "",
    "see": "",
    "tips": "",
    "ph": "",
    "lat": 35.6595,
    "lng": 139.7005,
    "r": 300,
    "kind": "meal",
    "route": [],
    "meal": [
     {
      "cat": "1 Popular",
      "name": "Sakuragaoka, Cerulean Tower Hotel 2F",
      "food": "Japanese kaiseki & tempura",
      "lab": "⚪ pork-free dishes",
      "st": "⚠️ hotel open 1 Jan; phone to book dinner · 5 min",
      "q": "セルリアンタワー 桜丘",
      "pick": false
     },
     {
      "cat": "2 Hidden gem",
      "name": "Hitsujimon Shibuya",
      "food": "Hokkaido-style lamb grill (jingisukan)",
      "lab": "🟢 halal-certified (halal lamb, no pork)",
      "st": "⚠️ usually 17:00–23:00 · 5 min",
      "q": "Hitsujimon Shibuya",
      "pick": true
     },
     {
      "cat": "3 Cool design",
      "name": "Kissa Hakuen Coffee (3F, by the station)",
      "food": "Stained-glass Showa coffee house – coffee, parfait (skip Napolitan/omurice: pork)",
      "lab": "⚪ pork-free dishes",
      "st": "⚠️ usually 11:00–05:00 · 2 min",
      "q": "喫茶 白煙珈琲店 渋谷駅前店",
      "pick": false
     },
     {
      "cat": "4 Nice view",
      "name": "(none open on 1 Jan) → Wa-café yusoshi, Shibuya Tobu Hotel B1",
      "food": "Japanese café / set meals",
      "lab": "⚪ pork-free dishes",
      "st": "⚠️ usually 11:00–21:00 · 8 min",
      "q": "和カフェ yusoshi 渋谷",
      "pick": false
     },
     {
      "cat": "5 Easy grab",
      "name": "Uobei Shibuya Dogenzaka",
      "food": "Touch-screen sushi",
      "lab": "⚪ pork-free dishes",
      "st": "⚠️ usually to 24:00 · 3 min",
      "q": "Uobei Shibuya Dogenzaka",
      "pick": false
     }
    ],
    "ride": [],
    "k": "f1_5"
   },
   {
    "name": "🏨 Back to the hotel",
    "q": "Hotel Musse Ginza Meitetsu",
    "t": "19:00",
    "mins": 0,
    "how": "Ginza Line <b>Shibuya → Ginza</b> (17 min, no change). <b>Exit A3</b> → south on Showa-dori → right into Hanatsubaki-dori (6 min).",
    "see": "",
    "tips": "",
    "ph": "",
    "lat": 35.66787,
    "lng": 139.76356,
    "r": 100,
    "kind": "move",
    "route": [],
    "ride": [
     "T4"
    ],
    "k": "f1_6"
   },
   {
    "name": "🛕 Tsukiji Hongwanji (missed on 31 Dec)",
    "q": "Tsukiji Hongwanji",
    "t": "~19:30 (optional)",
    "mins": 25,
    "how": "After dinner, back at Ginza (Exit A3), walk ~10 min east past the hotel: along Hanatsubaki-dori, cross Showa-dori, keep going east to Shin-Ohashi-dori. The main gate faces that road.",
    "see": "Indian-style Buddhist temple from 1934 by architect Chuta Ito – stone domes, animal carvings on the stairs, and a pipe organ inside the main hall.",
    "tips": "If you're tired, skip it – it's also planned for 4 Jan morning (main hall open then).",
    "ph": "tsukijihongwanji",
    "lat": 35.6666,
    "lng": 139.77213,
    "r": 100,
    "kind": "spot",
    "route": [],
    "ride": [],
    "k": "f1_tsukiji"
   }
  ],
  "wx": [
   35.67,
   139.7
  ],
  "date": "2027-01-01",
  "wxname": "Tokyo",
  "log": [
   "⛩️ Meiji Jingu and 🌳 Yoyogi Park in the morning.",
   "😴 Back to the hotel to rest; skipped lunch. Omotesando moved to the afternoon.",
   "🍜 Dinner at <b>Kitchaan Harajuku</b> (soba / matcha), 1-17-5 Jingumae – near Harajuku, instead of the planned Shibuya places. <a style=\"color:#9cf\" href=\"https://maps.app.goo.gl/M14KfvXqWV69CjpW7\" target=\"_blank\">map</a>",
   "🏨 Back to the hotel – end of day 1 Jan."
  ]
 },
 {
  "id": "f2",
  "title": "Sat 2 Jan · Ueno museum, Asakusa street food, Senso-ji at night",
  "intro": "Slow day: museum in the morning, then graze through Asakusa's old streets, Senso-ji at sunset, Skytree at dusk.",
  "stops": [
   {
    "k": "f2_bf",
    "kind": "spot",
    "name": "🍳 Hotel breakfast",
    "t": "08:15",
    "mins": 45,
    "ph": "",
    "lat": 35.66787,
    "lng": 139.76356,
    "how": "At Hotel Musse Ginza Meitetsu (already paid).",
    "see": "",
    "tips": "✅ 7:00–11:00. Leave the hotel by ~9:05 to reach the museum at 9:30 opening.",
    "ride": [],
    "route": []
   },
   {
    "name": "🏯 Tokyo National Museum",
    "q": "Tokyo National Museum",
    "t": "09:30",
    "mins": 120,
    "how": "Ginza Line <b>Ginza → Ueno</b> (13 min). <b>Exit 7</b> → walk north through Ueno Park (15 min) to the main gate.",
    "see": "Japan's oldest and biggest museum. Ticket ¥1,000.",
    "tips": "✅ Open 2 Jan, 9:30–20:00.",
    "ph": "tnm",
    "lat": 35.7189,
    "lng": 139.7764,
    "r": 250,
    "kind": "spot",
    "route": [
     [
      "Honkan main hall – samurai armour, screens, kimono",
      80,
      2
     ],
     [
      "Gallery of Horyuji Treasures – Taniguchi's calm modern building + reflecting pool",
      30,
      0
     ]
    ],
    "ride": [
     "T5"
    ],
    "k": "f2_0"
   },
   {
    "name": "🚇 Ueno → Asakusa",
    "q": "Nippori Station",
    "t": "14:15",
    "mins": 20,
    "how": "From the museum walk ~12 min south through Ueno Park to Ueno Station (follow 銀座線 Ginza Line signs). Ginza Line toward 浅草 (Asakusa) → <b>Asakusa</b> (3 stops, ~5 min, ¥180 IC, end of the line). <b>Exit 1</b> → Kaminarimon gate 1 min.",
    "see": "",
    "tips": "",
    "ph": "",
    "lat": 35.72765,
    "lng": 139.76717,
    "r": 100,
    "kind": "move",
    "route": [],
    "ride": [],
    "k": "f2_6"
   },
   {
    "k": "f2_snack",
    "kind": "spot",
    "name": "🍡 Asakusa street-food walk",
    "t": "14:30",
    "mins": 90,
    "ph": "",
    "lat": 35.71117,
    "lng": 139.79636,
    "how": "Start at Kaminarimon gate (Exit 1, 1 min).",
    "see": "Graze slowly along the old shopping streets around Senso-ji. Pork-free snacks: <b>人形焼</b> ningyo-yaki (bean-paste cakes), <b>きびだんご</b> kibi-dango (rice dumplings in soybean powder), <b>揚げまんじゅう</b> age-manjū (fried sweet bun), <b>メロンパン</b> meron-pan, <b>抹茶ソフト</b> matcha soft-serve.",
    "tips": "🚫 Avoid 肉まん (meat bun), メンチカツ and コロッケ (croquettes) – often pork. ⚠️ Individual stall New Year hours not checked; Nakamise has one-way crowd control on 1–3 Jan.",
    "ride": [],
    "route": [
     [
      "Kaminarimon gate – giant red lantern",
      5,
      1
     ],
     [
      "Nakamise street – snack stalls, walk towards the temple",
      30,
      3
     ],
     [
      "Denboin-dori – Edo-style shopfronts (turn left before Hozomon)",
      25,
      5
     ],
     [
      "Orange-dori / side lanes – more snacks, then back to the temple",
      20,
      3
     ]
    ]
   },
   {
    "name": "🏮 Senso-ji – sunset and lights",
    "q": "Senso-ji",
    "t": "16:00",
    "mins": 75,
    "how": "Through Hozomon gate to the main hall.",
    "see": "Tokyo's oldest temple, lit after dark.",
    "tips": "🌇 Sunset ~16:40 – the pagoda and hall light up as it gets dark. ⚠️ Main hall closes ~19:00 on 2 Jan.",
    "ph": "sensoji",
    "lat": 35.71472,
    "lng": 139.79675,
    "r": 250,
    "kind": "spot",
    "route": [
     [
      "Hozomon gate",
      5,
      2
     ],
     [
      "Main hall",
      20,
      3
     ],
     [
      "Five-storey pagoda",
      5,
      0
     ]
    ],
    "ride": [],
    "k": "f2_7"
   },
   {
    "name": "🌉 Azumabashi – Skytree view",
    "q": "Azumabashi Bridge",
    "t": "17:00",
    "mins": 10,
    "how": "Walk ~8 min to the river.",
    "see": "Red bridge, Skytree lit up, and the gold 'flame' building.",
    "tips": "Skytree lights up at dusk – best around 17:00–17:30. Then stroll back along the river / Kaminarimon-dori until dinner.",
    "ph": "azumabashi",
    "lat": 35.71011,
    "lng": 139.79893,
    "r": 150,
    "kind": "spot",
    "route": [],
    "ride": [],
    "k": "f2_8"
   },
   {
    "name": "🍽 Dinner 19:00 (Asakusa)",
    "q": "",
    "t": "19:00",
    "mins": 60,
    "how": "",
    "see": "",
    "tips": "",
    "ph": "",
    "lat": 35.71472,
    "lng": 139.79675,
    "r": 300,
    "kind": "meal",
    "route": [],
    "meal": [
     {
      "cat": "1 Popular",
      "name": "Kura Sushi Asakusa ROX",
      "food": "Conveyor sushi",
      "lab": "⚪ pork-free dishes",
      "st": "✅ to 23:00 · 3 min",
      "q": "Kura Sushi Asakusa ROX",
      "pick": false
     },
     {
      "cat": "2 Hidden gem",
      "name": "Uosho",
      "food": "Fugu (blowfish) set menus",
      "lab": "🟢 halal-certified",
      "st": "⚠️ usually 17:00–22:00 · 12 min",
      "q": "魚昇 浅草",
      "pick": false
     },
     {
      "cat": "3 Cool design",
      "name": "Sometaro",
      "food": "1937 wooden house, cook-your-own okonomiyaki (choose seafood/veg)",
      "lab": "⚪ pork-free dishes",
      "st": "⚠️ last entry 20:00 · 8 min",
      "q": "Sometaro Asakusa",
      "pick": false
     },
     {
      "cat": "4 Nice view",
      "name": "Ninja Yakiniku (7F, Skytree view)",
      "food": "Grilled Iga beef",
      "lab": "🟢 halal-certified (halal beef)",
      "st": "⚠️ usually 17:00–22:00 · 6 min",
      "q": "忍者焼肉 浅草",
      "pick": true
     },
     {
      "cat": "5 Easy grab",
      "name": "Kyoto Katsugyu Asakusa Orange-dori",
      "food": "Beef cutlet set",
      "lab": "⚪ pork-free dishes",
      "st": "✅ normal hours 10:30–22:30 · 3 min",
      "q": "牛カツ京都勝牛 浅草オレンジ通り店",
      "pick": false
     }
    ],
    "ride": [],
    "k": "f2_9"
   },
   {
    "k": "f2_kanda",
    "kind": "spot",
    "name": "⛩️ Kanda Myojin at night (optional)",
    "t": "~20:15 (optional)",
    "mins": 30,
    "ph": "",
    "lat": 35.70205,
    "lng": 139.76795,
    "how": "After dinner: Asakusa → Ginza Line toward 渋谷 (Shibuya) → <b>Suehirocho</b> (末広町, 5 stops, ~9 min). Walk ~7 min west past Kanda Myojin's Zuishin-mon gate. Go in through the gate.",
    "see": "Tokyo's big shrine for luck in work, business and money – bright vermilion gate and hall, busy with New Year visitors.",
    "tips": "⚠️ Grounds open 24 h; the amulet counter closes ~20:30 on 2 Jan (from your list, not checked officially). Lighting at night not confirmed. After, walk back to Suehirocho – same Ginza Line takes you straight to Ginza.",
    "ride": [],
    "route": []
   },
   {
    "name": "🏨 Back to the hotel",
    "q": "Hotel Musse Ginza Meitetsu",
    "t": "21:00",
    "mins": 0,
    "how": "From Kanda Myojin walk 7 min to <b>Suehirocho</b> → Ginza Line toward 渋谷 → <b>Ginza</b> (~10 min, no change). <b>Exit A3</b> → hotel 6 min. (If you skip Kanda: Asakusa → Ginza direct, 17 min.)",
    "see": "",
    "tips": "",
    "ph": "",
    "lat": 35.66787,
    "lng": 139.76356,
    "r": 100,
    "kind": "move",
    "route": [],
    "ride": [
     "T7"
    ],
    "k": "f2_10"
   }
  ],
  "wx": [
   35.715,
   139.775
  ],
  "date": "2027-01-02",
  "wxname": "Tokyo",
  "log": [
   "🏯 Tokyo National Museum, stayed until 14:00. Skipped Western Art museum, Kyu-Iwasaki-tei, Nezu and Yanaka to take it easy.",
   "🚇 Arrived Asakusa by Ginza Line, came out at Exit 2.",
   "🍽 Ate at <b>Kaminarimon Maruka</b> (雷門 満留賀), 1-1-5 Asakusa – next to Kaminarimon. <a style=\"color:#9cf\" href=\"https://maps.app.goo.gl/jfv93P5DQ8cLeib59\" target=\"_blank\">map</a>",
   "🏮 Senso-ji, then walked across the Sumida River to the Asahi building with the big golden 'flame' sculpture (Philippe Starck's Flamme d'Or) – before the lights came on.",
   "⛩️ Heading to Kanda Myojin for the evening lights.",
   "⛩️ Visited Kanda Myojin in the evening.",
   "🏪 Dinner: snacks from a convenience store near the hotel. End of 2 Jan."
  ]
 },
 {
  "id": "f3",
  "title": "Sun 3 Jan · Zojoji, Tokyo Station, Itoya, Tsutaya, Roppongi sunset, Bunkitsu, Azabudai",
  "intro": "Breakfast first, Zojoji + Tokyo Tower, Marunouchi, Itoya + Ginza Tsutaya Books, drop bags at the hotel, City View sunset, Bunkitsu bookshop, Azabudai Hills at night.",
  "stops": [
   {
    "k": "f3_bf",
    "kind": "spot",
    "name": "🍳 Hotel breakfast",
    "t": "08:00",
    "mins": 60,
    "ph": "",
    "lat": 35.66787,
    "lng": 139.76356,
    "how": "At Hotel Musse Ginza Meitetsu (already paid).",
    "see": "Breakfast at Hotel Musse Ginza Meitetsu (already paid).",
    "tips": "✅ 7:00–11:00. Leave the hotel ~9:00.",
    "ride": [],
    "route": []
   },
   {
    "name": "🗼 Zojoji + Tokyo Tower",
    "q": "Zojoji Temple",
    "t": "09:15",
    "mins": 60,
    "how": "Walk to Higashi-ginza <b>Exit A1</b> (6 min) → Toei Asakusa Line toward 西馬込 (Nishi-magome) → <b>Daimon</b> (2 stops). <b>Exit A6</b> → 2 min to the Daimon gate.",
    "see": "Big temple with Tokyo Tower right behind.",
    "tips": "✅ Main hall open 6:00–17:30 from 2 Jan (Zojoji official). ⚠️ The big Sangedatsumon gate is closed for renovation until 3 Jan 17:00 – use the side / Kuromon entrance. Tokugawa mausoleum opens 10:00 if you want to add it.",
    "ph": "zojoji",
    "lat": 35.65748,
    "lng": 139.74838,
    "r": 200,
    "kind": "spot",
    "route": [
     [
      "Daimon gate",
      2,
      3
     ],
     [
      "Sangedatsumon (1622) – go round by the side entrances",
      4,
      3
     ],
     [
      "Main hall + the Tokyo Tower photo from the courtyard",
      15,
      3
     ],
     [
      "Sentai Jizo – rows of small statues with pinwheels",
      8,
      3
     ]
    ],
    "ride": [
     "T8"
    ],
    "k": "f3_0"
   },
   {
    "name": "🏙️ Tokyo Station + KITTE garden",
    "q": "KITTE Marunouchi",
    "t": "10:50",
    "mins": 30,
    "how": "From Zojoji walk ~8 min to JR <b>Hamamatsucho</b> (浜松町, next to Daimon) → JR Yamanote or Keihin-Tohoku Line toward 東京・上野 (Tokyo / Ueno) → <b>Tokyo</b> (4 stops, ~7 min, ¥155 IC). Follow <b>丸の内南口 Marunouchi South Exit</b> → KITTE is across the road. Lift to 6F.",
    "see": "Garden looking straight down on the red-brick <b>Tokyo Station</b>. Sunset ~16:40, then the station lights come on.",
    "tips": "✅ 3 Jan open 11:00–20:00 (KITTE official). Free. Take photos of the red-brick station from the rooftop, then from the plaza in front.",
    "ph": "kitte",
    "lat": 35.67986,
    "lng": 139.76478,
    "r": 100,
    "kind": "spot",
    "route": [],
    "ride": [],
    "k": "f3_4"
   },
   {
    "name": "🌉 Nijubashi → Tokyo International Forum",
    "q": "Nijubashi Bridge Imperial Palace",
    "t": "11:30",
    "mins": 60,
    "how": "From KITTE walk to Marunouchi Ekimae Plaza, then straight down Gyoko-dori to the palace (10 min), then south ~15 min to Tokyo International Forum.",
    "see": "",
    "tips": "✅ Palace plaza open 24 h. ⚠️ Forum: usually open daily. Leave the Forum by ~12:30.",
    "ph": "nijubashi",
    "lat": 35.68022,
    "lng": 139.7536,
    "r": 300,
    "kind": "spot",
    "route": [
     [
      "Marunouchi Ekimae Plaza – lit red-brick station",
      10,
      15
     ],
     [
      "Nijubashi bridge from the palace plaza",
      10,
      15
     ],
     [
      "Tokyo International Forum glass hall – enter Yurakucho side, look up",
      15,
      0
     ]
    ],
    "ride": [],
    "k": "f3_5"
   },
   {
    "k": "f3_itoya",
    "kind": "spot",
    "name": "✏️ G.Itoya – 12-floor stationery shop",
    "t": "12:40",
    "mins": 45,
    "ph": "",
    "lat": 35.67393,
    "lng": 139.76672,
    "how": "From Tokyo International Forum walk ~7 min east under the JR tracks, then along Ginza-dori to Chuo-dori, Ginza 2-chome – look for the giant red paper clip. Lift to the top, then walk down.",
    "see": "Stationery shop since 1904. 1F cards · 2F letters/postcards · 3F fountain pens · 4F diaries · 6F home & Japanese crafts · 12F CAFE Stylo. Across the back street: <b>K.Itoya</b> (pens, art supplies, globes).",
    "tips": "✅ 3 Jan 11:00–18:00; CAFE Stylo 12F 11:30–18:00 (last order 17:00) – official Itoya notice. Tax-free over ¥5,000: bring passports.",
    "ride": [],
    "route": [
     [
      "Lift to the top floor, then walk down",
      5,
      0
     ],
     [
      "3F fountain pens / 4F diaries",
      20,
      0
     ],
     [
      "1F–2F cards, letters, postcards",
      15,
      0
     ],
     [
      "K.Itoya across the back street",
      15,
      1
     ]
    ]
   },
   {
    "name": "🟫 Maison Hermès facade (walk past)",
    "q": "Maison Hermes Ginza",
    "t": "13:30",
    "mins": 5,
    "how": "From Itoya walk ~5 min south along Chuo-dori to Ginza 4-chome crossing (Wako clock tower), turn right onto Harumi-dori – Maison Hermès is on the left.",
    "see": "Renzo Piano's glass-block building (2001) – 13,000 glass blocks, like a lantern.",
    "tips": "Just the outside: Renzo Piano's glass-block building (2001). Gallery skipped.",
    "ph": "hermes",
    "lat": 35.67178,
    "lng": 139.76369,
    "r": 300,
    "kind": "spot",
    "route": [],
    "ride": [],
    "k": "f3_3"
   },
   {
    "name": "🍽 Quick lunch 13:35 (GINZA SIX)",
    "q": "",
    "t": "13:35",
    "mins": 60,
    "how": "From Maison Hermès walk ~4 min south along Chuo-dori to <b>GINZA SIX</b> (Ginza 6-chome).",
    "see": "",
    "tips": "✅ 3 Jan GINZA SIX restaurants 11:00–22:30, shops 10:30–20:00. Keep it to ~30 min.",
    "ph": "",
    "lat": 35.66969,
    "lng": 139.76398,
    "r": 300,
    "kind": "meal",
    "route": [],
    "meal": [
     {
      "cat": "1 Easy grab",
      "name": "GINZA SIX B2 food floor",
      "food": "Bento, onigiri, sweets – take-away / eat-in counters",
      "lab": "⚪ check labels – 豚 = pork",
      "st": "✅ shops 10:30–20:00",
      "q": "GINZA SIX B2",
      "pick": true
     },
     {
      "cat": "2 Sit down",
      "name": "GINZA SIX 13F restaurant floor",
      "food": "Japanese restaurants, quick set lunches",
      "lab": "⚪ pork-free dishes – ask",
      "st": "✅ 11:00–22:30",
      "q": "GINZA SIX 13F レストラン",
      "pick": false
     }
    ],
    "ride": [],
    "k": "f3_2"
   },
   {
    "k": "f3_tsutaya",
    "kind": "spot",
    "name": "📚 Ginza Tsutaya Books (GINZA SIX 6F)",
    "t": "14:05",
    "mins": 35,
    "ph": "",
    "lat": 35.66969,
    "lng": 139.76398,
    "how": "Same building – escalator or lift to 6F.",
    "see": "Big art bookshop: art, photography, architecture and Japanese culture books, rare photo books, art gallery space, the tall 'book tower' shelves in the middle.",
    "tips": "✅ 3 Jan 10:30–20:00 (shop's official notice). Tax-free over ¥5,000 – bring passports.",
    "ride": [],
    "route": []
   },
   {
    "k": "f3_drop",
    "kind": "spot",
    "name": "🏨 Drop shopping at the hotel",
    "t": "14:45",
    "mins": 15,
    "ph": "",
    "lat": 35.66787,
    "lng": 139.76356,
    "how": "From GINZA SIX walk ~7 min east along Showa-dori to the hotel (past Kabukiza).",
    "see": "",
    "tips": "Then Higashi-ginza Station (next to Kabukiza) → Hibiya Line toward 中目黒 Naka-meguro → <b>Roppongi</b> (direct, ~14 min). <b>Exit 1C</b> → Roppongi Hills. Leave the hotel by ~15:05.",
    "ride": [],
    "route": []
   },
   {
    "name": "🌇 Tokyo City View – sunset",
    "q": "Mori Art Museum",
    "t": "16:00",
    "mins": 105,
    "how": "From Roppongi Station Exit 1C walk through Roppongi Hills to the Museum Cone (Mori Tower), 3F ticket gate.",
    "see": "Exhibition: <b>Mariko Mori</b> (to 28 Mar 2027). One ticket covers both floors.",
    "tips": "🌇 Sunset ~16:40. Stay until ~17:30 for the night lights. ✅ 3 Jan 10:00–22:00 (last entry 21:30). Timed tickets (日時指定) – 16:00 slot – be at the 3F ticket gate ~15:50.",
    "ph": "mori",
    "lat": 35.66029,
    "lng": 139.72958,
    "r": 250,
    "kind": "spot",
    "route": [
     [
      "Maman – giant spider sculpture, 66 Plaza",
      5,
      3
     ],
     [
      "Mohri Garden – Japanese pond garden",
      10,
      4
     ],
     [
      "Keyakizaka street – Tokyo Tower view",
      8,
      0
     ],
     [
      "Museum Cone (2F) → ticket gate 3F → lift",
      5,
      0
     ],
     [
      "Tokyo City View 52F – 360° view, Tokyo Tower",
      35,
      0
     ]
    ],
    "ride": [],
    "k": "f3_1"
   },
   {
    "k": "f3_bunkitsu",
    "kind": "spot",
    "name": "📖 Bunkitsu Roppongi – pay-to-enter bookshop",
    "t": "17:30",
    "mins": 60,
    "ph": "",
    "lat": 35.66361,
    "lng": 139.73222,
    "how": "From Roppongi Hills walk ~6 min to Roppongi crossing – Bunkitsu is at 六本木6-1-20, Roppongi Denki Bldg 1F, by Roppongi Station Exit 3.",
    "see": "About 30,000 hand-picked books in a concrete interior, reading rooms, free coffee and tea. Stay as long as you like.",
    "tips": "Entry fee ~¥1,650–2,000 each (weekend price higher). ⚠️ Usually 9:00–21:00; New Year hours not checked.",
    "ride": [],
    "route": []
   },
   {
    "k": "f3_azabu",
    "kind": "spot",
    "name": "🌿 Azabudai Hills at night",
    "t": "18:40",
    "mins": 60,
    "ph": "",
    "lat": 35.66085,
    "lng": 139.74049,
    "how": "Roppongi Station → Hibiya Line (日比谷線) toward 北千住 Kita-senju → <b>Kamiyacho</b> (神谷町, 1 stop, ¥180 IC). <b>Exit 5</b> → straight into Azabudai Hills.",
    "see": "Tokyo's newest district (2023): Thomas Heatherwick's wavy, plant-covered roofs on the low Garden Plaza buildings, Mori JP Tower (Japan's tallest building), the green Central Square with New Year flower decorations, and Tokyo Tower lit up close by.",
    "tips": "✅ 3 Jan shops/cafés 11:00–19:00, restaurants 11:00–21:00 (Azabudai Hills official). Outdoor areas free. Market hall closed 1–3 Jan.",
    "ride": [],
    "route": [
     [
      "Central Square – green plaza + New Year decorations",
      15,
      0
     ],
     [
      "Heatherwick roofs – walk the curved paths of Garden Plaza A/B/C",
      20,
      3
     ],
     [
      "Mori JP Tower – look up from the base",
      5,
      2
     ],
     [
      "Tokyo Tower view from the Sakurada-dori side (lit up)",
      15,
      3
     ]
    ]
   },
   {
    "name": "🍽 Dinner 19:45 (Azabudai Hills or Ginza)",
    "q": "",
    "t": "19:45",
    "mins": 60,
    "how": "Azabudai Hills restaurants close 21:00 – order by ~20:00. Later or full? Hibiya Line from Kamiyacho → <b>Ginza</b> (4 stops) for Tendon Itsuki, then walk to the hotel.",
    "see": "",
    "tips": "⚠️ Individual New Year hours not checked – the building says restaurants 11:00–21:00.",
    "ph": "",
    "lat": 35.66085,
    "lng": 139.74049,
    "r": 300,
    "kind": "meal",
    "route": [],
    "meal": [
     {
      "cat": "1 Popular",
      "name": "Sobamae Yamato (Tower Plaza 3F)",
      "food": "Hand-made soba + small dishes, bonsai interior",
      "lab": "⚪ pork-free dishes",
      "st": "⚠️ 3 Jan hours not checked",
      "q": "蕎麦前 山都 麻布台ヒルズ",
      "pick": true
     },
     {
      "cat": "2 Hidden gem",
      "name": "Hakata Tempura Takao UMU (Garden Plaza B, B1F)",
      "food": "Tempura cooked in front of you – order the 穴子天丼 anago (sea eel) tendon",
      "lab": "⚪ pork-free dishes – 🚫 the 博多天定食 set includes pork",
      "st": "⚠️ usually 17:30–22:00",
      "q": "博多天麩羅 たかお UMU 麻布台ヒルズ",
      "pick": false
     },
     {
      "cat": "3 Easy grab",
      "name": "Tendon Ginza Itsuki (back in Ginza)",
      "food": "Tempura rice bowl – if Azabudai is full",
      "lab": "🟢 halal-certified (no pork/alcohol)",
      "st": "⚠️ usually to 22:00 · Hibiya Line → Ginza",
      "q": "天丼専門 銀座いつき",
      "pick": false
     }
    ],
    "ride": [],
    "k": "f3_6"
   },
   {
    "name": "🏨 Back to the hotel",
    "q": "Hotel Musse Ginza Meitetsu",
    "t": "21:00",
    "mins": 0,
    "how": "Kamiyacho Station → Hibiya Line (日比谷線) toward 北千住 Kita-senju → <b>Higashi-ginza</b> (東銀座, 5 stops, ~12 min, no change). Exit by Kabukiza → hotel ~4 min.",
    "see": "",
    "tips": "",
    "ph": "",
    "lat": 35.66787,
    "lng": 139.76356,
    "r": 100,
    "kind": "move",
    "route": [],
    "ride": [],
    "k": "f3_7"
   }
  ],
  "wx": [
   35.67,
   139.75
  ],
  "date": "2027-01-03",
  "wxname": "Tokyo"
 },
 {
  "id": "f4",
  "title": "Mon 4 Jan · Hamarikyu → Kawaguchiko",
  "intro": "Garden, bus to Fuji, kimono art museum, Fuji at sunset. Fuji Lake Hotel 4–6 Jan (dinner + breakfast).",
  "stops": [
   {
    "k": "f4_bf",
    "kind": "spot",
    "name": "🍳 Hotel breakfast",
    "t": "07:15",
    "mins": 45,
    "ph": "",
    "lat": 35.66787,
    "lng": 139.76356,
    "how": "At Hotel Musse Ginza Meitetsu (already paid).",
    "see": "",
    "tips": "✅ 7:00–11:00. Eat early today – the bus leaves 11:10. Pack first so you can check out straight after.",
    "ride": [],
    "route": []
   },
   {
    "name": "🛕 Tsukiji Hongwanji (missed on 31 Dec)",
    "q": "Tsukiji Hongwanji",
    "t": "08:15",
    "mins": 25,
    "how": "Walk ~10 min east from the hotel (Hanatsubaki-dori → cross Showa-dori → Shin-Ohashi-dori). Then walk ~15 min south to Hamarikyu's Otemon gate.",
    "see": "Indian-style Buddhist temple from 1934 by architect Chuta Ito – stone domes, animal carvings on the stairs, and a pipe organ inside the main hall.",
    "tips": "⚠️ Main hall usually 6:00–16:00 – go inside to see the hall and organ. Skip it if you already went on 1 Jan night.",
    "ph": "tsukijihongwanji",
    "lat": 35.6666,
    "lng": 139.77213,
    "r": 100,
    "kind": "spot",
    "route": [],
    "ride": [],
    "k": "f4_tsukiji"
   },
   {
    "name": "🍵 Hamarikyu Gardens",
    "q": "Hamarikyu Gardens",
    "t": "09:00",
    "mins": 60,
    "how": "Walk 8 min south to the <b>Otemon gate</b> (north gate). ¥300.",
    "see": "Tidal garden with the Shiodome towers behind.",
    "tips": "⚠️ 9:00–17:00 (closed only 29 Dec–1 Jan). Back at the hotel by 10:15.",
    "ph": "hamarikyu",
    "lat": 35.66018,
    "lng": 139.76382,
    "r": 300,
    "kind": "spot",
    "route": [
     [
      "Otemon gate – take an English map",
      5,
      3
     ],
     [
      "Shioiri tidal pond",
      10,
      3
     ],
     [
      "Nakajima tea house – matcha optional",
      15,
      5
     ],
     [
      "300-year-old pine",
      5,
      5
     ],
     [
      "South lawn – Shiodome skyline view",
      8,
      10
     ]
    ],
    "ride": [],
    "k": "f4_0"
   },
   {
    "name": "🍱 Bus food – Tokyo Station (buy by 10:55)",
    "q": "",
    "t": "10:40",
    "mins": 60,
    "how": "",
    "see": "",
    "tips": "No confirmed halal bento in Tokyo Station – seafood bento is the safe choice.",
    "ph": "",
    "lat": 35.6797,
    "lng": 139.76828,
    "r": 300,
    "kind": "meal",
    "route": [],
    "meal": [
     {
      "cat": "1 Popular",
      "name": "Ekibenya Matsuri (inside the ticket gates)",
      "food": "150+ bento – read labels",
      "lab": "⚪ pork-free dishes",
      "st": "✅ 5:30–22:00",
      "q": "駅弁屋 祭 東京駅",
      "pick": false
     },
     {
      "cat": "2 Hidden gem",
      "name": "Zenmai (South Passage, inside gates)",
      "food": "Bento shop (once sold halal bento)",
      "lab": "⚪ pork-free dishes",
      "st": "⚠️ halal bento not confirmed",
      "q": "膳まい 東京駅",
      "pick": false
     },
     {
      "cat": "3 Cool design",
      "name": "sakana bacca GRANSTA",
      "food": "Fresh-fish bento & sushi",
      "lab": "⚪ pork-free dishes (seafood only)",
      "st": "✅ from 8:00",
      "q": "sakana bacca グランスタ東京",
      "pick": true
     },
     {
      "cat": "4 Nice view",
      "name": "YAESU TERRACE (Tokyo Midtown Yaesu 5F)",
      "food": "Free terrace to eat, faces the station",
      "lab": "—",
      "st": "✅ 9:00–22:00",
      "q": "Tokyo Midtown Yaesu",
      "pick": false
     },
     {
      "cat": "5 Easy grab",
      "name": "Precious Deli (Yaesu North, outside gates)",
      "food": "Onigiri, sandwiches",
      "lab": "⚪ pork-free dishes",
      "st": "✅ 6:30–22:30",
      "q": "Precious Deli Tokyo Yaesu",
      "pick": false
     }
    ],
    "ride": [],
    "k": "f4_1"
   },
   {
    "name": "🚌 Tokyo Station → Kawaguchiko",
    "q": "Tokyo Station Yaesu South Exit highway bus terminal",
    "t": "10:50",
    "mins": 130,
    "how": "1. Taxi from the hotel: say <b>'Yaesu minami-guchi'</b> (Yaesu South Exit), ~12 min.<br>2. Fujikyu bus <b>11:10 → Kawaguchiko Station 13:17</b> (backup 12:10). Platform <b>8</b> (JR bus map), but it can change – check the board.<br>3. Web ticket in the browser (no screenshots). Suitcases under the bus.",
    "see": "",
    "tips": "¥2,300 each. Two Tokyo Station bus points – yours is Yaesu SOUTH.",
    "ph": "",
    "lat": 35.6797,
    "lng": 139.76828,
    "r": 250,
    "kind": "move",
    "route": [],
    "ride": [
     "K1",
     "K2"
    ],
    "k": "f4_2"
   },
   {
    "name": "🍽 Late lunch 13:30 (Kawaguchiko Station)",
    "q": "",
    "t": "13:30",
    "mins": 60,
    "how": "",
    "see": "",
    "tips": "",
    "ph": "",
    "lat": 35.49835,
    "lng": 138.76861,
    "r": 300,
    "kind": "meal",
    "route": [],
    "meal": [
     {
      "cat": "1 Popular",
      "name": "Idaten Bettei",
      "food": "Tempura / Japanese set",
      "lab": "🟢 halal-certified (certified to Oct 2027)",
      "st": "✅ 11:00–22:00 · 3 min",
      "q": "いだ天別邸 河口湖",
      "pick": false
     },
     {
      "cat": "2 Hidden gem",
      "name": "Sanrokuen",
      "food": "Fireside grill (irori) + hoto in a 150-year-old thatched farmhouse",
      "lab": "⚪ pork-free dishes",
      "st": "✅ open (closed 1 Jan only) · taxi 4 min",
      "q": "山麓園 河口湖",
      "pick": true
     },
     {
      "cat": "3 Cool design",
      "name": "Hoto Fudo Higashikoiji (white 'cloud' building)",
      "food": "Vegetable miso hoto noodles",
      "lab": "⚪ pork-free dishes (ask about the broth)",
      "st": "✅ 11:00–20:00 · taxi 8 min",
      "q": "ほうとう不動 東恋路店",
      "pick": false
     },
     {
      "cat": "4 Nice view",
      "name": "Fujisan-view Café, Natural Living Center (Oishi Park)",
      "food": "Japanese café, Fuji across the lake – best as your Oishi stop later",
      "lab": "⚪ pork-free dishes",
      "st": "✅ 9:15–16:15",
      "q": "河口湖自然生活館",
      "pick": false
     },
     {
      "cat": "5 Easy grab",
      "name": "Fuji Tempura Idaten (main store)",
      "food": "Tempura & Yoshida udon bowls",
      "lab": "⚪ pork-free dishes",
      "st": "⚠️ usually 10:00–22:00 · 3 min",
      "q": "冨士天ぷら いだ天 河口湖本店",
      "pick": false
     }
    ],
    "ride": [],
    "k": "f4_3"
   },
   {
    "name": "🧳 Drop bags at Fuji Lake Hotel",
    "q": "Fuji Lake Hotel",
    "t": "14:15",
    "mins": 20,
    "how": "Call <b>0555-72-2209</b>, then wait at <b>bus stop 10</b> (hotel shuttles) – van marked 富士レークホテル. Free, 5–10 min. Leave your bags, come back on the shuttle or walk (~10 min).",
    "see": "Ask the desk to <b>book a taxi for 6 Jan at 8:15</b>.",
    "tips": "",
    "ph": "",
    "lat": 35.50417,
    "lng": 138.76639,
    "r": 100,
    "kind": "move",
    "route": [],
    "ride": [
     "K3"
    ],
    "k": "f4_4"
   },
   {
    "name": "👘 Itchiku Kubota Art Museum",
    "q": "Itchiku Kubota Art Museum",
    "t": "14:45",
    "mins": 75,
    "how": "<b>Pay each bus ride with Suica</b> (tap on at the middle door, tap off at the front) – uses up your leftover Suica money instead of buying the ¥2,000 pass with cash. Station → Itchiku Kubota ¥440. Then <b>Red Line</b> from <b>stop 1</b> → stop 17 'Kubota Itchiku Bijutsukan' (21 min) → 3 min walk.",
    "see": "Kimono painted like landscapes, in stone buildings with a forest garden.",
    "tips": "✅ Open Mon 4 Jan, last entry 16:00 (closed Tue).",
    "ph": "kubota",
    "lat": 35.52736,
    "lng": 138.75976,
    "r": 200,
    "kind": "spot",
    "route": [
     [
      "Pyramid main hall – Itchiku's kimono collection",
      25,
      2
     ],
     [
      "Rock & forest garden",
      10,
      1
     ],
     [
      "Tea house with garden view",
      10,
      0
     ]
    ],
    "ride": [
     "K4"
    ],
    "k": "f4_5"
   },
   {
    "name": "🗻 Oishi Park – Fuji at sunset",
    "q": "Oishi Park Kawaguchiko",
    "t": "15:50",
    "mins": 60,
    "how": "Walk 13 min along the lake (or Red Line 2 stops).",
    "see": "Fuji across the lake as the sun goes down (~16:45).",
    "tips": "✅ Open 24 h. Bus back 17:27 / 17:57 (last 18:27) from 'Kawaguchiko Shizen Seikatsukan'.",
    "ph": "oishi",
    "lat": 35.52329,
    "lng": 138.74654,
    "r": 300,
    "kind": "spot",
    "route": [
     [
      "Lakeside promenade – Fuji across the water",
      10,
      2
     ],
     [
      "Flower beds framing Fuji (bare in winter)",
      8,
      1
     ],
     [
      "Natural Living Center terrace – the photo spot",
      15,
      0
     ]
    ],
    "ride": [],
    "k": "f4_6"
   },
   {
    "name": "♨️ Fuji Lake Hotel",
    "q": "Fuji Lake Hotel",
    "t": "18:45",
    "mins": 0,
    "how": "Red Line to Kawaguchiko Station → taxi (~5 min).",
    "see": "Buffet dinner must <b>start before 19:30</b>. Private hot spring bath. ~¥600 hot spring tax.",
    "tips": "",
    "ph": "",
    "lat": 35.50417,
    "lng": 138.76639,
    "r": 100,
    "kind": "move",
    "route": [],
    "ride": [
     "K5"
    ],
    "k": "f4_7"
   }
  ],
  "wx": [
   35.5,
   138.77
  ],
  "date": "2027-01-04",
  "wxname": "Kawaguchiko"
 },
 {
  "id": "f5",
  "title": "Tue 5 Jan · Fuji day",
  "intro": "Fuji is clearest in the morning – pagoda first.",
  "stops": [
   {
    "name": "⛩️ Chureito Pagoda",
    "q": "Chureito Pagoda Arakurayama Sengen Park",
    "t": "07:45",
    "mins": 130,
    "how": "Breakfast 7:00 → walk to Kawaguchiko Station → Fujikyu train <b>8:03 → Shimoyoshida ~8:15 (tap Suica, ¥305)</b> (next 9:00). One exit – turn left and follow the signs to Arakurayama Sengen Park (~10–15 min).",
    "see": "The classic Fuji + pagoda photo.",
    "tips": "✅ Open 24 h.",
    "ph": "chureito",
    "lat": 35.50107,
    "lng": 138.80189,
    "r": 300,
    "kind": "spot",
    "route": [
     [
      "Arakura Sengen shrine",
      10,
      2
     ],
     [
      "398 steps up (Sakuya-hime steps)",
      15,
      1
     ],
     [
      "Chureito Pagoda",
      10,
      2
     ],
     [
      "Observation deck – the postcard view",
      20,
      0
     ]
    ],
    "ride": [
     "K6"
    ],
    "k": "f5_0"
   },
   {
    "name": "🚡 Kachi Kachi Ropeway",
    "q": "Mt Fuji Panoramic Ropeway Kawaguchiko",
    "t": "10:30",
    "mins": 60,
    "how": "Train back to Kawaguchiko → walk 13 min (or Red Line to 'Yuransen/Ropeway Iriguchi' + 3 min).",
    "see": "3-min cable car up Mt Tenjo.",
    "tips": "✅ Operating. Last ride up 16:20.",
    "ph": "ropeway",
    "lat": 35.50378,
    "lng": 138.77441,
    "r": 250,
    "kind": "spot",
    "route": [
     [
      "Fujimi deck – Fuji + lake",
      20,
      2
     ],
     [
      "Tanuki teahouse",
      15,
      2
     ],
     [
      "Usagi rabbit shrine",
      5,
      0
     ]
    ],
    "ride": [
     "K7"
    ],
    "k": "f5_1"
   },
   {
    "name": "🍽 Early lunch 11:45 (station area)",
    "q": "",
    "t": "11:45",
    "mins": 60,
    "how": "",
    "see": "",
    "tips": "Tanuki teahouse at the ropeway top has dango and soft-serve as a snack.",
    "ph": "",
    "lat": 35.49835,
    "lng": 138.76861,
    "r": 300,
    "kind": "meal",
    "route": [],
    "meal": [
     {
      "cat": "1 Popular",
      "name": "Hoto Fudo (station front)",
      "food": "Vegetable miso hoto",
      "lab": "⚪ pork-free dishes (ask about the broth)",
      "st": "⚠️ usually 11:00–19:00 · 2 min",
      "q": "ほうとう不動 河口湖駅北店",
      "pick": false
     },
     {
      "cat": "2 Hidden gem",
      "name": "T&T Fujiyama Halal Restaurant",
      "food": "Halal hoto, fried chicken",
      "lab": "🟡 Muslim-friendly",
      "st": "⚠️ daytime · taxi 15 min",
      "q": "T&T Fujiyama Halal Restaurant",
      "pick": false
     },
     {
      "cat": "3 Cool design",
      "name": "Lake Bake",
      "food": "Old-house bakery café",
      "lab": "⚪ pork-free dishes",
      "st": "✅ open Tue 10:00–17:00 · near Oishi",
      "q": "Lake Bake Kawaguchiko",
      "pick": false
     },
     {
      "cat": "4 Nice view",
      "name": "Idaten Bettei",
      "food": "Tempura / Japanese set",
      "lab": "🟢 halal-certified",
      "st": "✅ 11:00–22:00 · 3 min",
      "q": "いだ天別邸 河口湖",
      "pick": true
     },
     {
      "cat": "5 Easy grab",
      "name": "APPLE PIE lab",
      "food": "Hot apple pie",
      "lab": "⚪ pork-free dishes",
      "st": "✅ 10:00–17:00 · 4 min",
      "q": "Apple Pie Lab Kawaguchiko",
      "pick": false
     }
    ],
    "ride": [],
    "k": "f5_2"
   },
   {
    "name": "🛖 Saiko Iyashi-no-Sato Nenba",
    "q": "Saiko Iyashi no Sato Nenba",
    "t": "13:10",
    "mins": 180,
    "how": "<b>Green Line</b> bus from stop 1, Kawaguchiko Station (13:10) → 'Saiko Iyashi-no-Sato Nenba' (40 min).",
    "see": "Thatched-roof village with Fuji behind.",
    "tips": "✅ 9:30–16:30. Bus back 16:40 (<b>last 17:40</b>).",
    "ph": "nenba",
    "lat": 35.50523,
    "lng": 138.66152,
    "r": 250,
    "kind": "spot",
    "route": [
     [
      "Thatched gateway & bridge – Fuji behind the roofs",
      5,
      2
     ],
     [
      "Pond and waterwheel",
      8,
      5
     ],
     [
      "Fuji-view slope at the top of the village",
      10,
      5
     ],
     [
      "Craft houses – pottery, washi, incense",
      20,
      0
     ]
    ],
    "ride": [
     "K8"
    ],
    "k": "f5_3"
   },
   {
    "name": "♨️ Back to Fuji Lake Hotel",
    "q": "Fuji Lake Hotel",
    "t": "17:30",
    "mins": 0,
    "how": "Green Line to the station → walk ~9 min or taxi.",
    "see": "Dinner before 19:30, hot spring.",
    "tips": "",
    "ph": "",
    "lat": 35.50417,
    "lng": 138.76639,
    "r": 100,
    "kind": "move",
    "route": [],
    "ride": [],
    "k": "f5_4"
   }
  ],
  "wx": [
   35.5,
   138.77
  ],
  "date": "2027-01-05",
  "wxname": "Kawaguchiko"
 },
 {
  "id": "f6",
  "title": "Wed 6 Jan · Home",
  "intro": "Flight UO871 Narita T2 16:55. Be at the airport by 13:55.",
  "stops": [
   {
    "name": "🚕 Taxi → 8:40 bus",
    "q": "Kawaguchiko Station",
    "t": "08:15",
    "mins": 25,
    "how": "Breakfast 7:00, check out, taxi at 8:15 (booked by the desk).",
    "see": "Fujikyu bus <b>8:40 → Busta Shinjuku 10:25</b> from <b>bus stop 3</b> (backup 7:40). Web ticket in the browser.",
    "tips": "✅ Confirmed on the official booking site.",
    "ph": "kawaguchikostn",
    "lat": 35.49835,
    "lng": 138.76861,
    "r": 250,
    "kind": "move",
    "route": [],
    "ride": [
     "K10"
    ],
    "k": "f6_0"
   },
   {
    "name": "🚄 Busta Shinjuku → Narita Express",
    "q": "Busta Shinjuku",
    "t": "10:25",
    "mins": 60,
    "how": "1. The bus arrives on <b>3F</b> (don't go up to 4F).<br>2. 3F links straight to JR <b>New South Gate</b> (新南改札), 2 min.<br>3. Buy the N'EX ticket (¥3,330) at a reserved-seat machine – Suica alone is NOT valid.<br>4. <b>Platform 5 or 6</b>. Latest train <b>11:38 → T2 12:54</b>. Get off at 空港第2ビル (Terminal 2), one stop before the end.",
    "see": "",
    "tips": "",
    "ph": "busta",
    "lat": 35.68814,
    "lng": 139.70079,
    "r": 250,
    "kind": "move",
    "route": [],
    "ride": [
     "K11"
    ],
    "k": "f6_1"
   },
   {
    "name": "✈️ Narita T2",
    "q": "Narita Airport Terminal 2",
    "t": "12:54",
    "mins": 0,
    "how": "From the B1 platform go up to <b>3F departures</b>.",
    "see": "HK Express check-in (reported counter C – check the screens).",
    "tips": "",
    "ph": "nex",
    "lat": 35.7732,
    "lng": 140.38721,
    "r": 500,
    "kind": "move",
    "route": [],
    "ride": [],
    "k": "f6_2"
   },
   {
    "name": "🍽 Lunch 13:15 (Narita T2)",
    "q": "",
    "t": "13:15",
    "mins": 60,
    "how": "",
    "see": "",
    "tips": "",
    "ph": "",
    "lat": 35.7732,
    "lng": 140.38721,
    "r": 300,
    "kind": "meal",
    "route": [],
    "meal": [
     {
      "cat": "1 Popular",
      "name": "Sojibo (4F)",
      "food": "Soba noodles",
      "lab": "🟢 halal-certified",
      "st": "✅ 7:00–21:00",
      "q": "そじ坊 成田空港 第2ターミナル",
      "pick": true
     },
     {
      "cat": "2 Hidden gem",
      "name": "La Toque (4F)",
      "food": "Japanese curry",
      "lab": "🟢 halal-certified (certified kitchen)",
      "st": "✅ 7:30–20:30",
      "q": "La Toque Narita Terminal 2",
      "pick": false
     },
     {
      "cat": "3 Cool design",
      "name": "Kanno Coffee (2F JAPAN FOOD HALL, after security)",
      "food": "Japanese coffee house, apron view",
      "lab": "⚪ pork-free dishes",
      "st": "✅ 7:30–22:00",
      "q": "神乃珈琲 成田空港第2ターミナル店",
      "pick": false
     },
     {
      "cat": "4 Nice view",
      "name": "Sushi Kyotatsu (2F, after security)",
      "food": "Sushi with runway view",
      "lab": "⚪ pork-free dishes",
      "st": "✅ 7:30–22:30",
      "q": "すし京辰 成田空港",
      "pick": false
     },
     {
      "cat": "5 Easy grab",
      "name": "Otaki soba / Tayutafu udon (2F JAPAN FOOD HALL, after security)",
      "food": "Stone-ground soba & udon",
      "lab": "⚪ pork-free dishes",
      "st": "✅ ~7:30–22:00",
      "q": "大瀧 成田空港 JAPAN FOOD HALL",
      "pick": false
     }
    ],
    "ride": [],
    "k": "f6_3"
   }
  ],
  "wx": [
   35.5,
   138.77
  ],
  "date": "2027-01-06",
  "wxname": "Kawaguchiko"
 }
];
