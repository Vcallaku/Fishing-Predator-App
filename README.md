# Predator Intelligence

Predator Intelligence System für ambitionierte Uferangler. Mobile-first PWA.

## Stack

- Vite 6
- React 18
- lucide-react (Icons)
- Inter (Google Fonts)
- localStorage (Persistenz, später IndexedDB)
- PWA-Manifest, installierbar auf iOS/Android Homescreen

## Lokal entwickeln

```bash
npm install
npm run dev
```

Läuft auf http://localhost:5173

Zum Testen auf dem Handy im gleichen WLAN: die App ist auch unter
http://DEINE-LOKAL-IP:5173 erreichbar (Vite zeigt die IP nach dem Start an).

## Build

```bash
npm run build
```

Output: `dist/`

## Deployment auf Vercel

1. Repo auf GitHub pushen
2. Auf vercel.com mit GitHub einloggen
3. "Import Project" → dieses Repo wählen
4. Vercel erkennt Vite automatisch — einfach "Deploy" klicken
5. Nach 1–2 Minuten ist es live unter `<projektname>.vercel.app`

## Roadmap

- [x] Tag 1 (28.5.) — Projekt-Setup + Vercel-Deployment + Mobile-Layout
- [ ] Tag 2 (29.5.) — Open-Meteo Integration, echte Wetterdaten, Geolocation
- [ ] Tag 3 (30.5.) — localStorage-Persistenz für Sessions, Fänge, Notizen
- [ ] Tag 4 (31.5.) — Service Worker für Offline, App-Icons polish
- [ ] Tag 5 (1.6.) — Erste richtige Session am Wasser

## Projektstruktur

```
predator/
├── public/
│   ├── manifest.webmanifest    PWA-Manifest
│   ├── icon-192.png
│   └── icon-512.png
├── src/
│   ├── App.jsx                 Hauptkomponente (alle Views)
│   ├── main.jsx                Entry Point
│   ├── index.css               Globale Styles + Fonts
│   ├── lib/
│   │   ├── theme.js            Designtokens (Farben)
│   │   └── storage.js          localStorage-Wrapper
│   └── data/
│       └── mock.js             Mock-Daten (wird schrittweise ersetzt)
├── index.html
├── package.json
└── vite.config.js
```
