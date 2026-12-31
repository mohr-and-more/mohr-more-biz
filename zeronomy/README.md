# Zeronomy.tech — Quellen der Website

Eigenständige Produkt-Website für **Zeronomy.tech** und die Plattform **Paperclip**.
Statischer Build, keine Laufzeit-Abhängigkeiten, keine Cookies; Reichweitenmessung nur über Cloudflare Web Analytics (cookielos, vom Zonen-Betreiber eingespeist).
Gehostet auf Cloudflare Pages (Projekt `zeronomy`), Deploy über
`.github/workflows/deploy.yml` (Job `deploy-zeronomy`).

## Bauen

```bash
node scripts/build-zeronomy.mjs
```

Ergebnis ist `out-zeronomy/` (24 Seiten DE/EN, 404, Assets, `_headers`,
`robots.txt`, `sitemap.xml`, Pages Functions). Der Build bricht ab, wenn
Metadaten fehlen, Platzhalter offen bleiben oder Titel doppelt vorkommen.

Vorschau lokal (jeder beliebige Static-Server, z. B.):

```bash
npx serve out-zeronomy
```

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `content.site.mjs` | Marke, Navigation, Footer, Beispielkonsole, Kontaktformular, FAQ-Seite, Rechtstexte |
| `content.pages.mjs` | Startseite, Paperclip (Produktseite), Einsatzgebiete |
| `content.company.mjs` | Preise, Sicherheit, Integrationen, Über uns, Agentenverzeichnis |
| `render.mjs` | HTML-Renderer, Routen, Kopf/Footer, JSON-LD |
| `site.css` | Designsystem (Papier, Tinte, Kobalt; Geist, Instrument Serif, Geist Mono) |
| `site.js` | Mobiles Menü, Konsolen-Tabs, Freigabe-Demo, Ablauf-Demo, Agentenfilter, Formular |
| `favicon.svg` | Paperclip-Marke |
| `fonts/` | Lokale Schriftarten (Geist, Geist Mono, Instrument Serif; WOFF2, OFL) |

Texte werden als `{ de, en }`-Paare gepflegt (`t(de, en)`), der Build wählt
die Sprache. Platzhalter `{agents}`, `{departments}`, `{levels}` und
`{securityAgents}` werden aus `src/data/team-agents.ts` gefüllt — es gibt keine
hartcodierten Agentenzahlen. Preise stehen ausschließlich als „Auf Anfrage“ /
„On request“ in den Inhalten.

## Fakten

Alle Zahlen stammen aus `src/data/team-agents.ts` (Stand des Builds):
272 Agenten, 14 Abteilungen, 5 Ebenen (Level 0–4), 25 Agenten in der
Abteilung IT-Sicherheit (`security`). Die Abteilungsverteilung auf Startseite,
Konsole und Agentenseite wird daraus berechnet.

## Routen

DE: `/`, `/paperclip/`, `/einsatzgebiete/`, `/agenten/`, `/preise/`,
`/sicherheit/`, `/integrationen/`, `/ueber-uns/`, `/kontakt/`, `/faq/`,
`/impressum/`, `/datenschutz/`

EN: `/en/`, `/en/paperclip/`, `/en/use-cases/`, `/en/agents/`, `/en/pricing/`,
`/en/security/`, `/en/integrations/`, `/en/about/`, `/en/contact/`, `/en/faq/`,
`/en/legal/`, `/en/privacy/`

## Kontaktformular (`/api/kontakt`)

Die Functions werden aus `functions/api/` übernommen (`kontakt.ts`, `_mail.ts`,
`_archive.ts`); `_mail.ts` nutzt dabei die Herkunft `zeronomy.tech/api/kontakt`.
Die Middleware leitet `www.zeronomy.tech` auf `zeronomy.tech` um.

Der Versand braucht Umgebungsvariablen im Cloudflare-Pages-Projekt `zeronomy`
(Settings → Environment variables), siehe Kopf von `functions/api/kontakt.ts`:

- `CF_EMAIL_ACCOUNT_ID`, `CF_EMAIL_API_TOKEN` (Mailversand)
- `KONTAKT_TO_EMAIL` (Default `info@mohr-more.biz`), `KONTAKT_FROM_EMAIL`
  (Default `kontakt@mohr-more.biz`)
- optional: `KONTAKT_FALLBACK_WEBHOOK`, `KONTAKT_ALERT_WEBHOOK`
- optionale KV-Bindings: `KONTAKT_RATE_KV`, `KONTAKT_ARCHIVE`

Ohne Konfiguration antwortet die API mit `503 mail_not_configured`; das
Formular zeigt dann einen Hinweis und einen E-Mail-Fallback auf
`info@mohr-more.biz`.

## Rechtliches

Betreiberin der Website ist MOHR & MORE Business, Gunnar Mohr & Gregor Mohr,
Köln (Impressum und Datenschutzerklärung im Build). Die Schriftarten (Geist,
Geist Mono, Instrument Serif) liegen lokal unter `zeronomy/fonts/` und werden
mitgebaut; externe Ressource ist nur das cookielose
Cloudflare-Web-Analytics-Skript. Hinweise dazu stehen in der
Datenschutzerklärung.
