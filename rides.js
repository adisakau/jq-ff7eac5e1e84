// How-to-ride guides (researched 25 Dec 2026 from official operator sites).
const RIDES={
"T1": {
"id": "T1",
"title": "Narita Airport T2·3 (空港第2ビル) → Higashi-ginza (A11) — Keisei Access Express through to Toei Asakusa Line",
"steps": [
"After baggage claim and customs in Terminal 2, go down to B1F: the station is directly under the terminal, 空港第2ビル (Narita Airport Terminal 2·3). Follow 鉄道 / Railways / 京成線 (Keisei Line) signs.",
"At the gates, three gates sit side by side: JR (green), 京成本線 Keisei Main Line (blue) and 成田スカイアクセス線 Narita Sky Access Line (orange). Use the orange 成田スカイアクセス線 gate — Access Express runs on the Sky Access Line. Do not use the JR gate and do not use the blue 京成本線 gate.",
"Skyliner also uses the Sky Access platforms but needs a paid ライナー券 (liner ticket) and costs much more. You do not need it — walk past the Skyliner/ライナー券 counter.",
"Pay: tap your IC card (Suica/PASMO) at the gate; the adult through fare ¥1,318 is taken when you tap out at Higashi-ginza. No IC? Buy a paper through ticket to 東銀座 (Higashi-ginza) at the Keisei ticket machines (きっぷうりば): adult ¥1,330.",
"Go down to B2F, Platform 1 (1番線): sign 北総線・日暮里・京成上野・押上・都営浅草線方面. Do not go to Platform 2 (that is for Narita Airport Terminal 1).",
"Board an アクセス特急 (Access Express) marked 羽田空港 (Haneda Airport) or 西馬込 (Nishi-Magome) (other 京急 destinations such as 三崎口/京急久里浜 also pass Higashi-ginza). NEVER board an アクセス特急 marked 京成上野 (Keisei-Ueno) — it ends at Keisei-Ueno and does not enter the Asakusa Line. Do not board スカイライナー (Skyliner).",
"Your 31 Dec train: Keisei's timetable lists 19:18 アクセス特急 羽田空港 from 空港第2ビル on both the weekday and the Sat/holiday pattern. If you miss it, next Access Express: 19:58 (羽田空港), then 20:08 (西馬込) / 20:38 (羽田空港) — check the departure board.",
"The train runs straight onto the Toei Asakusa Line at 押上 (Oshiage) and then stops at every station. Stay on to 東銀座 (Higashi-ginza, A11) — about 75 min from the airport (approx.).",
"At Higashi-ginza follow yellow signs for A1出口 (Exit A1) up to the street. Hotel Musse Ginza Meitetsu is about 6 min on foot (hotel's own access info).",
"Etiquette: stand behind the yellow line and queue in the painted marks on the platform; let passengers off first; keep phone calls off the train."
],
"pay": "IC tap in at the orange 成田スカイアクセス線 gate and tap out at Higashi-ginza (A11): adult ¥1,318 through fare (Keisei + Toei). Paper through ticket: ¥1,330 adult. No express/liner surcharge on Access Express.",
"getoff": "Watch the display/announcements for 東銀座 (Higashi-ginza), station code A11 — the stop before it is 宝町 (Takarachō). English announcements name each station. From 押上 it is the 9th station.",
"signs": [
[
"成田スカイアクセス線",
"Narita Sukai Akusesu-sen",
"Narita Sky Access Line — orange gate sign and platform colour at 空港第2ビル B1F/B2F; this is the gate/train you want"
],
[
"京成本線",
"Keisei Honsen",
"Keisei Main Line — blue gate/platform; not for Access Express"
],
[
"JR線",
"JR-sen",
"JR Line — green gate; not this line"
],
[
"北総線・日暮里・京成上野・押上・都営浅草線方面",
"Hokusō-sen / Nippori / Keisei-Ueno / Oshiage / Toei Asakusa-sen hōmen",
"For Hokuso Line, Nippori, Keisei-Ueno, Oshiage & Toei Asakusa Line — Platform 1 sign at 空港第2ビル"
],
[
"アクセス特急 羽田空港",
"Akusesu Tokkyū Haneda Kūkō",
"Access Express for Haneda Airport — train destination display and timetable"
],
[
"スカイライナー",
"Sukai Rainā",
"Skyliner — different train, needs a paid ライナー券; not this one"
],
[
"A1出口",
"A1 deguchi",
"Exit A1 — yellow exit signs at Higashi-ginza"
]
],
"show": {
"jp": "アクセス特急の羽田空港行きは東銀座に止まりますか？",
"romaji": "Akusesu tokkyū no Haneda Kūkō yuki wa Higashi-ginza ni tomarimasu ka?",
"en": "Does the Access Express for Haneda Airport stop at Higashi-ginza?"
},
"sources": [
"https://www.keisei.co.jp/keisei/tetudou/skyliner/jp/traffic/express_fares.php",
"https://www.keisei.co.jp/keisei/tetudou/accessj/narita-airport-terminal2-3.php",
"https://www.keisei.co.jp/keisei/tetudou/stationmap/pdf/us/144.pdf",
"https://www.keisei.co.jp/information/files/info/20200213_153432034810.pdf",
"https://keisei.ekitan.com/naritaacs/timetable/station/682-6/d1",
"https://keisei.ekitan.com/naritaacs/timetable/station/222-10/d2",
"https://www.kotsu.metro.tokyo.jp/subway/stations/higashi-ginza.html",
"https://www.m-inn.com/ginza/access_guide/"
],
"unverified": [
"Delay-free arrival time ~75 min at Higashi-ginza is approximate — check Keisei's timetable on the day",
"31 Dec 2026 may run Keisei's Sat/holiday pattern; both patterns show 19:18 to Haneda, but confirm on the departure board",
"Platform/gate layout from Keisei's station map (2020) — confirm gate signs in the terminal",
"The stop before Higashi-ginza is 宝町 (Takarachō) — standard Asakusa Line order"
]
},
"T1b": {
"id": "T1b",
"title": "Alternative: Narita Airport T2 → Ginza by Limousine Bus (Courtyard by Marriott Tokyo Ginza stop)",
"steps": [
"Before boarding, buy a ticket: Terminal 2, 1F arrival lobby — bus ticket counter (バスカウンター / リムジンバスカウンター; Narita Airport lists T2 本館 1F counters open 06:30–23:00). Ticket machines and online booking (リムジンバス予約Web) also exist. Counter accepts cash, credit cards and transport IC cards.",
"Go outside on 1F to stop 17番のりば (Stop 17) — the Limousine stop for this route at T2 (T1 uses stop 10, T3 stop 9). Check the stop sign says 日比谷・銀座.",
"Buy/tell the staff your stop: コートヤード・マリオット銀座東武ホテル (Courtyard by Marriott Tokyo Ginza Hotel, Ginza 6-14-10) — the stop for the Ginza/Hibiya route, and the closest Limousine stop to your hotel.",
"Luggage: staff load suitcases into the luggage hold — max 2 per person, 30 kg each, up to 50×60×120 cm. Keep passports, valuables, phones/computers and ALL mobile batteries in the cabin (not allowed in the hold).",
"31 Dec departures from T2: 19:20 (arrives Courtyard 21:15) and 20:40 (arrives 22:30). The 19:20 is only realistic if you clear customs by about 19:10 — otherwise take 20:40.",
"At your stop the crew unload the suitcases; from the Courtyard (Ginza 6-chome) to Hotel Musse Ginza Meitetsu (Ginza 7-12-9) is roughly 10–15 min on foot (approx.) or a short taxi.",
"Etiquette: queue at the stop, hold your ticket/QR for the driver, no phone calls."
],
"pay": "Adult ¥3,100–3,600 one way (route fare range; child half). Buy at the T2 1F bus counter/machine or pre-book online; counter takes cash, credit card and transport IC.",
"getoff": "Drivers announce the stops. Your stop is コートヤード・マリオット銀座東武ホテル — it comes after 三井ガーデンホテル銀座プレミア and before the Toranomon stops. Watch the stop display and tell the driver when you board.",
"signs": [
[
"バス のりば",
"Basu noriba",
"Bus stop — outside on 1F of Terminal 2"
],
[
"17番のりば",
"Jū-nana-ban noriba",
"Stop No. 17 (T2) — Limousine stop for the Ginza/Hibiya route"
],
[
"日比谷・銀座",
"Hibiya / Ginza",
"Hibiya & Ginza area — route/stop name on the sign and ticket"
],
[
"コートヤード・マリオット銀座東武ホテル",
"Kōtoyādo Mariotto Ginza Tōbu Hoteru",
"Courtyard by Marriott Tokyo Ginza Hotel — your stop"
],
[
"手荷物",
"Tenimotsu",
"Luggage — at the luggage hold"
],
[
"トランクルーム",
"Toranku rūmu",
"Luggage hold (where suitcases go)"
]
],
"show": {
"jp": "コートヤード・マリオット銀座東武ホテルで降ります。荷物はトランクにお願いします。",
"romaji": "Kōtoyādo Mariotto Ginza Tōbu Hoteru de orimasu. Nimotsu wa toranku ni onegaishimasu.",
"en": "I'm getting off at Courtyard by Marriott Tokyo Ginza Hotel. Please put my luggage in the luggage hold."
},
"sources": [
"https://www.limousinebus.co.jp/ja/line/detail/Narita-Ginza/",
"https://www.limousinebus.co.jp/api/pdf?path=%2Fuploads%2F261001_kaisei_NRT_ginza_606e67e38c.pdf",
"https://www.limousinebus.co.jp/ja/busstop/detail/NaritaAirportTerminal2/",
"https://www.limousinebus.co.jp/ja/busstop/detail/Courtyard-MarriottTokyoGinzaHotel/",
"https://www.limousinebus.co.jp/file/guide_BaggageGuidelines_ja.pdf",
"https://www.narita-airport.jp/ja/service/transportation/bus-ticket/"
],
"unverified": [
"T2 stop number 17 (T1=10, T3=9) comes from Limousine/Narita stop listings; the official stop map is JS-rendered — confirm at the stop sign",
"Luggage-tag/claim-stub process is not described in Limousine's official baggage guide — ask staff at the kerb",
"Walk time from the Courtyard stop to Hotel Musse Ginza Meitetsu (~10–15 min) is an estimate",
"Counter location wording 本館1F from Narita Airport's bus counter page; counter names may differ by operator"
]
},
"T2": {
"id": "T2",
"title": "Ginza (G09) → Omotesando (G02) on the Ginza Line, then Chiyoda Line → Meiji-jingumae 'Harajuku' (C03), Exit 2",
"steps": [
"Enter Ginza Station at A3出口 (Exit A3) — the exit your hotel uses (about 6 min walk) on the Ginza 7-chome side. Go down to the ticket gates.",
"Tap in with IC, or buy a paper ticket to 明治神宮前〈原宿〉 (Meiji-jingumae 'Harajuku').",
"Follow orange 銀座線 (Ginza Line) signs for 渋谷方面 (for Shibuya) to Platform 1 (1番線 渋谷方面).",
"Ride 7 stops (~12 min) to 表参道 (Omotesando, G02): 新橋, 虎ノ門, 溜池山王, 赤坂見附, 青山一丁目, 外苑前, 表参道.",
"At Omotesando follow green 千代田線 (Chiyoda Line) signs for 代々木上原方面 (for Yoyogi-uehara). This is an in-station transfer inside the gates — do NOT tap your card.",
"Take Chiyoda Line Platform 1, 1 stop to 明治神宮前〈原宿〉 (Meiji-jingumae 'Harajuku', C03), then leave by Exit 2 (2番出口) — for JR Harajuku Station, Meiji Jingu and Yoyogi Park (Harajuku Gate).",
"Etiquette: queue on the platform marks, let people off first, phone on silent/no calls, keep 優先席 (priority seats) free."
],
"pay": "One continuous IC trip: tap in at Ginza, tap out only at Meiji-jingumae — adult ¥209 IC / ¥210 paper ticket (Ginza→Meiji-jingumae fare, whichever route you take). Do not tap out/in at Omotesando.",
"getoff": "Ginza Line: 'Omotesando' announced, code G02. Chiyoda Line: one stop, 'Meiji-jingumae, Harajuku' (C03) announced.",
"signs": [
[
"銀座線 渋谷方面",
"Ginza-sen Shibuya hōmen",
"Ginza Line for Shibuya — orange line, letter G, Platform 1 at Ginza"
],
[
"千代田線 代々木上原方面",
"Chiyoda-sen Yoyogi-uehara hōmen",
"Chiyoda Line for Yoyogi-uehara — green line, letter C, Platform 1 at Omotesando"
],
[
"明治神宮前〈原宿〉",
"Meiji-jingūmae (Harajuku)",
"Meiji-jingumae 'Harajuku' — your stop, C03"
],
[
"2番出口",
"Ni-ban deguchi",
"Exit 2 — JR Harajuku Station / Meiji Jingu / Yoyogi Park"
],
[
"A3出口",
"A3 deguchi",
"Exit A3 — Ginza Station exit nearest Hotel Musse Ginza Meitetsu"
]
],
"show": {
"jp": "明治神宮前〈原宿〉駅の2番出口はどちらですか？",
"romaji": "Meiji-jingūmae (Harajuku) eki no ni-ban deguchi wa dochira desu ka?",
"en": "Which way is Exit 2 at Meiji-jingumae 'Harajuku' station?"
},
"sources": [
"https://www.tokyometro.jp/station/ginza/index.html",
"https://www.tokyometro.jp/station/omote-sando/index.html",
"https://www.tokyometro.jp/station/meiji-jingumae/index.html",
"https://www.tokyometro.jp/info/files/20260414_jp.pdf",
"https://www.m-inn.com/ginza/access_guide/"
],
"unverified": [
"Platform numbers (Ginza 1, Omotesando Chiyoda 1) are from station diagrams; Tokyo Metro pages confirm directions only",
"Exit 2 nearby landmarks (JR Harajuku Station / Meiji Jingu / Yoyogi Park) are from station guidance sites",
"A3's exact street corner at Ginza 7-chome is from hotel access listings"
]
},
"T3": {
"id": "T3",
"title": "Omotesando (G02) → Shibuya (G01) on the Ginza Line — Hachiko Exit",
"steps": [
"At Omotesando follow orange 銀座線 signs to Platform 4 (4番線), 渋谷方面 (for Shibuya).",
"Ride 1 stop (~2 min) to 渋谷 (Shibuya, G01) — the end of the line.",
"Note: the Ginza Line platforms at Shibuya are above ground on the 3rd floor, not underground.",
"Tap out, then follow ハチ公口 (Hachiko Exit) / JR線 signs down to ground level (via Shibuya Scramble Square). The Hachiko statue is in ハチ公広場 (Hachiko Square) at the JR ハチ公口. Metro Exit 8 (8番出口) also comes up at Hachiko Square.",
"Etiquette: don't stop at the top of the escalator or in front of the gates; queue for lifts."
],
"pay": "IC tap in/out — adult ¥178 IC / ¥180 paper ticket (Omotesando→Shibuya, 1–6 km band).",
"getoff": "Shibuya is the terminus — everyone gets off; the English announcement says 'Shibuya, Shibuya'.",
"signs": [
[
"渋谷方面",
"Shibuya hōmen",
"for Shibuya — platform sign at Omotesando (Platform 4)"
],
[
"渋谷",
"Shibuya",
"Shibuya — last stop, G01"
],
[
"ハチ公口",
"Hachikō-guchi",
"Hachiko Exit — JR Shibuya's gate onto Hachiko Square; follow from the Metro concourse"
],
[
"8番出口",
"Hachi-ban deguchi",
"Exit 8 — Tokyo Metro exit opening onto Hachiko Square"
],
[
"ハチ公広場",
"Hachikō hiroba",
"Hachiko Square — where the Hachiko statue is"
]
],
"show": {
"jp": "ハチ公口はどこですか？",
"romaji": "Hachikō-guchi wa doko desu ka?",
"en": "Where is the Hachiko Exit?"
},
"sources": [
"https://www.tokyometro.jp/station/omote-sando/index.html",
"https://www.tokyometro.jp/station/shibuya/index.html",
"https://www.tokyometro.jp/news/2017/188196.html",
"https://www.tokyometro.jp/info/files/20260414_jp.pdf"
],
"unverified": [
"Exact walking route from the Ginza Line 3F gates to Hachiko Square (via Scramble Square) — follow signs; stations diagrams differ",
"¥178 fare is the 1–6 km band; official major-section table lists Shibuya–Shimbashi ¥178 and Shibuya–Ginza ¥209",
"Platform 4 at Omotesando is from station diagrams"
]
},
"T4": {
"id": "T4",
"title": "Shibuya (G01) → Ginza (G09) on the Ginza Line — Exit A3",
"steps": [
"At Shibuya the Ginza Line is on 3F: use Platform 1 or 2 (both are 浅草方面 / for Asakusa — Shibuya is the terminus).",
"Ride 8 stops (~15 min) to 銀座 (Ginza, G09): 表参道, 外苑前, 青山一丁目, 赤坂見附, 溜池山王, 虎ノ門, 新橋, 銀座.",
"Tap out and follow yellow signs for A3出口 (Exit A3) — Hotel Musse Ginza Meitetsu is about 6 min on foot.",
"Etiquette: let passengers off first; no phone calls; priority seats (優先席) stay free."
],
"pay": "IC tap in/out — adult ¥209 IC / ¥210 paper ticket (Shibuya→Ginza).",
"getoff": "'Ginza' is announced in English; code G09. It is the 8th stop from Shibuya, straight after 新橋 (Shimbashi).",
"signs": [
[
"浅草方面",
"Asakusa hōmen",
"for Asakusa — direction from Shibuya (both platforms 1 & 2)"
],
[
"銀座",
"Ginza",
"Ginza — your stop, G09"
],
[
"A3出口",
"A3 deguchi",
"Exit A3 — Ginza 7-chome / hotel side"
]
],
"show": {
"jp": "A3出口はどちらですか？",
"romaji": "A3 deguchi wa dochira desu ka?",
"en": "Which way is Exit A3?"
},
"sources": [
"https://www.tokyometro.jp/station/shibuya/index.html",
"https://www.tokyometro.jp/station/ginza/index.html",
"https://www.tokyometro.jp/info/files/20260414_jp.pdf",
"https://www.m-inn.com/ginza/access_guide/"
],
"unverified": [
"Platforms 1 & 2 at Shibuya both for Asakusa — from station diagrams; Tokyo Metro page lists 浅草方面 only",
"A3 street location is from hotel access listings"
]
},
"T5": {
"id": "T5",
"title": "Ginza (G09) → Ueno (G16) on the Ginza Line — Exit 7 for Ueno Park",
"steps": [
"Enter Ginza Station at Exit A3 and follow orange 銀座線 signs to Platform 2 (2番線), 浅草方面 (for Asakusa).",
"Ride 7 stops (~12 min) to 上野 (Ueno, G16): 京橋, 日本橋, 三越前, 神田, 末広町, 上野広小路, 上野.",
"Tap out and follow yellow signs for 7番出口 (Exit 7) — 上野恩賜公園 (Ueno Park) is about 2 min on foot (same side as JR's 不忍口 / Shinobazu exit).",
"Etiquette: queue in the platform marks; keep the priority seats free; no phone calls."
],
"pay": "IC tap in/out — adult ¥178 IC / ¥180 paper ticket (Ginza→Ueno).",
"getoff": "'Ueno' is announced; code G16. It is the 7th stop from Ginza, after 上野広小路 (Ueno-hirokoji).",
"signs": [
[
"浅草方面",
"Asakusa hōmen",
"for Asakusa — Platform 2 at Ginza"
],
[
"上野",
"Ueno",
"Ueno — your stop, G16"
],
[
"7番出口",
"Nana-ban deguchi",
"Exit 7 — Ueno Park / Shinobazu side"
],
[
"上野恩賜公園",
"Ueno Onshi Kōen",
"Ueno Park — what Exit 7 leads to"
]
],
"show": {
"jp": "上野恩賜公園はどちらですか？",
"romaji": "Ueno Onshi Kōen wa dochira desu ka?",
"en": "Which way is Ueno Park?"
},
"sources": [
"https://www.tokyometro.jp/station/ginza/index.html",
"https://www.tokyometro.jp/station/ueno/index.html",
"https://www.tokyometro.jp/info/files/20260414_jp.pdf"
],
"unverified": [
"Platform 2 (Asakusa) at Ginza is from station diagrams",
"Exit 7 → Ueno Park walking time (~2 min) and '弁天門' wording are from guide sites",
"¥178 fare confirmed in official Tokyo Metro major-section fare table (Ueno–Ginza ¥178/¥180)"
]
},
"T6": {
"id": "T6",
"title": "Nippori → Ueno on the JR Yamanote Line (Platform 10, 外回り), transfer to Tokyo Metro Ginza Line, Ueno → Asakusa (G19), Exit 1",
"steps": [
"At JR Nippori enter through 北改札 (North Gate) or 南改札 (South Gate). If you arrive on the Keisei Line, come out of 京成線のりかえ口 (Keisei transfer gate) and follow 'JR線' signs.",
"Take Yamanote Line Platform 10 (10番線) — 外回り (soto-mawari, outer loop) 上野・東京方面 (for Ueno & Tokyo). Do NOT take Platform 11, which is 内回り (uchi-mawari, inner loop) for Ikebukuro & Shinjuku.",
"Ride 2 stops (~4 min) to 上野 (Ueno, JY27): 日暮里 JY25 → 鶯谷 (Uguisudani, JY26) → 上野. JR fare adult ¥155 IC / ¥160 ticket.",
"At Ueno follow 中央改札 (Central Gate) signs — the main 1F gate — go out of JR there, then follow 東京メトロ 銀座線 (Tokyo Metro Ginza Line) signs down to the Metro gates (separate company, separate gates): tap out of JR and tap in again at the Metro gate.",
"Take Ginza Line Platform 2 (2番線), 浅草方面 (for Asakusa): 3 stops (~5 min) — 稲荷町 (Inaricho), 田原町 (Tawaramachi), 浅草 (Asakusa, G19). Metro fare adult ¥178 IC / ¥180 ticket.",
"At 浅草 follow signs for 1番出口 (Exit 1) — 雷門 (Kaminarimon) is about 2 min walk.",
"Etiquette: let passengers off first; on JR queue on the platform marks; keep phone calls off the train; priority seats free."
],
"pay": "Two separate tickets/fares: JR Nippori→Ueno adult ¥155 IC (¥160 paper ticket, JR East fare revision 14 Mar 2026) + Tokyo Metro Ueno→Asakusa adult ¥178 IC (¥180 paper ticket). Tap out at JR Ueno, tap in at the Metro Ginza Line gate.",
"getoff": "JR: 'Ueno' (JY27) announced after 鶯谷 Uguisudani. Metro: 浅草 (Asakusa, G19) is the end of the Ginza Line — everyone gets off; announced 'Asakusa'.",
"signs": [
[
"北改札 / 南改札",
"Kita kaisatsu / Minami kaisatsu",
"North Gate / South Gate — JR Nippori's ticket gates"
],
[
"京成線のりかえ口",
"Keisei-sen norikae-guchi",
"Keisei Line transfer gate — JR Nippori gate leading to/from Keisei"
],
[
"山手線 外回り 上野・東京方面",
"Yamanote-sen soto-mawari Ueno / Tōkyō hōmen",
"Yamanote Line outer loop for Ueno & Tokyo — Platform 10 at Nippori (this is your direction)"
],
[
"山手線 内回り 池袋・新宿方面",
"Yamanote-sen uchi-mawari Ikebukuro / Shinjuku hōmen",
"Yamanote Line inner loop for Ikebukuro & Shinjuku — Platform 11 (wrong way)"
],
[
"中央改札",
"Chūō kaisatsu",
"Central Gate — JR Ueno's main 1F gate to the Metro lines"
],
[
"東京メトロ 銀座線",
"Tōkyō Metoro Ginza-sen",
"Tokyo Metro Ginza Line — follow down from JR Ueno"
],
[
"浅草方面",
"Asakusa hōmen",
"for Asakusa — Platform 2 at Metro Ueno"
],
[
"1番出口",
"Ichi-ban deguchi",
"Exit 1 — at Asakusa, leads to Kaminarimon"
],
[
"雷門",
"Kaminarimon",
"Kaminarimon (Thunder Gate) — Senso-ji's main gate, by Exit 1"
]
],
"show": {
"jp": "中央改札はどちらですか？ 東京メトロ銀座線に乗り換えたいです。",
"romaji": "Chūō kaisatsu wa dochira desu ka? Tōkyō Metoro Ginza-sen ni norikae-tai desu.",
"en": "Which way is the Central Gate? I want to transfer to the Tokyo Metro Ginza Line."
},
"sources": [
"https://www.jreast.co.jp/estation/station/info.aspx?StationCd=1184",
"https://timetables.jreast.co.jp/2612/timetable/tt1184/1184030.html",
"https://timetables.jreast.co.jp/2612/timetable/tt1184/1184040.html",
"https://www.jreast.co.jp/2026unchin-kaitei/assets/pdf/pamphlet.pdf",
"https://www.tokyometro.jp/station/ueno/index.html",
"https://www.tokyometro.jp/station/asakusa/index.html",
"https://www.tokyometro.jp/info/files/20260414_jp.pdf"
],
"unverified": [
"Nippori Platform 10 (Yamanote 外回り) is from station maps/blog diagrams; JR East's timetable page confirms 外回り/上野・東京方面 but doesn't print the platform number",
"Metro Ueno Platform 2 for Asakusa is from station diagrams",
"Transfer walk JR Ueno → Metro Ginza Line ~5–7 min (estimate)",
"Asakusa Exit 1 → Kaminarimon ~2 min: from Tokyo Metropolitan tourism guide (starts at Exit 1) and local guides"
]
},
"T7": {
"id": "T7",
"title": "Asakusa (G19) → Ginza (G09) on the Ginza Line — Exit A3",
"steps": [
"At Asakusa (Ginza Line terminus) take Platform 1 or 2 — both are 渋谷方面 (for Shibuya).",
"Ride 10 stops (~17 min) to 銀座 (Ginza, G09): 田原町, 稲荷町, 上野, 上野広小路, 末広町, 神田, 三越前, 日本橋, 京橋, 銀座.",
"Tap out and follow yellow signs for A3出口 (Exit A3) — Hotel Musse Ginza Meitetsu is about 6 min on foot.",
"Etiquette: queue for the doors, let people off first, no phone calls, priority seats free."
],
"pay": "IC tap in/out — adult ¥209 IC / ¥210 paper ticket (Asakusa→Ginza).",
"getoff": "'Ginza' announced; code G09, the 10th stop from Asakusa, straight after 京橋 (Kyobashi).",
"signs": [
[
"渋谷方面",
"Shibuya hōmen",
"for Shibuya — direction from Asakusa (Platforms 1 & 2)"
],
[
"銀座",
"Ginza",
"Ginza — your stop, G09"
],
[
"A3出口",
"A3 deguchi",
"Exit A3 — Ginza 7-chome / hotel side"
]
],
"show": {
"jp": "A3出口はどちらですか？",
"romaji": "A3 deguchi wa dochira desu ka?",
"en": "Which way is Exit A3?"
},
"sources": [
"https://www.tokyometro.jp/station/asakusa/index.html",
"https://www.tokyometro.jp/station/ginza/index.html",
"https://www.tokyometro.jp/info/files/20260414_jp.pdf",
"https://www.m-inn.com/ginza/access_guide/"
],
"unverified": [
"Platforms 1 & 2 at Asakusa both for Shibuya — from station diagrams",
"A3 street location is from hotel access listings"
]
},
"T8": {
"id": "T8",
"title": "Higashi-ginza (A11) → Daimon (A09) on the Toei Asakusa Line — Exit A6",
"steps": [
"At Toei Asakusa Line Higashi-ginza (A11) take Platform 1 (1番線), 西馬込・羽田空港方面 (for Nishi-Magome / Haneda Airport / Keikyu). Platform 2 is for 押上・成田空港 (Oshiage / Narita) — the opposite way.",
"Ride 2 stops (~3 min) to 大門 (Daimon, A09): 新橋 (Shimbashi, A10), 大門.",
"Exit A6 (A6出口) — toward 芝公園・増上寺・芝大神宮・慶応義塾大学薬学部 (Shiba Park, Zojo-ji, Shiba Daijingu). Zojo-ji is about 5 min on foot.",
"Toei is a different company from Tokyo Metro, but Suica/PASMO works identically: tap in at Higashi-ginza, tap out at Daimon; the fare is charged once.",
"Etiquette: line up on the platform marks, no phone calls, priority seats free."
],
"pay": "IC tap in/out — adult ¥178 IC / ¥180 paper ticket (under 4 km, Toei fare table). Paper tickets are sold at Toei ticket machines; IC is the same Suica/PASMO card you use on Metro and JR.",
"getoff": "'Daimon' announced; code A09. It is the 2nd stop from Higashi-ginza, after 新橋 (Shimbashi).",
"signs": [
[
"都営浅草線 西馬込・羽田空港方面",
"Toei Asakusa-sen Nishi-Magome / Haneda Kūkō hōmen",
"Toei Asakusa Line (rose colour, letter A) for Nishi-Magome & Haneda Airport — Platform 1 at Higashi-ginza"
],
[
"押上・成田空港方面",
"Oshiage / Narita Kūkō hōmen",
"for Oshiage & Narita Airport — Platform 2 (wrong way for this leg)"
],
[
"大門",
"Daimon",
"Daimon — your stop, A09"
],
[
"A6出口",
"A6 deguchi",
"Exit A6 — Shiba Park / Zojo-ji / Shiba Daijingu side"
]
],
"show": {
"jp": "A6出口はどちらですか？",
"romaji": "A6 deguchi wa dochira desu ka?",
"en": "Which way is Exit A6?"
},
"sources": [
"https://www.kotsu.metro.tokyo.jp/subway/stations/higashi-ginza.html",
"https://www.kotsu.metro.tokyo.jp/subway/timetable/asakusa/A11SD.html",
"https://www.kotsu.metro.tokyo.jp/subway/stations/daimon.html",
"https://www.kotsu.metro.tokyo.jp/pickup_information/news/pdf/2026/sub_i_2026030212414_h_01.pdf",
"https://www.kotsu.metro.tokyo.jp/subway/fare/regular.html"
],
"unverified": [
"Higashi-ginza Platform 1 = Nishi-Magome/Haneda is from station diagrams and Toei's timetable direction title (Toei's timetable page lists '西馬込・羽田空港・京急線方面')",
"A6 exit reopened 7 Mar 2026 per Toei notice — confirm it is open on the day",
"A6 destination list (Zojo-ji, Shiba Park) from exit listings; Zojo-ji official says Daimon Station 5 min walk"
]
},
"T9": {
"id": "T9",
"title": "Akabanebashi (E21) → Roppongi (E23) on the Toei Oedo Line — Exit 3",
"steps": [
"At Akabanebashi take Platform 2 (2番線) — 六本木・都庁前方面 (for Roppongi & Tochomae). Platform 1 is 大門・両国方面. The Oedo Line platforms are downstairs (take lift/escalator to the platform).",
"Ride 2 stops (~4 min) to 六本木 (Roppongi, E23): 麻布十番 (Azabu-juban, E22), 六本木.",
"Roppongi's Oedo Line platform is one of the deepest in Tokyo — allow 3–5 extra minutes for the long escalators/lifts up to the concourse and Exit 3.",
"Exit 3 (3番出口) — for 六本木ヒルズ (Roppongi Hills) / 六本木交差点 (Roppongi crossing), about 4–6 min walk to Roppongi Hills.",
"Etiquette: stand to the left on escalators (Tokyo custom), no phone calls on the train, priority seats free."
],
"pay": "IC tap in/out — adult ¥178 IC / ¥180 paper ticket (under 4 km, Toei fare table). Suica/PASMO works the same as on Metro/JR.",
"getoff": "'Roppongi' announced; code E23. It is the 2nd stop from Akabanebashi, after 麻布十番 (Azabu-juban).",
"signs": [
[
"都営大江戸線 六本木・都庁前方面",
"Toei Ōedo-sen Roppongi / Tochōmae hōmen",
"Toei Oedo Line (magenta, letter E) for Roppongi & Tochomae — Platform 2 at Akabanebashi"
],
[
"大門・両国方面",
"Daimon / Ryōgoku hōmen",
"for Daimon & Ryogoku — Platform 1 (wrong way)"
],
[
"六本木",
"Roppongi",
"Roppongi — your stop, E23"
],
[
"3番出口",
"San-ban deguchi",
"Exit 3 — Roppongi Hills / Roppongi crossing side"
],
[
"六本木ヒルズ",
"Roppongi Hiruzu",
"Roppongi Hills"
]
],
"show": {
"jp": "3番出口はどちらですか？",
"romaji": "San-ban deguchi wa dochira desu ka?",
"en": "Which way is Exit 3?"
},
"sources": [
"https://www.kotsu.metro.tokyo.jp/subway/stations/akabanebashi.html",
"https://www.kotsu.metro.tokyo.jp/subway/timetable/oedo/E21BD.html",
"https://www.kotsu.metro.tokyo.jp/subway/fare/regular.html",
"https://www.kotsu.metro.tokyo.jp/about/safety/pervert_measures.html"
],
"unverified": [
"Akabanebashi Platform 2 = Roppongi/Tochomae is from station diagrams and Toei's timetable title ('赤羽橋 平日：六本木・都庁前方面')",
"Exit 3 → Roppongi Hills walk time (4–6 min) is an estimate from guide sites",
"Oedo Line women-only car runs weekday mornings only (Toei); 3 Jan is a Sunday so not in effect"
]
},
"T10": {
"id": "T10",
"title": "Roppongi (H04) → Ginza (H08) on the Tokyo Metro Hibiya Line — Exit B7 (Maison Hermès)",
"steps": [
"At Tokyo Metro Roppongi (Hibiya Line, silver/grey, letter H) take Platform 2 (2番線), 北千住方面 (for Kita-Senju / Ueno direction). Platform 1 is 中目黒方面 (for Naka-Meguro).",
"Ride 4 stops (~8 min) to 銀座 (Ginza, H08): 神谷町 (Kamiyacho, H05), 霞ケ関 (Kasumigaseki, H06), 日比谷 (Hibiya, H07), 銀座 (Ginza, H08).",
"Tap out and follow yellow signs for B7出口 (Exit B7) — it is directly connected to 銀座メゾンエルメス (Maison Hermès Ginza), 銀座5-4-1.",
"Etiquette: queue on the platform marks; no phone calls; priority seats free. On weekday mornings only, the Hibiya Line has a 女性専用車 (women-only car) — 1 Jan 2027 is a holiday so it won't be in force.",
"Note: Toei Oedo Line Roppongi has its own separate gates, linked to Tokyo Metro (Hibiya Line) Roppongi by underground passage — if you arrive on the Oedo Line, follow signs to the Hibiya Line gates."
],
"pay": "IC tap in/out — adult ¥178 IC / ¥180 paper ticket (under 6 km band).",
"getoff": "'Ginza' announced; code H08. It is the 4th stop from Roppongi, straight after 日比谷 (Hibiya).",
"signs": [
[
"日比谷線 北千住方面",
"Hibiya-sen Kita-Senju hōmen",
"Hibiya Line for Kita-Senju (via Ginza/Ueno) — Platform 2 at Roppongi"
],
[
"日比谷線 中目黒方面",
"Hibiya-sen Naka-meguro hōmen",
"Hibiya Line for Naka-Meguro — Platform 1 (wrong way)"
],
[
"銀座",
"Ginza",
"Ginza — your stop, H08"
],
[
"B7出口",
"B7 deguchi",
"Exit B7 — direct connection to Maison Hermès Ginza"
],
[
"メゾン エルメス",
"Mezon Erumesu",
"Maison Hermès — landmark at Exit B7"
]
],
"show": {
"jp": "B7出口はどちらですか？",
"romaji": "B7 deguchi wa dochira desu ka?",
"en": "Which way is Exit B7?"
},
"sources": [
"https://www.tokyometro.jp/station/roppongi/index.html",
"https://www.tokyometro.jp/station/ginza/index.html",
"https://www.tokyometro.jp/info/files/20260414_jp.pdf",
"https://www.tokyometro.jp/safety/attention/women/index.html"
],
"unverified": [
"Platform 2 (Kita-Senju) at Roppongi is from station diagrams",
"Exit B7 direct connection to Maison Hermès is from department/art listings (Maison Hermès is at 5-4-1 Ginza)",
"¥178 fare inferred from 1–6 km band; official major-section table does not list Roppongi–Ginza"
]
},
"T11": {
"id": "T11",
"title": "Tokyo (M17) → Ginza (M16) on the Tokyo Metro Marunouchi Line — Exit A3 (optional)",
"steps": [
"At Tokyo Metro 東京 (Tokyo) station (Marunouchi Line, red, letter M) take Platform 1 (1番線), 荻窪方面 (for Ogikubo / Shinjuku). Platform 2 is 池袋方面 (Ikebukuro).",
"Ride 1 stop (~2 min) to 銀座 (Ginza, M16).",
"Tap out and follow yellow signs for A3出口 (Exit A3) — same hotel-side exit as the Ginza Line.",
"Etiquette: let people off first; no phone calls; priority seats free."
],
"pay": "IC tap in/out — adult ¥178 IC / ¥180 paper ticket (Tokyo→Ginza, official major-section fare table).",
"getoff": "'Ginza' announced; code M16. One stop from Tokyo, straight after 東京.",
"signs": [
[
"丸ノ内線 荻窪方面",
"Marunouchi-sen Ogikubo hōmen",
"Marunouchi Line for Ogikubo/Shinjuku — Platform 1 at Tokyo"
],
[
"丸ノ内線 池袋方面",
"Marunouchi-sen Ikebukuro hōmen",
"Marunouchi Line for Ikebukuro — Platform 2 (wrong way)"
],
[
"銀座",
"Ginza",
"Ginza — your stop, M16"
],
[
"A3出口",
"A3 deguchi",
"Exit A3 — Ginza 7-chome / hotel side"
]
],
"show": {
"jp": "A3出口はどちらですか？",
"romaji": "A3 deguchi wa dochira desu ka?",
"en": "Which way is Exit A3?"
},
"sources": [
"https://www.tokyometro.jp/station/tokyo/index.html",
"https://www.tokyometro.jp/station/ginza/index.html",
"https://www.tokyometro.jp/info/files/20260414_jp.pdf",
"https://www.m-inn.com/ginza/access_guide/"
],
"unverified": [
"Platform 1 (Ogikubo) at Tokyo is from station diagrams; Tokyo Metro page lists 荻窪方面/池袋方面 only",
"¥178/¥180 confirmed in official major-section fare table (東京駅→銀座駅 ¥178/¥180, 2 min)"
]
},
"G1": {
"id": "G1",
"title": "IC cards, top-ups, short balance and sign words you will see everywhere",
"steps": [
"iPhone users: add Suica in Apple Wallet (Add card → Transit card → Japan → Suica) and top up with Apple Pay. Alternatively JR East's free Welcome Suica Mobile app (iPhone) issues a Suica in the app; it needs location on and works best once you are in Japan.",
"Physical card: buy a Welcome Suica at 空港第2ビル駅 (Narita Airport T2·3) or 成田空港駅 (T1) — dedicated Welcome Suica machines or the JR East 駅たびコンシェルジュ counter; also Tokyo/Ueno/Shibuya/Shinjuku/Ikebukuro/Yokohama stations and JAPAN RAIL CAFE. Cost ¥1,000/¥2,000/¥3,000/¥4,000/¥5,000/¥10,000, no deposit, 1 per person, valid 28 days from purchase day, no refund.",
"Welcome Suica vs iPhone Suica: Welcome Suica is a physical card, topped up in CASH only (ticket machines, のりこし精算機, or Seven Bank ATMs at 7-Eleven) up to ¥20,000. iPhone Suica lives in Apple Wallet and can be topped up with your Apple Pay card, and doesn't expire in 28 days.",
"Android bought outside Japan: as of Dec 2026 Mobile Suica needs a Japanese-market Osaifu-Keitai phone. JR East has announced overseas-model Samsung Galaxy phones will support Suica from 2027 onwards — so do not rely on an overseas Android for this trip; use iPhone Suica or a physical Welcome Suica.",
"Tap in, tap out: tap your card on the reader at the entry gate, then tap again at the exit gate; the fare is worked out automatically. When changing between Tokyo Metro lines inside the gates (e.g. Ginza Line→Chiyoda Line at Omotesando) do NOT tap — only tap when you enter and when you finally leave.",
"Top up (チャージ): at ticket machines (自動券売機 / 多機能券売機) or fare-adjustment machines (のりこし精算機), cash for Welcome Suica; balance limit ¥20,000.",
"Not enough balance: the exit gate won't open. Go to the 精算機 (fare adjustment machine) beside the gates, put your card in/tap it, pay the shortfall in cash, then tap out again. (Same machines also let you charge.)",
"One card, many companies: Suica/PASMO works on Tokyo Metro, Toei, JR East, Keisei and buses. When you change companies (e.g. JR Ueno → Tokyo Metro Ueno), tap out at the first company's gate and tap in at the next; the fares are charged separately. On through trains (Narita Access Express) you tap in at the airport and out once at Higashi-ginza.",
"Etiquette: queue in the marks on the platform and stand behind the yellow line; let passengers off first; 優先席 (priority seats) stay free for elderly/pregnant/disabled; no phone calls on trains (silent mode); don't block doors with bags; keep backpacks in front or on the floor.",
"Ticket machines have an English button (top-right). You can buy paper tickets for single trips if you prefer not to use IC; Metro tickets are priced ¥180/¥210/¥260/¥300/¥330 (adult) by distance, and Toei ¥180/¥220/¥280... by distance."
],
"pay": "IC fare examples on this trip: Keisei+Toei through ¥1,318 (paper ¥1,330), Tokyo Metro ¥178–¥209 IC (¥180–¥210 paper), Toei ¥178 IC (¥180 paper), JR Nippori–Ueno ¥155 IC (¥160 paper), Limousine bus ¥3,100–3,600. Paper tickets are available everywhere; IC is faster and avoids fare-machine queues.",
"getoff": "Not a ride — see the sign list below for what to look for. Key rule: 出口 = exit, 方面 = 'for …' direction, 番線/のりば = platform number.",
"signs": [
[
"出口",
"Deguchi",
"Exit — yellow signs at every station"
],
[
"改札 / 改札口",
"Kaisatsu / Kaisatsu-guchi",
"Ticket gate(s) — where you tap in/out"
],
[
"乗換",
"Norikae",
"Transfer — signs pointing to another line"
],
[
"方面",
"Hōmen",
"'for / bound for' — direction wording on platform signs, e.g. 渋谷方面 Shibuya hōmen"
],
[
"普通 / 各駅停車",
"Futsū / Kakueki teisha",
"Local train — stops at every station"
],
[
"快速",
"Kaisoku",
"Rapid — skips some stations (not on Tokyo Metro; JR/Keisei)"
],
[
"急行",
"Kyūkō",
"Express — skips more stations"
],
[
"優先席",
"Yūsenseki",
"Priority seats — leave free for those who need them"
],
[
"精算機",
"Seisan-ki",
"Fare adjustment machine — pay a shortfall before exiting"
],
[
"チャージ",
"Chāji",
"Top up / recharge your IC card"
],
[
"女性専用車",
"Josei sen'yō sha",
"Women-only car — weekday morning rush only, marked in pink on platforms/cars"
],
[
"のりば / 番線",
"Noriba / Bansen",
"Boarding point / platform (track) number"
],
[
"入口",
"Iriguchi",
"Entrance — at station street entrances"
],
[
"スカイライナー / ライナー券",
"Sukai Rainā / Rainā-ku",
"Skyliner / Skyliner liner ticket — not needed for Access Express"
],
[
"押上",
"Oshiage",
"Oshiage — where the Keisei Access Express joins the Toei Asakusa Line"
],
[
"改札内",
"Kaisatsu-nai",
"Inside the ticket gates — means you don't need to tap again"
]
],
"show": {
"jp": "すみません、このICカードにチャージできますか？",
"romaji": "Sumimasen, kono IC kādo ni chāji dekimasu ka?",
"en": "Excuse me, can I top up this IC card?"
},
"sources": [
"https://www.jreast.co.jp/multi/welcomesuica/purchase.html",
"https://www.jreast.co.jp/suica/ic/use/chrg/",
"https://www.jreast.co.jp/en/multi/welcomesuicamobile/",
"https://www.jreast.co.jp/press/2026/20260421_ho02.pdf",
"https://support.apple.com/en-us/108772",
"https://www.tokyometro.jp/ticket/types/regular/index.html",
"https://www.tokyometro.jp/safety/attention/women/index.html",
"https://www.kotsu.metro.tokyo.jp/subway/fare/regular.html",
"https://www.kotsu.metro.tokyo.jp/about/safety/pervert_measures.html"
],
"unverified": [
"'Overseas Android can't add Mobile Suica' = current state as of Dec 2026; JR East's 21 Apr 2026 release only says overseas Samsung Galaxy phones will support Suica from 2027 — check your exact phone",
"Whether your overseas credit card is accepted for Apple Pay Suica top-up varies by card issuer",
"Welcome Suica stock at 空港第2ビル駅 machines is not guaranteed — one per person, while stocks last",
"Etiquette wording is general guidance, not railway regulation; check the official notices on the platform"
]
},
"F0": {
"id": "F0",
"title": "Rural bus basics (Fujikyu route & sightseeing buses) — 整理券, fare board, 両替, etiquette",
"steps": [
"Board at the MIDDLE door (中扉 chūbyō). The FRONT door (前扉 maedō) is the exit only. There is no conductor — the driver watches a mirror.",
"Cash: take one numbered ticket (整理券 seiriken) from the dispenser just inside the middle door. One per person. IC users do NOT take a ticket.",
"IC (Suica/PASMO and all national transport IC cards): tap the reader by the middle door when you get on, and tap again at the front door when you get off. Mobile Suica and Apple Pay Suica both work.",
"Watch the fare board (運賃表 unchin-hyō) at the front. It shows ticket numbers down one side and the fare for that ticket from the current stop; the number grows as the bus moves.",
"Press a stop button (降車ボタン kōsha botan) when your stop is announced or appears on the screen. Buttons are on the wall, window frame and handrails; the panel lights red and says 次とまります (tsugi tomarimasu, 'next stop').",
"Get off through the front door. Cash: drop the exact fare plus your 整理券 into the fare box (運賃箱). If you only have a ¥1,000 note or ¥500/¥100/¥50 coins, break them first in the change machine (両替機 ryōgae-ki) built into the fare box — 2,000/5,000/10,000-yen notes are not accepted. No change is given for the fare itself.",
"Never use the 両替機 while the bus is moving — drivers ask you to wait until it is stopped.",
"Etiquette: phone on silent, no voice calls, no loud talking; no smoking (including heated cigarettes); rucksacks on your front or on the floor; don't eat smelly food. Say すみません (sumimasen) to squeeze past, and ありがとうございました (arigatō gozaimashita) when you get off.",
"Drivers generally speak no English. Have your stop name written in Japanese or show the map on your phone. 'Does this bus go to X?' = このバスはXに行きますか？ (Kono basu wa X ni ikimasu ka?)",
"At the stop: queue at the pole sign for your line. Destination is on the front and side of the bus (方向幕 hōkōmaku)."
],
"pay": "Cash: exact fare at the front when leaving (整理券 + fare box; ¥1,000 notes and ¥500/¥100/¥50 coins can be broken in the 両替機, no change given). Or IC: tap at the middle door on boarding, tap at the front door on leaving.",
"getoff": "Press 降車ボタン when your stop is called/displayed, then leave through the front door and pay there.",
"signs": [
[
"整理券",
"seiriken",
"Numbered ticket dispenser inside the middle door"
],
[
"運賃表",
"unchin-hyō",
"Fare board at the front of the bus"
],
[
"降車ボタン",
"kōsha botan",
"Stop button on wall/window frame/handrail"
],
[
"次とまります",
"tsugi tomarimasu",
"Red 'next stop' light on the stop-button panel"
],
[
"両替機",
"ryōgae-ki",
"Change machine on the fare box"
],
[
"中扉",
"chūbyō",
"Middle door = boarding door"
],
[
"前扉",
"maedō",
"Front door = exit door"
],
[
"方向幕",
"hōkōmaku",
"Destination sign on front/side of bus"
],
[
"運賃箱",
"unchin-bako",
"Fare box at the front door"
]
],
"show": {
"jp": "このバスは久保田一竹美術館に行きますか？",
"romaji": "Kono basu wa Kubota Itchiku Bijutsukan ni ikimasu ka?",
"en": "Does this bus go to the Itchiku Kubota Art Museum?"
},
"sources": [
"https://www.fujikyumobility.com/rosen/howto.html",
"https://bus.fujikyu.co.jp/faq/",
"https://kawaguchiko.net/bus-stop/kawaguchikoeki-bus/"
],
"unverified": [
"Retro sightseeing buses use the same boarding/payment system, but the door layout can differ on the retro-styled vehicles — follow the queue and the arrows on the bus."
]
},
"K1": {
"id": "K1",
"title": "4 Jan — Taxi, Hotel Musse Ginza Meitetsu → Tokyo Station Yaesu South Exit highway bus terminal",
"steps": [
"Ask the hotel front desk to call a taxi, or hail a 空車 (kūsha, red 'vacant' light) on the street.",
"Show the driver the Japanese card below. You want the JR高速バスターミナル (JR Highway Bus Terminal) at the Yaesu South Exit, not the station building or the Marunouchi side.",
"Ride about 2.5 km, 8–12 min in normal traffic. The terminal is a covered island of numbered platforms in the road on the Yaesu side, with electronic departure boards.",
"Let the driver open the door. The left-rear passenger door is opened and closed electrically by the driver — do not touch the handle and do not slam it yourself.",
"Put on your seatbelt (compulsory). Taxis seat 3–4 passengers; luggage goes in the boot.",
"Pay at the end, not the start: cash, credit card (VISA, Mastercard, JCB, Amex, Diners) or transport IC (Suica/PASMO) — most Tokyo taxis accept all three. No tipping.",
"Get out at the Yaesu South bus terminal and look for platform 8 (see K2)."
],
"pay": "Pay the meter at the end: cash, credit card or Suica/PASMO (most Tokyo taxis accept all). Roughly ¥1,300–1,700 for 2.5 km (¥500 base for the first 1 km, then ¥100 per 232 m; +20% 22:00–05:00).",
"getoff": "Wait for the driver to open the left-rear door; get out on the pavement side.",
"signs": [
[
"東京駅八重洲南口 高速バスターミナル",
"Tōkyō-eki Yaesu Minamiguchi Kōsoku Basu Tāminaru",
"Destination: Tokyo Station Yaesu South Exit Highway Bus Terminal"
],
[
"JR高速バスターミナル",
"JR Kōsoku Basu Tāminaru",
"Signboard over the Yaesu South bus platforms"
],
[
"空車",
"kūsha",
"Red 'vacant' sign on the taxi roof"
],
[
"スイカ使えますか？",
"Suica tsukaemasu ka?",
"Can I pay with Suica?"
]
],
"show": {
"jp": "東京駅八重洲南口の高速バスターミナルまでお願いします。",
"romaji": "Tōkyō-eki Yaesu Minamiguchi no kōsoku basu tāminaru made onegaishimasu.",
"en": "To the highway bus terminal at Tokyo Station Yaesu South Exit, please."
},
"sources": [
"https://www.km-taxi.tokyo/about/payment.php",
"https://greencab.co.jp/20260320_fare_revision/",
"https://www.mlit.go.jp/jidosha/anzen/03safety/resourse/data/taxi_honpen.pdf",
"https://www.m-inn.com/ginza/access_guide/",
"https://bus.fujikyu.co.jp/column/highway-bus-howto.html"
],
"unverified": [
"Fare is an estimate from the published 2026-04 tariff (base ¥500/1 km + ¥100 per 232 m, plus slowing-down increments and waiting); the meter may read more in traffic.",
"Exact taxi rank position outside the hotel — ask the front desk."
]
},
"K2": {
"id": "K2",
"title": "4 Jan — Fujikyu/JR highway bus, Tokyo Sta. Yaesu South (11:10) → Kawaguchiko Station (about 13:17)",
"steps": [
"Arrive 15 minutes early. Walk onto the covered bus island at Yaesu South and find the electronic departure board — check your departure time and platform.",
"Platform: the operator lists PLATFORM 8 for 富士急ハイランド・河口湖, and JR Bus Kanto's own map also shows platform 8 = 河口湖・富士急ハイランド. Some departures are announced on platform 5, so trust the board/announcement on the day.",
"Open the ticket QR in your phone's BROWSER (Fujiyama Connect → マイチケット / My Ticket) before you reach the door. Screenshots and saved images are not accepted, and there may be no signal at the platform.",
"Show the QR screen to the crew at the bus door. They check your name/seat.",
"Hand suitcases to the crew — they go in the luggage hold (トランクルーム) under the bus. Keep passports, valuables, medicine and mobile batteries with you; batteries are not allowed in the hold.",
"Board through the front door and sit in your reserved seat number. For Mt Fuji views on the way out, the LEFT side is the better side (Fujikyu's own tip).",
"No scheduled rest stop on the Tokyo line. Most coaches have an on-board toilet; if yours doesn't, tell the crew and they will stop at a service area.",
"Do NOT get off early. Stops are 富士急ハイランド (Fuji-Q Highland) → 富士山駅 (Fujisan Sta.) → 河口湖駅 (Kawaguchiko Sta., final stop). Stay on to the end.",
"At Kawaguchiko the bus pulls into the station rotary (bus stop 2). Stay seated until it stops, then collect your bags from the hold."
],
"pay": "Prepaid: card online (Fujiyama Connect) or at the ticket counter (Tokyo Sta. counter / Kawaguchiko Sta. 6:30–19:00). ¥2,300 adult, ¥1,150 child. Cash only if a ticket is bought on board. Suica/PASMO are NOT accepted on highway buses.",
"getoff": "Final stop 河口湖駅 (Kawaguchiko-eki); the crew announces it and opens the hold. No stop button needed.",
"signs": [
[
"河口湖駅",
"Kawaguchiko-eki",
"Final stop — get off here"
],
[
"終点",
"shūten",
"'Last stop'"
],
[
"富士急ハイランド",
"Fuji-Q Hairando",
"Fuji-Q Highland — first stop, stay on"
],
[
"富士山駅",
"Fujisan-eki",
"Fujisan Station — second stop, stay on"
],
[
"8番のりば",
"hachi-ban noriba",
"Platform 8 (official Tokyo Sta. platform)"
],
[
"高速バス",
"kōsoku basu",
"Highway bus"
],
[
"トランクルーム",
"toranku rūmu",
"Luggage hold under the bus"
],
[
"マイチケット",
"mai chiketto",
"'My Ticket' — the QR page in Fujiyama Connect"
],
[
"のりば案内",
"noriba annai",
"Platform information board"
]
],
"sources": [
"https://bus.fujikyu.co.jp/en/highway/fujisan/tokyo",
"https://bus.fujikyu.co.jp/highway/fujisan/tokyo/",
"https://www.jrbuskanto.co.jp/bus_stop/tokyo_station260301.pdf",
"https://asset.japan.travel/image/upload/v1767774752/pdf/2026_TIC/202601/Bus_Schedule_to_Kawaguchiko_Mt._Fuji_Jan.1_Jan.31.pdf",
"https://bus.fujikyu.co.jp/column/highway-bus-howto.html",
"https://bus.fujikyu.co.jp/faq/"
],
"unverified": [
"Platform is not fixed: the official page says 'scheduled from Platform 8 but this may change' — the JR map confirms 8, some timetables/boards show 5. Check the board.",
"11:10 is the Tokyo Station departure in the Jan-2026 official timetable (arrive Kawaguchiko 13:17); the Jan-2027 timetable was not published at the time of writing.",
"Whether your coach has a toilet is not guaranteed (most do; some joint/extra coaches do not)."
]
},
"K3": {
"id": "K3",
"title": "4 Jan — Fuji Lake Hotel free shuttle from Kawaguchiko Station (stop 10)",
"steps": [
"Walk out of the station to the rotary and find bus stop 10 — the pole is marked 旅館・ホテル専用 (hotel/ryokan shuttle only). Hotel shuttles are not the red sightseeing bus (that is stop 1).",
"Call the hotel from the station: 0555-72-2209 (10:00–17:00) or 0555-72-2212 (17:00–23:00). Use the Japanese script below; the hotel says the shuttle takes 5–10 minutes.",
"Wait at stop 10 where the driver can see you with your luggage. A small van/minibus marked 富士レークホテル will pull up.",
"If nobody answers or you can't make yourself understood: a 10-minute walk, a taxi (K5, about ¥800–1,200), or the Red Line to stop 7 富士レークホテル・富士博物館 (8 min from the station, ¥180) which stops at the hotel's door.",
"For the return to the station (6 Jan) ask the front desk the night before: the hotel runs a shuttle every 30 minutes from 8:15."
],
"pay": "Free. No ticket, no booking — just call on arrival.",
"getoff": "Hotel entrance; the driver tells you.",
"signs": [
[
"旅館・ホテル専用",
"ryokan / hoteru sen'yō",
"Hotel and ryokan shuttle only — stop 10"
],
[
"富士レークホテル",
"Fuji Rēku Hoteru",
"Fuji Lake Hotel"
],
[
"無料送迎バス",
"muryō sōgei basu",
"Free shuttle bus"
],
[
"10番バス停",
"jū-ban basu tei",
"Bus stop 10"
]
],
"show": {
"jp": "河口湖駅に着きました。無料送迎バスをお願いします。10番バス停にいます。",
"romaji": "Kawaguchiko-eki ni tsukimashita. Muryō sōgei basu o onegaishimasu. Jū-ban basu tei ni imasu.",
"en": "I've arrived at Kawaguchiko Station. Could I have the free shuttle bus, please? I'm waiting at bus stop 10."
},
"sources": [
"https://www.fujilake.co.jp/access",
"https://kawaguchiko.net/bus-stop/kawaguchikoeki-bus/"
],
"unverified": [
"The phone line is Japanese-only; hotel staff may not speak English — the station tourist information desk can call for you."
]
},
"K4": {
"id": "K4",
"title": "4 Jan — Red Line (河口湖周遊バス) Kawaguchiko Station → Itchiku Kubota Art Museum → Oishi Park → back",
"steps": [
"Go to bus stop 1 — directly in front of the station ticket gates in the rotary. Pole/sign shows a red band and 河口湖周遊バス レッドライン.",
"The bus: a red-and-cream retro-styled bus (レトロバス) with round headlights and wood-look trim, destination 河口湖自然生活館（大石公園）行. On busy days a red 'Omnibus'-design bus or a plain local bus (臨時便) may run instead — same route, same fare.",
"Board at the middle door. IC: tap once as you get on. Cash: take a 整理券. Or show your 2-Day Pass to the driver.",
"Ride 21 minutes; the museum is stop 17, 久保田一竹美術館. Press the 降車ボタン when it is announced.",
"Get off at the front door; tap IC again or pay ¥440 from the station.",
"Continue to Oishi Park: wait at the SAME pole for the next bus in the same direction (河口湖自然生活館方面), 6 more minutes. Through fare from the station is ¥570 (about ¥130 more from the museum).",
"Your stop is the terminus, 河口湖自然生活館（大石公園） (stop 20). Buses turn round here; for the return wait at the 河口湖駅 pole by the park entrance and check the posted timetable — last bus back 18:27 (current timetable).",
"Frequency: every 15 min at :00/:15/:30/:45, first 9:00, last from the station 17:45; from Oishi 9:27 to 18:27. End-to-end 27 min."
],
"pay": "IC (Suica/PASMO etc.) tap on at the middle door, tap off at the front; or cash with 整理券 paid at the front; or the 1-Day/2-Day Pass. Kawaguchiko Station → Itchiku Kubota ¥440; → Oishi Park ¥570.",
"getoff": "Press 降車ボタン when 久保田一竹美術館 is announced (stop 17), or 河口湖自然生活館（大石公園） (stop 20, terminus).",
"signs": [
[
"河口湖周遊バス レッドライン",
"Kawaguchiko Shūyū Basu Reddo Rain",
"Red Line sightseeing bus — sign at stop 1"
],
[
"久保田一竹美術館",
"Kubota Itchiku Bijutsukan",
"Stop 17 — Itchiku Kubota Art Museum"
],
[
"河口湖自然生活館（大石公園）",
"Kawaguchiko Shizen Seikatsukan (Ōishi Kōen)",
"Stop 20 / terminus — Kawaguchiko Natural Living Center, Oishi Park"
],
[
"河口湖駅行",
"Kawaguchiko-eki yuki",
"'For Kawaguchiko Station' — return bus head sign"
],
[
"1番のりば",
"ichi-ban noriba",
"Bus stop 1"
]
],
"sources": [
"https://kawaguchiko.net/redline_bus",
"https://kawaguchiko.net/bus-stop/ichiku-bus/",
"https://kawaguchiko.net/bus-stop/shizenkan-bus/",
"https://kawaguchiko.net/bus-stop/kawaguchikoeki-bus/",
"https://bus.fujikyu.co.jp/fujitour/kawaguchiko",
"https://www.fujikyumobility.com/rosen/howto.html"
],
"unverified": [
"Which side of the road the return pole sits at Oishi Park — the line terminates there and buses reverse, so it may be the same pole. Look for the sign reading 河口湖駅.",
"January timetables can be a special/New-Year pattern; times quoted are the current official data (Nov–Dec 2026). Re-check the board at stop 1.",
"Fare for the short Itchiku → Oishi hop (about ¥130) is inferred from through fares, not printed in the official table."
]
},
"K5": {
"id": "K5",
"title": "4 Jan — Taxi, Kawaguchiko Station → Fuji Lake Hotel",
"steps": [
"Taxi rank is in the station rotary in front of the station building (look for タクシーのりば / taxis with roof lights).",
"Show the driver the card. The hotel is about 1.5–2 km, 5 minutes.",
"Fare around ¥800–1,200 on the meter; cash, or IC/card in most local taxis.",
"The free hotel shuttle (K3) does the same trip at no cost — use the taxi only if the shuttle is not running."
],
"pay": "Meter at the end: cash, and usually Suica/credit card in local taxis (ask first).",
"getoff": "Hotel entrance.",
"signs": [
[
"タクシーのりば",
"Takushī noriba",
"Taxi rank"
],
[
"富士レークホテル",
"Fuji Rēku Hoteru",
"Fuji Lake Hotel"
]
],
"show": {
"jp": "富士レークホテルまでお願いします。",
"romaji": "Fuji Rēku Hoteru made onegaishimasu.",
"en": "To Fuji Lake Hotel, please."
},
"sources": [
"https://www.fujilake.co.jp/access",
"https://kawaguchiko.net/bus-stop/kawaguchikoeki-bus/"
],
"unverified": [
"Fare is an estimate; card/IC acceptance is not published for every Kawaguchiko operator."
]
},
"K6": {
"id": "K6",
"title": "5 Jan — Fujikyu Railway, Kawaguchiko (8:03) → Shimoyoshida (8:15)",
"steps": [
"Buy at the ticket machine in Kawaguchiko station (English menu) or just tap Suica at the gate — Suica/PASMO and all national transport IC cards work at every Fujikyu Railway station. Paper ticket ¥310, IC ¥305.",
"Kawaguchiko is the terminus with one ticket gate and one direction (大月方面 for Otsuki), so you cannot board the wrong way. Check the departure board for the 8:03 大月行 and its platform (2 or 3).",
"The 8:03 is a plain local train (各駅停車) — base fare only. Do NOT board the special trains: フジサン特急, 富士山ビュー特急 and 特急 富士回遊 need an extra 特急券 / 座席未指定券 (from ¥200); between 富士山 and 河口湖 only the base fare is needed even on them.",
"Ride 3 stops / 12 minutes: 富士急ハイランド → 富士山 → 下吉田. Arrive 8:15.",
"Get off: the station sign reads 下吉田＜新倉山浅間公園＞ (Shimoyoshida <Arakura Sengen Park>). One small exit.",
"Tap Suica out, or hand the ticket to staff, at the gate.",
"Out of the station turn right, keep by the level crossing and follow the brown signs for 新倉山浅間公園 / 忠霊塔. 10 min to the park entrance, then 398 steps to the viewing deck (about 20–25 min total).",
"Return: same station, gate, platform for 河口湖方面 (Kawaguchiko). Local trains run roughly every 30–60 min; check the board."
],
"pay": "IC tap in/out (¥305) or paper ticket (¥310) — local trains only base fare.",
"getoff": "Shimoyoshida 下吉田＜新倉山浅間公園＞. On a local train just step off.",
"signs": [
[
"大月方面",
"Ōtsuki hōmen",
"'For Otsuki' — direction to board"
],
[
"河口湖方面",
"Kawaguchiko hōmen",
"'For Kawaguchiko' — return direction"
],
[
"下吉田＜新倉山浅間公園＞",
"Shimoyoshida <Arakura Sengen Kōen>",
"Station name sign on the platform"
],
[
"新倉山浅間公園",
"Arakura Sengen Kōen",
"Signpost at the station exit"
],
[
"忠霊塔",
"Chūreitō",
"Chureito Pagoda — the five-storey pagoda"
],
[
"特急券",
"tokkyūken",
"Limited-express ticket — extra ticket for the named trains"
],
[
"各駅停車",
"kakueki teisha",
"Local train (stops everywhere) — the 8:03 is one"
]
],
"sources": [
"https://www.fujikyu-railway.jp/fare",
"https://www.fujikyu-railway.jp/station/timetable.php?no=18",
"https://www.fujikyu-railway.jp/station/timetable.php?no=14",
"https://www.fujikyu-railway.jp/en/column/suica.php",
"https://www.fujiyoshida.net/course/index.php?p=course-365"
],
"unverified": [
"Platform (2 or 3) for the 8:03 is not published online — check the departure board.",
"Whether the train door opens automatically or by a button was not confirmed."
]
},
"K7": {
"id": "K7",
"title": "5 Jan — Mt Fuji Panorama Ropeway (Kachi Kachi mountain)",
"steps": [
"Get there on foot (25–30 min) or take the Red Line 11 minutes from stop 1 to stop 9, 遊覧船・ロープウェイ入口 (Yūransen / Rōpuwei Iriguchi, 'sightseeing boat / ropeway entrance'), ¥180. Note the correct stop name — 遊覧船, not 遠身船.",
"From stop 9 walk about 3 minutes to the ropeway base station, 湖畔駅 (Kohan Station).",
"Buy at the counter: adult round trip ¥1,200, child ¥600 (one way ¥800/¥400). The counter accepts credit cards, transport IC (Suica etc.) and WeChat Pay.",
"No reservations — queue in order. Gondolas run every 5–10 minutes, 3 minutes to the top.",
"Base station 湖畔駅 (Kohan) → top station 富士見台駅 (Fujimidai). 64 steps at the base and 112 steps at the top.",
"Let staff open/close the gondola door. Keep bags off the seats.",
"Winter closing (1 Dec–28 Feb): last gondola UP 16:20, last DOWN 16:40. Be back at the top station by 16:20.",
"The queue builds from mid-morning on weekends/holidays — the operator says allow extra time. There is a hiking trail, a swing and a shrine at the top.",
"Optional combo: 河口湖ロープウェイ＆クルーズセット ¥1,700 (adult) adds the lake sightseeing boat, valid 2 days."
],
"pay": "At the counter: cash, credit card, transport IC (Suica/PASMO), WeChat Pay. Round trip adult ¥1,200.",
"getoff": "Top station 富士見台駅; walk out to the 1,075 m observation deck.",
"signs": [
[
"遊覧船・ロープウェイ入口",
"Yūransen / Rōpuwei Iriguchi",
"Red Line stop 9 — get off here"
],
[
"富士山パノラマロープウェイ",
"Fujisan Panorama Rōpuwei",
"Official name (old name かちかち山ロープウェイ)"
],
[
"湖畔駅",
"Kohan-eki",
"Base station (64 steps)"
],
[
"富士見台駅",
"Fujimidai-eki",
"Top station (112 steps)"
],
[
"往復券",
"ōfuku ken",
"Round-trip ticket"
],
[
"きっぷ売り場",
"kippu uriba",
"Ticket counter"
]
],
"sources": [
"https://www.mtfujiropeway.jp/guide/",
"https://www.mtfujiropeway.jp/faq",
"https://kawaguchiko.net/redline_bus"
],
"unverified": [
"Waiting time on your date — not a reserved system; January weekends can mean a 20–40 minute queue."
]
},
"K8": {
"id": "K8",
"title": "5 Jan — Green Line (西湖周遊バス) Kawaguchiko Station → Saiko Iyashi-no-Sato Nenba, and back",
"steps": [
"Bus stop 1 at the station. Take the GREEN retro bus, destination 富岳風穴 (Fugaku Fūketsu) — not the red or blue bus.",
"Frequency: 16 buses a day. From Kawaguchiko 9:10, then :10 and :40 every hour, last 16:40 (current timetable). Journey to Nenba 40 minutes.",
"Board at the middle door, tap IC or take a 整理券. Fare to Nenba ¥810 adult.",
"Ride to 西湖いやしの里根場 (stop 26 of 29). Press 降車ボタン when it is announced.",
"Get off at the front door, tap/pay. The village entrance is right by the stop.",
"Return: same stop name 西湖いやしの里根場. The Green Line loops Lake Saiko on different roads each way, so the return pole is on the opposite side — wait where the sign points to 河口湖駅 and check the posted timetable.",
"Buses back at :10 and :40, first 10:10, LAST 17:40 (arrives Kawaguchiko 18:15). Don't miss it — after that, taxi only.",
"Some stops are one-direction only (西湖野鳥の森 and 御殿庭 outbound; 根場入口 return only), so don't use those to come back."
],
"pay": "IC tap on/off, cash with 整理券 at the front, or the 1-Day/2-Day Pass. Kawaguchiko → Nenba ¥810 adult.",
"getoff": "Press 降車ボタン for 西湖いやしの里根場 (stop 26).",
"signs": [
[
"西湖周遊バス グリーンライン",
"Saiko Shūyū Basu Gurīn Rain",
"Green Line sightseeing bus"
],
[
"西湖いやしの里根場",
"Saiko Iyashi no Sato Nenba",
"Stop 26 — the thatched-roof village"
],
[
"富岳風穴",
"Fugaku Fūketsu",
"Terminus of the Green Line"
],
[
"河口湖駅行",
"Kawaguchiko-eki yuki",
"Return bus to the station"
],
[
"根場入口",
"Nenba Iriguchi",
"Return-only stop near the village"
]
],
"sources": [
"https://kawaguchiko.net/greenline_bus",
"https://kawaguchiko.net/bus-stop/saikoiyashinosatonemba-bus/",
"https://bus.fujikyu.co.jp/fujitour/kawaguchiko",
"https://kawaguchiko.net/bus-stop/kawaguchikoeki-bus/"
],
"unverified": [
"Which physical pole is the return stop at Nenba (opposite side of the road) — confirm with the 河口湖駅 sign and timetable board.",
"January timetable can differ; times quoted are current official data."
]
},
"K9": {
"id": "K9",
"title": "4–5 Jan — Pass maths: 2-Day Pass (Red+Green/Omni) vs single fares",
"steps": [
"2-Day Pass official name: 河口湖・西湖・本栖湖フリークーポン 2Day Pass — adult ¥2,000, child ¥1,000. Covers Red, Green and Blue lines for 2 consecutive days. Buy at the Kawaguchiko Station bus window (6:30–19:00) or online (Fujiyama Connect) — NOT on the bus.",
"1-Day Pass — adult ¥1,500, child ¥750; the 1-Day can also be bought on the bus.",
"Singles for your plan: 4 Jan Red Line station→Itchiku ¥440, Itchiku→Oishi about ¥130, Oishi→station ¥570 = about ¥1,140. 5 Jan Red Line to the ropeway (stop 9) and back ¥180×2 = ¥360, Green Line Nenba return ¥810×2 = ¥1,620. Total singles about ¥3,120.",
"2-Day Pass ¥2,000 saves about ¥1,100 and removes the exact-change problem.",
"1-Day Passes only: 4 Jan ¥1,500 is worse than ¥1,140 of singles (lose ¥360); 5 Jan ¥1,500 is better than ¥1,980 of singles (save ¥480). Mix = ¥2,640 — still ¥640 more than the 2-Day Pass.",
"Verdict (updated 1 Jan): you have Suica money left over that can't be refunded, so SKIP the pass and tap Suica on every bus (~¥3,100 each over 2 days). The pass only makes sense if your Suica runs low.",
"Also sold: 河口湖周遊パス ¥3,300 (adult, 2 days) = 2-Day Pass + ropeway round trip + one lake boat ride. Ropeway ¥1,200 + boat ~¥1,000 + pass ¥2,000 = ¥4,200 of value; worth it only if you actually take the boat.",
"The ropeway's Fujikyu Rail & Rope Coupon ¥2,700 (2 days, ropeway round trip + unlimited Fujikyu Railway) is online-only — not worth it for one ¥310 train ride."
],
"pay": "2-Day Pass ¥2,000 adult at the station window or online; 1-Day ¥1,500 (window, online, or on the bus).",
"getoff": "Show the pass to the driver when boarding; no tap needed.",
"signs": [
[
"河口湖・西湖・本栖湖フリークーポン",
"Kawaguchiko / Saiko / Motosuko Furī Kūpon",
"Official pass name at the ticket window"
],
[
"1日乗り放題",
"ichi-nichi norihōdai",
"1-day unlimited pass"
],
[
"2日間乗り放題",
"futsukakan norihōdai",
"2-day unlimited pass"
]
],
"sources": [
"https://bus.fujikyu.co.jp/fujitour/kawaguchiko",
"https://kawaguchiko.net/bus-stop/kawaguchikoeki-bus/",
"https://kawaguchiko.net/redline_bus",
"https://kawaguchiko.net/greenline_bus",
"https://www.mtfujiropeway.jp/guide/"
],
"unverified": [
"Itchiku→Oishi short hop is inferred (about ¥130) from through fares; totals move by under ¥100.",
"Boat fare in the 周遊パス comparison is approximate (about ¥1,000) — check at the pier."
]
},
"K10": {
"id": "K10",
"title": "6 Jan — Taxi Fuji Lake Hotel → Kawaguchiko Station, then 8:40 highway bus to Busta Shinjuku (arr. 10:25)",
"steps": [
"Ask the front desk the night before for a taxi at 8:00, or use the hotel's free shuttle (from 8:15 every 30 min — book at the front desk).",
"Taxi ride 5 minutes, ¥800–1,200.",
"At Kawaguchiko Station go to BUS STOP 3 — the 新宿（バスタ新宿） highway bus stop. Stop 1 is the sightseeing buses; stop 2 is the Tokyo/other highway buses. The pole sign says 高速バス 新宿.",
"Arrive 15 minutes early. Open the QR in the Fujiyama Connect 'My Ticket' page in your phone's browser (no screenshots).",
"Show the QR to the crew; hand suitcases to the hold; board the front door; sit in your seat number.",
"No scheduled rest stop; most coaches have a toilet (ask the crew if not).",
"Arrive Busta Shinjuku 10:25 on the 3rd floor — that is the ARRIVAL floor; departures are up on 4F. Don't go up.",
"Fare ¥2,200 adult (¥2,000 if bought online in advance), child ¥1,100."
],
"pay": "Prepaid online (¥2,000 web fare) or at the Kawaguchiko station counter (6:30–19:00, ¥2,200). Suica/PASMO not accepted on highway buses.",
"getoff": "Busta Shinjuku 3F (arrival floor). Crew announces バスタ新宿 and opens the hold.",
"signs": [
[
"3番のりば",
"san-ban noriba",
"Bus stop 3 at Kawaguchiko Station — Shinjuku line"
],
[
"バスタ新宿",
"Basuta Shinjuku",
"Busta Shinjuku — destination"
],
[
"高速バス 新宿行",
"Kōsoku basu Shinjuku yuki",
"Highway bus for Shinjuku"
],
[
"降車階",
"kōsha kai",
"Arrival floor (3F)"
],
[
"4階 高速バスターミナル",
"yon-kai kōsoku basu tāminaru",
"4F highway bus terminal (departures)"
]
],
"sources": [
"https://bus.fujikyu.co.jp/highway/fujisan/shinjuku-kawaguchiko",
"https://www.fujikyu-travel.co.jp/method/busstop2.html",
"https://kawaguchiko.net/highwaybus",
"https://bus.fujikyu.co.jp/column/highway-bus-howto.html",
"https://www.shinjuku-busterminal.co.jp/en/"
],
"unverified": [
"Stop 3 for the Shinjuku line comes from Fujikyu Travel's stop list and reservation-site notes; poles can be reassigned on the day — check the board at stop 3 and the station departure board.",
"8:40 dep / 10:25 arr is the current timetable; January is usually the same but re-check on booking."
]
},
"K11": {
"id": "K11",
"title": "6 Jan — Busta Shinjuku 3F → JR 新南改札 → Narita Express (N'EX) to 空港第2ビル (Narita Terminal 2)",
"steps": [
"Get off the bus on 3F of Busta Shinjuku (arrival floor). The 3rd floor is a pedestrian deck that connects straight to JR Shinjuku's 新南改札 (New South Gate) — 4F is the bus departure floor, so don't go up.",
"Follow the signs 新南改札 / JR線 (New South Gate / JR Lines); it is a 2-minute indoor walk.",
"Buy the N'EX ticket before entering, unless you already have one: Reserved Seat Ticket Vending Machine (指定席券売機) on the concourse — English/Chinese/Korean menus, credit cards and ¥1,000/2,000/5,000/10,000 notes — or the JR Ticket Office (みどりの窓口 Midori-no-Madoguchi), or reserve online with JR-EAST Train Reservation up to 1 month ahead.",
"Price Shinjuku → 空港第2ビル: ¥3,330 adult ordinary car; Green Car ¥4,100. Suica alone is NOT valid: N'EX is a limited express and all seats are reserved, so you need base fare + limited-express reserved-seat ticket (sold together as the ¥3,330 ticket). You cannot just tap in and ride.",
"Enter through the gate with the paper ticket. N'EX leaves from platform 5 or 6 — the board and platform sign say 成田エクスプレス / Narita Express. N'EX 1号 leaves platform 6 at 05:55; later trains run roughly every 30–60 min (about :08 and :38).",
"Journey about 1 h 20 min to 空港第2ビル (e.g. 05:55 → 07:15).",
"The train is 12 cars. On the way TO the airport it joins the 6-car set from Ofuna at Tokyo; the Shinjuku set is cars 7–12, so from Shinjuku you are already in the portion that runs through to Narita — no car change needed. (The split happens on trains coming FROM the airport.)",
"Luggage: overhead racks in every car plus a luggage corner at the car ends with dial locks — free, no reservation, first-come. If full, keep bags at your feet. Keep valuables with you.",
"Get off at 空港第2ビル (Kūkō Dai-ni Biru, 'Airport Terminal 2'), NOT the terminus 成田空港 (Terminal 1). Terminal 2/3 is one stop before the end.",
"Terminal 3 is a 10–15 min walk/shuttle from Terminal 2."
],
"pay": "Buy a paper ticket (base fare + reserved seat) ¥3,330 from the reserved-seat machine, ticket office or JR-EAST Train Reservation online. Suica/PASMO alone is not valid for the limited express.",
"getoff": "空港第2ビル (Airport Terminal 2) — the stop before 成田空港 (Terminal 1).",
"signs": [
[
"成田エクスプレス",
"Narita Ekusupuresu",
"Narita Express (N'EX)"
],
[
"新南改札",
"Shin-minami kaisatsu",
"New South Gate — JR entrance linked to Busta 3F"
],
[
"空港第2ビル",
"Kūkō Dai-ni Biru",
"Airport Terminal 2 — GET OFF HERE"
],
[
"成田空港",
"Narita Kūkō",
"Narita Airport (Terminal 1) — the terminus, don't stay on"
],
[
"指定席券売機",
"Shiteiseki kenbaiki",
"Reserved-seat ticket machine"
],
[
"みどりの窓口",
"Midori no madoguchi",
"JR Ticket Office"
],
[
"グリーン車",
"Gurīn sha",
"Green Car (first class)"
],
[
"荷物置場",
"Nimotsu okiba",
"Luggage area at the end of the car"
]
],
"sources": [
"https://www.jreast.co.jp/en/multi/nex/",
"https://www.jreast.co.jp/en/multi/nex/tickets/",
"https://timetables.jreast.co.jp/2701/train/030/031091.html",
"https://timetables.jreast.co.jp/2701/timetable/tt0866/0866121.html",
"https://bus.fujikyu.co.jp/column/highway-bus-howto.html",
"https://www.shinjuku-busterminal.co.jp/en/qa"
],
"unverified": [
"Platform at Shinjuku is 5 or 6 depending on the train (N'EX 1号 uses 6) — trust the board.",
"Exact 6 Jan 2027 departures were not retrieved; the JR East timetable page is the source on the day.",
"Whether a Suica tap plus a separately bought seat ticket is accepted varies by ticket type — the single ¥3,330 paper ticket avoids doubt."
]
},
"C1": {
"id": "C1",
"title": "Taxi & help cards (tap a line to show it big)",
"steps": [
"Taxi doors open and close by themselves – don't touch the handle.",
"Pay at the end: cash, card or Suica in most Tokyo taxis. No tipping.",
"Tap any card below and hand the phone to the driver or staff."
],
"pay": "",
"getoff": "",
"signs": [
[
"ホテルミュッセ銀座名鉄までお願いします。",
"Hoteru Myusse Ginza Meitetsu made onegaishimasu.",
"To Hotel Musse Ginza Meitetsu, please. (Ginza 7-12-9 / 東京都中央区銀座7-12-9)"
],
[
"富士レークホテルまでお願いします。",
"Fuji Rēku Hoteru made onegaishimasu.",
"To Fuji Lake Hotel, please. (富士河口湖町船津1)"
],
[
"河口湖駅までお願いします。",
"Kawaguchiko-eki made onegaishimasu.",
"To Kawaguchiko Station, please."
],
[
"東京駅八重洲南口の高速バスターミナルまでお願いします。",
"Tōkyō-eki Yaesu Minamiguchi no kōsoku basu tāminaru made onegaishimasu.",
"To the highway bus terminal, Tokyo Station Yaesu South Exit, please."
],
[
"ここに行きたいです。",
"Koko ni ikitai desu.",
"I want to go here. (show a map)"
],
[
"〜に着いたら教えてください。",
"… ni tsuitara oshiete kudasai.",
"Please tell me when we reach … (point at the stop name)"
],
[
"このバスは〜に行きますか？",
"Kono basu wa … ni ikimasu ka?",
"Does this bus go to …?"
],
[
"カードで払えますか？",
"Kādo de haraemasu ka?",
"Can I pay by card?"
],
[
"豚肉は入っていますか？",
"Butaniku wa haitte imasu ka?",
"Does this contain pork?"
],
[
"豚肉が食べられません。",
"Butaniku ga taberaremasen.",
"I can't eat pork."
],
[
"トイレはどこですか？",
"Toire wa doko desu ka?",
"Where is the toilet?"
]
],
"show": null,
"unverified": []
}
};
const RIDES_BASICS=["G1", "F0", "K9", "C1"];
