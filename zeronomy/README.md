# Zeronomy.tech — eigenständige Website

Statische Website für **Zeronomy.tech** (Zero Human Company) im Stage-Design von
MOHR & MORE. Eigenes Cloudflare-Pages-Projekt `zeronomy`, getrennt von
`mohr-more.biz`.

## Aufbau

| Pfad | Zweck |
| --- | --- |
| `zeronomy/content.de.mjs`, `content.en.mjs` | Texte (DE/EN) für Startseite, Rechtstexte, 404. Zahlen als Platzhalter `{agents}` … |
| `zeronomy/render.mjs` | HTML-Renderer (Kopf, Abschnitte, Rechtstexte, 404) |
| `zeronomy/base.css` | Reset + Tokens/Grundtypografie (aus `src/app/globals.css` abgeleitet) |
| `zeronomy/zeronomy.css` | Eigene `.zn-*`-Bausteine im Stage-Design |
| `zeronomy/zeronomy.js` | Mobiles Menü, Demo-Tabs/Schritte (ohne Abhängigkeiten), Kontaktformular |
| `zeronomy/favicon.svg` | Favicon |
| `scripts/build-zeronomy.mjs` | Liest Daten, füllt Inhalte, erzeugt `out-zeronomy/` (nur Node-Bordmittel) |
| `scripts/test-zeronomy.mjs` | Baut neu und prüft Fakten, Links, Formular, Functions |

Der Build kopiert `design-system.css` und `stage.css` aus dem Hauptprojekt sowie
die Kontakt-Functions (`functions/api/kontakt.ts`, `_mail.ts`, `_archive.ts`).
Zahlen und Firmen kommen aus `src/data/team-agents.ts` und
`src/components/stage-data.ts` — nichts davon ist doppelt gepflegt.

## Bauen und prüfen

```bash
node scripts/build-zeronomy.mjs   # → out-zeronomy/
node scripts/test-zeronomy.mjs    # baut neu + Prüfungen
```

Vorschau: beliebigen statischen Server auf `out-zeronomy/` zeigen lassen
(z. B. `npx serve out-zeronomy`). `/api/kontakt` läuft nur auf Cloudflare Pages.

## Ausgabe

- `index.html` (DE), `en/index.html` (EN)
- `impressum/`, `datenschutz/`, `en/legal/`, `en/privacy/`
- `404.html`, `sitemap.xml`, `robots.txt`, `_headers`, `favicon.svg`
- `assets/` (CSS, JS)
- `functions/api/kontakt.ts` + `_mail.ts`, `_archive.ts`
- `functions/_middleware.ts` (www → Apex, erzeugt aus `functions/_middleware.ts`)

## Deploy

Job `deploy-zeronomy` in `.github/workflows/deploy.yml` läuft bei jedem Push auf
`main` (parallel zu `deploy` für `mohr-more`):

1. `node scripts/build-zeronomy.mjs`
2. `wrangler pages project create zeronomy --production-branch=main`
   (`continue-on-error`, falls das Projekt schon existiert)
3. `wrangler pages deploy out-zeronomy --project-name=zeronomy --branch=main`

## Einmalig manuell (Cloudflare / Spaceship)

1. Custom Domains am Pages-Projekt `zeronomy` setzen: `zeronomy.tech` und
   `www.zeronomy.tech`.
2. DNS bei Spaceship auf die Cloudflare-Nameserver umstellen (oder die Zonen-
   Einträge in Cloudflare übernehmen). E-Mail-Einträge (MX/SPF) in Cloudflare
   neu anlegen, sonst bricht der E-Mail-Empfang bei Spaceship ab.
3. Einen eventuellen Redirect von `zeronomy.tech` auf `mohr-more.biz/zero-humans`
   bei Spaceship entfernen, sobald die neue Seite läuft.
4. Umgebungsvariablen der Pages-Functions (Production **und** Preview):
   `CF_EMAIL_ACCOUNT_ID`, `CF_EMAIL_API_TOKEN`, `KONTAKT_TO_EMAIL` (Default
   `info@mohr-more.biz`), `KONTAKT_FROM_EMAIL` (Default
   `kontakt@mohr-more.biz`), optional `KONTAKT_FALLBACK_WEBHOOK` und
   `KONTAKT_ALERT_WEBHOOK`. Ohne die Cloudflare-Zugangsdaten antwortet
   `/api/kontakt` mit `503 mail_not_configured`.
5. KV-Bindings am Pages-Projekt anlegen (Production **und** Preview):
   `KONTAKT_RATE_KV` (Rate-Limit) und `KONTAKT_ARCHIVE` (Archiv). Ohne sie
   versendet das Formular weiter, aber Rate-Limit und Archiv sind aus.
6. `kontakt@mohr-more.biz` (Absender) und `info@mohr-more.biz` (Empfänger)
   müssen im Cloudflare-Account für Cloudflare Email Sending nutzbar sein.

## Hinweise

- Keine Preise, keine Kundenstimmen, keine erfundenen Kennzahlen. Belegte
  Zahlen: 272 Agenten, 15 Abteilungen, 5 Ebenen, 7 eigene Firmen, 2 Unternehmer.
- Keine Cookies, kein Tracking, keine Analyse.
- Schriften kommen von Fontshare und Google Fonts (externe Requests; siehe
  Datenschutzerklärung).
- Gestaltung nach dem UIZZE-Pack „Dayos“ als Referenz (Struktur), Marke,
  Farben und Schriften kommen aus dem Stage-Design.
