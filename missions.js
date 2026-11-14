// Coordinates are approximate (used only for "arrived" detection). Navigation uses place names via Google Maps.
const DAYS = [
 {id:"d0",title:"31 Dec · Arrival",stops:[
  {name:"Hotel Musse Ginza Meitetsu",q:"Hotel Musse Ginza Meitetsu",lat:35.6693,lng:139.7655,mins:30,see:"Check in (from 15:00). Pay ~HK$59 tax at desk.",how:"Narita T2 → Keisei Access Express to Higashi-Ginza (~70 min, ~¥1,400) → walk ~10 min.",photo:""}],
  side:[{name:"Sushi Zanmai Tsukiji (24h)",q:"Sushi Zanmai Tsukiji Honten"},{name:"Uogashi Nihon-ichi (standing sushi)",q:"Uogashi Nihon-ichi Ginza"}]},
 {id:"d1",title:"1 Jan · Harajuku & Shibuya",stops:[
  {name:"Meiji Jingu",q:"Meiji Jingu",lat:35.6764,lng:139.6993,mins:90,see:"First shrine visit of the year. Huge queue—go early.",how:"Subway to Meiji-jingumae or JR to Harajuku.",photo:""},
  {name:"Yoyogi Park",q:"Yoyogi Park",lat:35.6715,lng:139.6949,mins:40,see:"Quiet walk after the shrine.",how:"Walk ~10 min from Meiji Jingu.",photo:""},
  {name:"Omotesando & Harajuku",q:"Omotesando Hills",lat:35.6654,lng:139.7123,mins:60,see:"Architecture and street photos; many shops closed.",how:"Walk ~15 min.",photo:""},
  {name:"Shibuya Sky (sunset)",q:"Shibuya Sky",lat:35.6585,lng:139.7022,mins:75,see:"Rooftop view. Book ticket online.",how:"Walk/subway to Shibuya Scramble Square.",photo:""}],
  side:[{name:"Uobei Shibuya",q:"Uobei Shibuya Dogenzaka"},{name:"Sushi no Midori Shibuya",q:"Sushi no Midori Shibuya Mark City"},{name:"Streamer Coffee Company",q:"Streamer Coffee Company Shibuya"},{name:"Cafe Kitsune Aoyama",q:"Cafe Kitsune Aoyama"}]},
 {id:"d2",title:"2 Jan · Ueno, Yanaka, Asakusa",stops:[
  {name:"Tokyo National Museum",q:"Tokyo National Museum",lat:35.7189,lng:139.7765,mins:150,see:"Japan's biggest art/history museum. Check it is open 2 Jan.",how:"Subway to Ueno, walk ~10 min through Ueno Park.",photo:""},
  {name:"Ueno Park & Shinobazu Pond",q:"Shinobazu Pond Benten-do",lat:35.7124,lng:139.7706,mins:45,see:"Pond, small temple, park.",how:"Walk ~10 min.",photo:""},
  {name:"Yanaka Ginza",q:"Yanaka Ginza",lat:35.7275,lng:139.7664,mins:75,see:"Old-town shopping street and neighbourhood walk.",how:"Walk ~20 min or one stop by train.",photo:""},
  {name:"Senso-ji & Asakusa (dusk)",q:"Senso-ji",lat:35.7148,lng:139.7967,mins:90,see:"Temple, Nakamise street, Sumida River and Skytree view.",how:"Subway to Asakusa.",photo:""}],
  side:[{name:"Kayaba Coffee (Yanaka)",q:"Kayaba Coffee Yanaka"},{name:"Sometaro (okonomiyaki)",q:"Sometaro Asakusa"},{name:"Kagetsudo melon pan",q:"Kagetsudo Asakusa"},{name:"Ueno Ameyoko seafood bowls",q:"Ameyoko Ueno"}]},
 {id:"d3",title:"3 Jan · Roppongi & Tokyo Tower",stops:[
  {name:"Mori Art Museum",q:"Mori Art Museum",lat:35.6605,lng:139.7292,mins:150,see:"Contemporary art + Tokyo City View.",how:"Subway to Roppongi.",photo:""},
  {name:"Azabu-Juban",q:"Azabu-Juban",lat:35.6547,lng:139.7365,mins:75,see:"Quiet neighbourhood, small cafés.",how:"Walk ~20 min or subway.",photo:""},
  {name:"Zojoji Temple & Tokyo Tower (dusk)",q:"Zojoji Temple",lat:35.6574,lng:139.7488,mins:75,see:"Temple with Tokyo Tower behind it—classic photo.",how:"Walk ~20 min or subway.",photo:""}],
  side:[{name:"Naniwaya Sohonten (taiyaki)",q:"Naniwaya Sohonten Azabu-Juban"},{name:"Genki Sushi",q:"Genki Sushi Roppongi"},{name:"Sushiro",q:"Sushiro Tokyo Roppongi"}]},
 {id:"d4",title:"4 Jan · Hamarikyu → Kawaguchiko",stops:[
  {name:"Hamarikyu Gardens",q:"Hamarikyu Gardens",lat:35.6597,lng:139.7634,mins:60,see:"Opens 9:00. Back at hotel by 10:15 to check out by 11:00.",how:"Walk ~15–20 min from hotel.",photo:""},
  {name:"Busta Shinjuku (bus terminal)",q:"Busta Shinjuku Expressway Bus Terminal",lat:35.6881,lng:139.6986,mins:20,see:"Take the 11:25 or 11:45 bus to Kawaguchiko (~1h45, ~¥2,200). Book online.",how:"Subway Ginza → Shinjuku, go to 4F bus terminal.",photo:""},
  {name:"Kawaguchiko Station",q:"Kawaguchiko Station",lat:35.4989,lng:138.7684,mins:15,see:"Call hotel +81-555-72-2209 for free shuttle (10:00–17:00).",how:"Bus arrives here.",photo:""},
  {name:"Fuji Lake Hotel",q:"Fuji Lake Hotel Fujikawaguchiko",lat:35.5144,lng:138.7467,mins:0,see:"Dinner buffet must start before 19:30.",how:"Hotel shuttle.",photo:""}],
  side:[{name:"Hoto Fudo (hoto noodles)",q:"Hoto Fudo Kawaguchiko"}]},
 {id:"d5",title:"5 Jan · Kawaguchiko",stops:[
  {name:"Lake sunrise",q:"Lake Kawaguchi",lat:35.5144,lng:138.7467,mins:30,see:"Fuji view if clear.",how:"Near hotel.",photo:""},
  {name:"Kachi Kachi Ropeway",q:"Kachi Kachi Ropeway",lat:35.5008,lng:138.7648,mins:90,see:"Panoramic Fuji view from Mt. Tenjo.",how:"Sightseeing bus or walk from station.",photo:""},
  {name:"Chureito Pagoda",q:"Arakurayama Sengen Park Chureito Pagoda",lat:35.5011,lng:138.8017,mins:75,see:"Classic Fuji + pagoda photo (~400 steps).",how:"Fujikyu train to Shimoyoshida.",photo:""}],
  side:[{name:"Hoto Fudo",q:"Hoto Fudo Kawaguchiko"}]},
 {id:"d6",title:"6 Jan · Return",stops:[
  {name:"Kawaguchiko Station (early bus)",q:"Kawaguchiko Station",lat:35.4989,lng:138.7684,mins:10,see:"Take ~8:10 bus to Shinjuku. Hotel shuttle starts only at 10:00—arrange taxi.",how:"Taxi from hotel.",photo:""},
  {name:"Shinjuku Station → Narita Express",q:"Shinjuku Station",lat:35.6896,lng:139.7006,mins:30,see:"N'EX to Narita T2 (~85 min, ~¥3,300).",how:"Walk from Busta.",photo:""},
  {name:"Narita Airport T2",q:"Narita International Airport Terminal 2",lat:35.7719,lng:140.3929,mins:0,see:"Be there by 13:55. Flight UO871 at 16:55.",how:"N'EX.",photo:""}],
  side:[]}
];
