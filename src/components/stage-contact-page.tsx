import { ContactForm } from "@/components/contact-form";
import { PILOT_CTA, PILOT_LABEL, PILOT_PITCH, pilotContactHref } from "@/components/pilot-offer";
import { StagePilotCard } from "@/components/stage-pilot-card";
import {
  StageCrumbs,
  StageSectionHeader,
  StageStats,
  StageTermBar,
  StageTermRow,
} from "@/components/stage-ui";

/**
 * Kontaktseite /kontakt — Kontakt und Erstgespräch im Designsystem der
 * Startseite.
 *
 * Nutzt das bestehende Kontaktformular (`ContactForm`) mit demselben Endpunkt
 * wie /kontakt (Validierung, Honeypot, Rate-Limit, mailto-Fallback). Kontakt-
 * daten nur aus belegten Quellen: info@mohr-more.biz und Köln, Deutschland
 * (Impressum), Mo–Fr 8–17 Uhr und Antwort binnen 24 Stunden (Kontaktseite).
 * Platzhalter für Telefon und Anschrift werden hier nicht übernommen.
 *
 * Der Pilot ist der dritte Kontaktweg und steht zusätzlich kompakt in der
 * Formularspalte. Preise kommen aus `pilot-offer.ts` und sind bis zur
 * bestätigten Kalkulation ausgeblendet.
 */

const EMAIL = "info@mohr-more.biz";
const MAIL_SUBJECT = "Anfrage via Kontaktseite";
const MAIL_HREF = `mailto:${EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}`;

const WAYS = [
  {
    label: "E-Mail",
    title: "Schreiben Sie uns",
    text: "Antwort binnen 24 Stunden. Auch für nicht-eilige Anfragen.",
    href: MAIL_HREF,
    cta: EMAIL,
    primary: true,
  },
  {
    label: "Formular",
    title: "Nachricht in vier Feldern",
    text: "Vier Felder, DSGVO-Checkbox, fertig. Wir melden uns binnen 24 Stunden.",
    href: "#nachricht",
    cta: "Zum Formular →",
    primary: false,
  },
  {
    label: PILOT_LABEL,
    title: "Pilot anfragen",
    text: `${PILOT_PITCH} Wir prüfen im Gespräch, ob Ihr Ablauf passt.`,
    href: pilotContactHref("contact"),
    cta: `${PILOT_CTA} →`,
    primary: false,
  },
];

const METRICS = [
  { value: "24 h", label: "Antwortzeit" },
  { value: "8–17", label: "Uhr · Mo–Fr" },
  { value: "Köln", label: "Deutschland" },
];

export function StageContactPage() {
  return (
    <main id="main">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="stage-hero" aria-labelledby="contact-hero-title">
        <div className="mm-container">
          <StageCrumbs items={[{ label: "Startseite", href: "/" }, { label: "Kontakt" }]} />
          <div className="stage-hero__grid">
            <div>
              <span className="stage-hero__label">Kontakt // Erstgespräch</span>
              <h1 id="contact-hero-title" className="stage-page-title">
                Sprechen Sie <span className="stage-page-title__accent">mit uns.</span>
              </h1>
              <p className="stage-hero__intro">
                Wir antworten binnen 24 Stunden — persönlich, unverbindlich und auf den Punkt.
                Wählen Sie den Weg, der Ihnen am liebsten ist.
              </p>
              <div className="stage-hero__actions">
                <a href="#nachricht" className="mm-btn mm-btn-primary">
                  Nachricht schreiben
                </a>
                <a href={MAIL_HREF} className="mm-btn mm-btn-secondary">
                  E-Mail senden
                </a>
              </div>

              <StageStats items={METRICS} />
            </div>

            <aside className="stage-term" aria-label="Kontaktstatus">
              <StageTermBar title="kontakt · erstgespräch" right="24 h" />
              <div className="stage-term__body">
                <span className="stage-term__prompt">root@mohr-more:~$ contact --status</span>
                <StageTermRow label="kanal">
                  formular · e-mail <span className="stage-term__ok">[ direkt ]</span>
                </StageTermRow>
                <StageTermRow label="antwort">binnen 24 stunden</StageTermRow>
                <StageTermRow label="zeiten">mo–fr 8–17 uhr</StageTermRow>
                <StageTermRow label="standort">köln, deutschland</StageTermRow>
                <StageTermRow label="gespräch">
                  unverbindlich <span className="stage-term__ok">[ mensch ]</span>
                </StageTermRow>
              </div>
              <div className="stage-term__foot">jede anfrage landet bei derselben person</div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Kontaktwege ──────────────────────────────────────────────────── */}
      <section className="stage-section" id="wege">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Kontaktwege"
            title="Drei Wege, ein Ansprechpartner."
            intro="E-Mail, Formular oder Pilot: Sie wählen den Weg. Wir melden uns binnen 24 Stunden."
          />
          <div className="stage-grid stage-grid--3">
            {WAYS.map((way) => (
              <article className="stage-glass stage-card stage-contact-card" key={way.title}>
                <div className="stage-card__top">
                  <h3>{way.title}</h3>
                  <span className="stage-mono-label">{way.label}</span>
                </div>
                <p className="stage-card__text">{way.text}</p>
                <a
                  href={way.href}
                  className={`mm-btn ${way.primary ? "mm-btn-primary" : "mm-btn-secondary"} stage-contact-card__btn`}
                >
                  {way.cta}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Formular ─────────────────────────────────────────────────────── */}
      <section
        className="stage-section stage-section--tight"
        id="nachricht"
        aria-labelledby="contact-form-title"
      >
        <div className="mm-container">
          <div className="stage-glass stage-contact">
            <div className="stage-contact__intro">
              <span className="stage-kicker">Formular</span>
              <h2 id="contact-form-title" className="stage-section-title">
                Schreiben Sie uns eine Nachricht.
              </h2>
              <p>Vier Felder, DSGVO-Checkbox, fertig. Wir melden uns binnen 24 Stunden.</p>

              <dl className="stage-contact__facts">
                <div>
                  <dt>E-Mail</dt>
                  <dd>
                    <a href={MAIL_HREF}>{EMAIL}</a>
                  </dd>
                </div>
                <div>
                  <dt>Antwort</dt>
                  <dd>binnen 24 Stunden</dd>
                </div>
                <div>
                  <dt>Zeiten</dt>
                  <dd>Mo–Fr 8–17 Uhr</dd>
                </div>
                <div>
                  <dt>Standort</dt>
                  <dd>Köln, Deutschland</dd>
                </div>
              </dl>

              <StagePilotCard compact id="pilot" />
            </div>

            <ContactForm lang="de" />
          </div>
        </div>
      </section>

      {/* ── Direktkontakt ────────────────────────────────────────────────── */}
      <section className="stage-section stage-section--tight" id="direkt">
        <div className="mm-container">
          <div className="stage-term stage-term--flat">
            <StageTermBar title="kontakt" right="human in the loop" tone="mint" />
            <div className="stage-body-font" style={{ padding: "clamp(20px, 4vw, 40px)" }}>
              <span className="stage-kicker stage-kicker--mint">Direktkontakt</span>
              <h2 className="stage-section-title" style={{ color: "var(--stage-term-fg)" }}>
                Mehrere Wege, ein Ansprechpartner.
              </h2>
              <p
                style={{
                  margin: "var(--mm-space-4) 0 0",
                  maxWidth: "62ch",
                  color: "var(--stage-term-dim)",
                }}
              >
                Wählen Sie den Kanal, der Ihnen am bequemsten ist. Jede Anfrage landet bei
                derselben Person — versprochen.
              </p>

              <div className="stage-grid stage-grid--2" style={{ marginTop: "var(--mm-space-8)" }}>
                <div className="stage-dark-box">
                  <span className="stage-dark-box__label">[ e-mail ]</span>
                  <strong className="stage-dark-box__title">{EMAIL}</strong>
                  <a href={MAIL_HREF} className="stage-dark-box__link">
                    E-Mail schreiben →
                  </a>
                </div>
                <div className="stage-dark-box">
                  <span className="stage-dark-box__label">[ formular ]</span>
                  <strong className="stage-dark-box__title">Nachricht in vier Feldern</strong>
                  <a href="#nachricht" className="stage-dark-box__link">
                    Zum Formular →
                  </a>
                </div>
                <div className="stage-dark-box">
                  <span className="stage-dark-box__label">[ standort ]</span>
                  <strong className="stage-dark-box__title">Köln, Deutschland</strong>
                  <span className="stage-dark-box__meta">
                    MOHR &amp; MORE Business · Gunnar Mohr &amp; Gregor Mohr
                  </span>
                </div>
                <div className="stage-dark-box">
                  <span className="stage-dark-box__label">[ zeiten ]</span>
                  <strong className="stage-dark-box__title">Mo–Fr 8–17 Uhr</strong>
                  <span className="stage-dark-box__meta">Antwort binnen 24 Stunden</span>
                </div>
              </div>
            </div>
            <div className="stage-term__foot">
              erstgespräch: unverbindlich ·{" "}
              <span className="stage-term__ok">human in the loop</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
