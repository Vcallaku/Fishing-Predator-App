// Diese Datei wird in den nächsten Tagen schrittweise ersetzt:
// - CONDITIONS: durch Open-Meteo API (Tag 2)
// - CATCHES, SESSIONS, NOTES: durch localStorage/IndexedDB (Tag 3)
// - LESSONS, TRACKS: bleiben statisch (Content der App)

export const CONDITIONS = {
  wind: { dir: 'WSW', speed: 14, gust: 22, angle: 247 },
  pressure: { value: 1014, trend: 'falling', delta: -2.1 },
  moon: { phase: 'Zunehmend', illum: 78, age: 11 },
  temp: { air: 8, water: 11.4 },
};

export const CATCHES = [
  { id: 1, species: 'Zander', size: 64, time: '23:42', water: 'Vierwaldstättersee', lure: 'Keitech Easy Shiner 4.8"', color: 'Ayu', tech: 'Slow Lift', depth: 6, structure: 'Steinpackung', moon: 78, wind: 'WSW', pressure: 1014, light: 'Dunkel' },
  { id: 2, species: 'Zander', size: 58, time: '04:18', water: 'Vierwaldstättersee', lure: 'Westin Shadteez 9cm', color: 'Bluegill', tech: 'Bottom Hop', depth: 8, structure: 'Hafenkante', moon: 72, wind: 'W', pressure: 1019, light: 'Morgendämmerung' },
  { id: 3, species: 'Hecht', size: 92, time: '06:51', water: 'Lauerzersee', lure: 'Savage Gear 4Play 19cm', color: 'Firetiger', tech: 'Stop & Go', depth: 3, structure: 'Schilfkante', moon: 60, wind: 'SW', pressure: 1008, light: 'Dämmerung' },
  { id: 4, species: 'Zander', size: 71, time: '22:15', water: 'Zugersee', lure: 'Fox Rage Slick Shad 11cm', color: 'Pearl White', tech: 'Lift & Drop', depth: 7, structure: 'Kantenübergang', moon: 95, wind: 'WSW', pressure: 1011, light: 'Dunkel' },
  { id: 5, species: 'Seeforelle', size: 42, time: '05:33', water: 'Vierwaldstättersee', lure: 'Spöket 18g', color: 'Silver/Blue', tech: 'Steady Retrieve', depth: 4, structure: 'Tiefkante', moon: 40, wind: 'NW', pressure: 1022, light: 'Morgendämmerung' },
  { id: 6, species: 'Zander', size: 67, time: '01:08', water: 'Vierwaldstättersee', lure: 'Keitech Easy Shiner 4.8"', color: 'Sexy Shad', tech: 'Slow Lift', depth: 6, structure: 'Steinpackung', moon: 88, wind: 'SW', pressure: 1009, light: 'Dunkel' },
];

export const SESSIONS = [
  { id: 1, date: '22. Mai', start: '21:00', end: '04:30', water: 'Vierwaldstättersee LU-Bucht', spots: 3, contacts: 5, focus: 'Zander Nacht' },
  { id: 2, date: '18. Mai', start: '04:00', end: '08:30', water: 'Lauerzersee Nord', spots: 2, contacts: 3, focus: 'Hecht Dämmerung' },
  { id: 3, date: '14. Mai', start: '22:00', end: '03:00', water: 'Zugersee Ostufer', spots: 4, contacts: 2, focus: 'Zander Tiefkante' },
];

export const LESSONS = [
  { id: 1, cat: 'Wind', title: 'Wind als Köderachse lesen', read: '7 min', done: true },
  { id: 2, cat: 'Wind', title: 'Ablandig vs. auflandig — Bait fish push', read: '5 min', done: true },
  { id: 3, cat: 'Struktur', title: 'Steinpackungen als Zander-Highway', read: '9 min', done: true },
  { id: 4, cat: 'Struktur', title: 'Kantenübergänge — wo die Grossen jagen', read: '8 min', done: false },
  { id: 5, cat: 'Nacht', title: 'Lichtkanten an Hafenmolen', read: '6 min', done: true },
  { id: 6, cat: 'Nacht', title: 'Nachtfischen ohne Stirnlampe', read: '11 min', done: false },
  { id: 7, cat: 'Strömung', title: 'Zuflüsse als Aktivitätsmagnet', read: '6 min', done: true },
  { id: 8, cat: 'Verhalten', title: 'Kapitale Zander über 80 cm', read: '14 min', done: false },
  { id: 9, cat: 'Mobilität', title: 'Mobile Spotstrategie — die 20-Minuten-Regel', read: '5 min', done: true },
];

export const NOTES = [
  { id: 1, date: '22. Mai · 02:14', water: 'VWS LU-Bucht', text: 'Bait fish stehen heute extrem flach. Steinpackung Nord produziert sobald Wind auf WSW dreht. 6 m Tiefe scheint die Linie.' },
  { id: 2, date: '22. Mai · 23:48', water: 'VWS LU-Bucht', text: 'Erster Kontakt bei 23:42 — Slow Lift, Pause 3 Sek, kurzer Pop. Druck fällt. Mond fast voll, aber bedeckt.' },
  { id: 3, date: '18. Mai · 05:12', water: 'Lauerzersee', text: 'Hecht kommt schilfnah bei sehr langsamer Stop & Go. Erste Welle bei Dämmerungsbeginn, zweite ca. 40 min später.' },
  { id: 4, date: '14. Mai · 01:33', water: 'Zugersee Ost', text: 'Spot 1+2 tot. Spot 3 produziert sofort. 20-Min-Regel funktioniert. Tiefkante 7 m, Übergang Stein zu Sand.' },
];

export const TRACKS = [
  { id: 1, name: 'Wasserlesen', progress: 64, lessons: '11 von 17' },
  { id: 2, name: 'Nachtfischen', progress: 78, lessons: '14 von 18' },
  { id: 3, name: 'Zander', progress: 52, lessons: '13 von 25' },
  { id: 4, name: 'Seeforelle vom Ufer', progress: 28, lessons: '4 von 14' },
  { id: 5, name: 'Mobile Spotstrategie', progress: 71, lessons: '10 von 14' },
];
