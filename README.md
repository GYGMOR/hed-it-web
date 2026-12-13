# hed-it – Website & Kundenportal

Website von **hed-it** (Joel Hediger) aus Seengen (AG): Webentwicklung, Cloud & Hosting, SEO, IT-Security, IT-Beratung & Support sowie Mobile Apps.
Slogan: **«Innovative IT Solutions»**

Zweisprachig (Deutsch `/de/`, Englisch `/en/`), Hell-, Dunkel- und Automatik-Modus, statischer Export. Inklusive Festpreis-Kalkulator, Website-Check, Referenzen, AGB und Kundenportal (`/de/portal/`).

## Technik

- [Next.js 16](https://nextjs.org) (App Router, statischer Export via `output: "export"`)
- Tailwind CSS v4
- framer-motion (Animationen), Lenis (weiches Scrollen)
- Schrift: Inter (lokal ausgeliefert über `next/font`)
- Kundenportal: läuft im Browser und spricht mit dem bestehenden ERP-Backend (`/api/…`, JWT, Stripe). Anmeldung über dieselben Schlüssel wie bisher (`hed_token`, `hed_user`).

## Lokal starten

```bash
npm install
npm run dev
```

Danach <http://localhost:3000> öffnen. Ohne Backend lässt sich das Kundenportal im **Demo-Modus** ausprobieren (Button auf der Login-Seite).

## Deployment (unverändert wie bisher)

Ein Push auf `main` startet `.github/workflows/deploy.yml`: GitHub baut das Docker-Image und lädt es als `ghcr.io/gygmor/hed-it-web:latest` hoch.

- `Dockerfile`: baut den statischen Export (`npm run build` → `out/`) und liefert ihn mit Caddy aus.
- `Caddyfile`: leitet `/api/*` und `/uploads/*` an das ERP-Backend (`app:3001`) weiter, leitet die Adressen der alten Website um (`/login`, `/portal/invoices`, `/reset-password?token=…` usw.) und zeigt die eigene 404-Seite.

Lokal testen:

```bash
docker build -t hed-it-web .
docker run --rm -p 8080:80 hed-it-web
```

## Umgebungsvariablen (optional, beim Build)

Siehe `.env.example`.

| Variable | Zweck |
| --- | --- |
| `NEXT_PUBLIC_PORTAL_API` | Adresse des Backends. Leer = gleiche Domain (`/api/…`), empfohlen. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Eigener Formular-Endpunkt. Leer = `/api/public/inquiry` (ERP). |
| `NEXT_PUBLIC_PSI_KEY` | Google-API-Schlüssel für den Website-Check (PageSpeed Insights API, kostenlos). |
| `NEXT_PUBLIC_BOOKING_URL` | Cal.com-Link für die Online-Terminbuchung. Ohne Link: «Termin per E-Mail vorschlagen». |

## Wo was angepasst wird

| Datei | Inhalt |
| --- | --- |
| `src/lib/site.ts` | Firmendaten: Inhaber, Adresse, E-Mail, Telefon, Verfügbarkeits-Status |
| `src/content/de.ts`, `src/content/en.ts` | Alle Texte der Website inkl. Impressum, Datenschutz und AGB |
| `src/content/portal.ts` | Texte des Kundenportals |
| `src/lib/pricing.ts` | Preise des Festpreis-Kalkulators |
| `src/lib/images.ts` | Bilder (Unsplash und Referenz-Screenshots unter `public/images/references/`) |
| `src/components/brand/Logo.tsx` | Logo, Wortmarke, Slogan-Lockup |
| `public/brand/` | Logo-Dateien (SVG) für Druck und Social Media |
| `public/bilder/`, `public/referenzen/`, `public/portre/` | Dateien der bisherigen Website (bleiben erreichbar, z. B. für Links in E-Mails) |

## Wichtig

Alles im Ordner `public/` ist öffentlich abrufbar. Niemals Datenbank-Dumps, Backups oder `.env`-Dateien dort ablegen (siehe `.gitignore`).
