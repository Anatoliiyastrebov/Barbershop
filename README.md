# KLINGE & EISEN — Barbershop (Portfolio-Beispiel)

Fiktive Barbershop-Landingpage für ein deutsches Publikum — erstellt als **kreatives Portfolio-Beispiel**. Kein reales Unternehmen.

## Stack

- **React 19** + **TypeScript**
- **Vite** (Build & Dev-Server)

## Funktionen

- Hero mit Call-to-Action
- Leistungen & Preise (EUR)
- Team (drei fiktive Barbiere)
- Online-Termin (Demo-Formular, keine Serverübermittlung)
- Portfolio-Hinweise (Banner, Buchung, Footer)
- Impressum & Datenschutzerklärung, keine Cookies, Schriften lokal gehostet

## Start

```bash
npm install
npm run dev
```

Produktions-Build:

```bash
npm run build
npm run preview
```

## Deployment (Cloudflare Workers)

```bash
npm run deploy
```

Vorher die echten Betreiberangaben in `src/data/legal.ts` eintragen — der Deploy
bricht ab, solange dort noch Platzhalter stehen (Impressum/Datenschutz unter
`/impressum` und `/datenschutz`).

## Hinweis

Alle Marken-, Kontakt- und Personenangaben sind frei erfunden und dienen ausschließlich der Demonstration.
