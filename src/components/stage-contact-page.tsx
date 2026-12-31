import { ContactForm } from "@/components/contact-form";
import { pilotContactHref, pilotCopy } from "@/components/pilot-offer";
import { StagePilotCard } from "@/components/stage-pilot-card";
import type { StageLang } from "@/components/stage-lang";
import {
  StageCrumbs,
  StageSectionHeader,
  StageStats,
  StageTermBar,
  StageTermRow,
} from "@/components/stage-ui";

/**
 * Kontaktseite /kontakt (DE) und /en/contact (EN) — Kontakt und Erstgespräch im
 * Designsystem der Startseite.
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
 *
 * Anker: DE #wege/#nachricht/#direkt, EN #channels/#message/#direct.
 */

const EMAIL = "info@mohr-more.biz";

type ContactCopy = {
  crumbs: { home: string; current: string };
  mailSubject: string;
  hero: {
    label: string;
    titlePre: string;
    titleAccent: string;
    intro: string;
    formHref: string;
    formLabel: string;
    mailLabel: string;
    metrics: { value: string; label: string }[];
    termLabel: string;
    termTitle: string;
    prompt: string;
    channel: string;
    channelText: string;
    direct: string;
    response: string;
    responseText: string;
    hours: string;
    hoursText: string;
    location: string;
    locationText: string;
    call: string;
    callText: string;
    human: string;
    foot: string;
  };
  channels: {
    id: string;
    kicker: string;
    title: string;
    intro: string;
    email: { label: string; title: string; text: string; cta: string };
    form: { label: string; title: string; text: string; cta: string };
    pilot: { title: string; text: string };
  };
  form: {
    id: string;
    kicker: string;
    title: string;
    text: string;
    email: string;
    response: string;
    responseText: string;
    hours: string;
    hoursText: string;
    location: string;
    locationText: string;
  };
  direct: {
    id: string;
    termTitle: string;
    kicker: string;
    title: string;
    text: string;
    boxEmail: string;
    boxForm: string;
    boxFormTitle: string;
    boxLocation: string;
    boxHours: string;
    hoursText: string;
    responseText: string;
    toForm: string;
    writeMail: string;
    owner: string;
    foot: string;
  };
};

const COPY: Record<StageLang, ContactCopy> = {
  de: {
    crumbs: { home: "Startseite", current: "Kontakt" },
    mailSubject: "Anfrage via Kontaktseite",
    hero: {
      label: "Kontakt // Erstgespräch",
      titlePre: "Sprechen Sie ",
      titleAccent: "mit uns.",
      intro:
        "Wir antworten binnen 24 Stunden — persönlich, unverbindlich und auf den Punkt. Wählen Sie den Weg, der Ihnen am liebsten ist.",
      formHref: "#nachricht",
      formLabel: "Nachricht schreiben",
      mailLabel: "E-Mail senden",
      metrics: [
        { value: "24 h", label: "Antwortzeit" },
        { value: "8–17", label: "Uhr · Mo–Fr" },
        { value: "Köln", label: "Deutschland" },
      ],
      termLabel: "Kontaktstatus",
      termTitle: "kontakt · erstgespräch",
      prompt: "root@mohr-more:~$ contact --status",
      channel: "kanal",
      channelText: "formular · e-mail",
      direct: "[ direkt ]",
      response: "antwort",
      responseText: "binnen 24 stunden",
      hours: "zeiten",
      hoursText: "mo–fr 8–17 uhr",
      location: "standort",
      locationText: "köln, deutschland",
      call: "gespräch",
      callText: "unverbindlich",
      human: "[ mensch ]",
      foot: "jede anfrage landet bei derselben person",
    },
    channels: {
      id: "wege",
      kicker: "Kontaktwege",
      title: "Drei Wege, ein Ansprechpartner.",
      intro: "E-Mail, Formular oder Pilot: Sie wählen den Weg. Wir melden uns binnen 24 Stunden.",
      email: {
        label: "E-Mail",
        title: "Schreiben Sie uns",
        text: "Antwort binnen 24 Stunden. Auch für nicht-eilige Anfragen.",
        cta: EMAIL,
      },
      form: {
        label: "Formular",
        title: "Nachricht in vier Feldern",
        text: "Vier Felder, DSGVO-Checkbox, fertig. Wir melden uns binnen 24 Stunden.",
        cta: "Zum Formular →",
      },
      pilot: { title: "Pilot anfragen", text: "Wir prüfen im Gespräch, ob Ihr Ablauf passt." },
    },
    form: {
      id: "nachricht",
      kicker: "Formular",
      title: "Schreiben Sie uns eine Nachricht.",
      text: "Vier Felder, DSGVO-Checkbox, fertig. Wir melden uns binnen 24 Stunden.",
      email: "E-Mail",
      response: "Antwort",
      responseText: "binnen 24 Stunden",
      hours: "Zeiten",
      hoursText: "Mo–Fr 8–17 Uhr",
      location: "Standort",
      locationText: "Köln, Deutschland",
    },
    direct: {
      id: "direkt",
      termTitle: "kontakt",
      kicker: "Direktkontakt",
      title: "Mehrere Wege, ein Ansprechpartner.",
      text: "Wählen Sie den Kanal, der Ihnen am bequemsten ist. Jede Anfrage landet bei derselben Person — versprochen.",
      boxEmail: "[ e-mail ]",
      boxForm: "[ formular ]",
      boxFormTitle: "Nachricht in vier Feldern",
      boxLocation: "[ standort ]",
      boxHours: "[ zeiten ]",
      hoursText: "Mo–Fr 8–17 Uhr",
      responseText: "Antwort binnen 24 Stunden",
      toForm: "Zum Formular →",
      writeMail: "E-Mail schreiben →",
      owner: "MOHR & MORE Business · Gunnar Mohr & Gregor Mohr",
      foot: "erstgespräch: unverbindlich ·",
    },
  },
  en: {
    crumbs: { home: "Home", current: "Contact" },
    mailSubject: "Inquiry via contact page",
    hero: {
      label: "Contact // Intro call",
      titlePre: "Talk to ",
      titleAccent: "us.",
      intro:
        "We reply within 24 hours — personally, without obligation and to the point. Choose the way you prefer.",
      formHref: "#message",
      formLabel: "Write a message",
      mailLabel: "Send an email",
      metrics: [
        { value: "24 h", label: "Response time" },
        { value: "8–17", label: "hours · Mon–Fri" },
        { value: "Cologne", label: "Germany" },
      ],
      termLabel: "Contact status",
      termTitle: "contact · intro call",
      prompt: "root@mohr-more:~$ contact --status",
      channel: "channel",
      channelText: "form · e-mail",
      direct: "[ direct ]",
      response: "response",
      responseText: "within 24 hours",
      hours: "hours",
      hoursText: "mon–fri 8am–5pm",
      location: "location",
      locationText: "cologne, germany",
      call: "call",
      callText: "no obligation",
      human: "[ human ]",
      foot: "every request lands with the same person",
    },
    channels: {
      id: "channels",
      kicker: "Ways to reach us",
      title: "Three ways, one contact.",
      intro: "Email, form or pilot: you choose the way. We get back to you within 24 hours.",
      email: {
        label: "Email",
        title: "Write to us",
        text: "Reply within 24 hours. Also for non-urgent inquiries.",
        cta: EMAIL,
      },
      form: {
        label: "Form",
        title: "A message in four fields",
        text: "Four fields, a GDPR checkbox, done. We get back to you within 24 hours.",
        cta: "To the form →",
      },
      pilot: { title: "Request a pilot", text: "We check in a conversation whether your process fits." },
    },
    form: {
      id: "message",
      kicker: "Form",
      title: "Send us a message.",
      text: "Four fields, a GDPR checkbox, done. We get back to you within 24 hours.",
      email: "Email",
      response: "Response",
      responseText: "within 24 hours",
      hours: "Hours",
      hoursText: "Mon–Fri 8am–5pm",
      location: "Location",
      locationText: "Cologne, Germany",
    },
    direct: {
      id: "direct",
      termTitle: "contact",
      kicker: "Direct contact",
      title: "Several ways, one contact.",
      text: "Choose the channel that is most convenient for you. Every request lands with the same person — promised.",
      boxEmail: "[ e-mail ]",
      boxForm: "[ form ]",
      boxFormTitle: "A message in four fields",
      boxLocation: "[ location ]",
      boxHours: "[ hours ]",
      hoursText: "Mon–Fri 8am–5pm",
      responseText: "Reply within 24 hours",
      toForm: "To the form →",
      writeMail: "Write an email →",
      owner: "MOHR & MORE Business · Gunnar Mohr & Gregor Mohr",
      foot: "intro call: no obligation ·",
    },
  },
};

export function StageContactPage({ lang = "de" }: { lang?: StageLang } = {}) {
  const t = COPY[lang];
  const pilot = pilotCopy(lang);
  const mailHref = `mailto:${EMAIL}?subject=${encodeURIComponent(t.mailSubject)}`;
  const homeHref = lang === "en" ? "/en" : "/";

  const ways = [
    {
      label: t.channels.email.label,
      title: t.channels.email.title,
      text: t.channels.email.text,
      href: mailHref,
      cta: t.channels.email.cta,
      primary: true,
    },
    {
      label: t.channels.form.label,
      title: t.channels.form.title,
      text: t.channels.form.text,
      href: `#${t.form.id}`,
      cta: t.channels.form.cta,
      primary: false,
    },
    {
      label: pilot.label,
      title: t.channels.pilot.title,
      text: `${pilot.pitch} ${t.channels.pilot.text}`,
      href: pilotContactHref("contact", lang),
      cta: `${pilot.cta} →`,
      primary: false,
    },
  ];

  return (
    <main id="main">
      {/* ── Hero ── */}
      <section className="stage-hero" aria-labelledby="contact-hero-title">
        <div className="mm-container">
          <StageCrumbs lang={lang} items={[{ label: t.crumbs.home, href: homeHref }, { label: t.crumbs.current }]} />
          <div className="stage-hero__grid">
            <div>
              <span className="stage-hero__label">{t.hero.label}</span>
              <h1 id="contact-hero-title" className="stage-page-title">
                {t.hero.titlePre}
                <span className="stage-page-title__accent">{t.hero.titleAccent}</span>
              </h1>
              <p className="stage-hero__intro">{t.hero.intro}</p>
              <div className="stage-hero__actions">
                <a href={t.hero.formHref} className="mm-btn mm-btn-primary">
                  {t.hero.formLabel}
                </a>
                <a href={mailHref} className="mm-btn mm-btn-secondary">
                  {t.hero.mailLabel}
                </a>
              </div>

              <StageStats items={t.hero.metrics} />
            </div>

            <aside className="stage-term" aria-label={t.hero.termLabel}>
              <StageTermBar title={t.hero.termTitle} right="24 h" />
              <div className="stage-term__body">
                <span className="stage-term__prompt">{t.hero.prompt}</span>
                <StageTermRow label={t.hero.channel}>
                  {t.hero.channelText} <span className="stage-term__ok">{t.hero.direct}</span>
                </StageTermRow>
                <StageTermRow label={t.hero.response}>{t.hero.responseText}</StageTermRow>
                <StageTermRow label={t.hero.hours}>{t.hero.hoursText}</StageTermRow>
                <StageTermRow label={t.hero.location}>{t.hero.locationText}</StageTermRow>
                <StageTermRow label={t.hero.call}>
                  {t.hero.callText} <span className="stage-term__ok">{t.hero.human}</span>
                </StageTermRow>
              </div>
              <div className="stage-term__foot">{t.hero.foot}</div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Kontaktwege ── */}
      <section className="stage-section" id={t.channels.id}>
        <div className="mm-container">
          <StageSectionHeader kicker={t.channels.kicker} title={t.channels.title} intro={t.channels.intro} />
          <div className="stage-grid stage-grid--3">
            {ways.map((way) => (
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

      {/* ── Formular ── */}
      <section
        className="stage-section stage-section--tight"
        id={t.form.id}
        aria-labelledby="contact-form-title"
      >
        <div className="mm-container">
          <div className="stage-glass stage-contact">
            <div className="stage-contact__intro">
              <span className="stage-kicker">{t.form.kicker}</span>
              <h2 id="contact-form-title" className="stage-section-title">
                {t.form.title}
              </h2>
              <p>{t.form.text}</p>

              <dl className="stage-contact__facts">
                <div>
                  <dt>{t.form.email}</dt>
                  <dd>
                    <a href={mailHref}>{EMAIL}</a>
                  </dd>
                </div>
                <div>
                  <dt>{t.form.response}</dt>
                  <dd>{t.form.responseText}</dd>
                </div>
                <div>
                  <dt>{t.form.hours}</dt>
                  <dd>{t.form.hoursText}</dd>
                </div>
                <div>
                  <dt>{t.form.location}</dt>
                  <dd>{t.form.locationText}</dd>
                </div>
              </dl>

              <StagePilotCard compact id="pilot" lang={lang} />
            </div>

            <ContactForm lang={lang} />
          </div>
        </div>
      </section>

      {/* ── Direktkontakt ── */}
      <section className="stage-section stage-section--tight" id={t.direct.id}>
        <div className="mm-container">
          <div className="stage-term stage-term--flat">
            <StageTermBar title={t.direct.termTitle} right="human in the loop" tone="mint" />
            <div className="stage-body-font" style={{ padding: "clamp(20px, 4vw, 40px)" }}>
              <span className="stage-kicker stage-kicker--mint">{t.direct.kicker}</span>
              <h2 className="stage-section-title" style={{ color: "var(--stage-term-fg)" }}>
                {t.direct.title}
              </h2>
              <p
                style={{
                  margin: "var(--mm-space-4) 0 0",
                  maxWidth: "62ch",
                  color: "var(--stage-term-dim)",
                }}
              >
                {t.direct.text}
              </p>

              <div className="stage-grid stage-grid--2" style={{ marginTop: "var(--mm-space-8)" }}>
                <div className="stage-dark-box">
                  <span className="stage-dark-box__label">{t.direct.boxEmail}</span>
                  <strong className="stage-dark-box__title">{EMAIL}</strong>
                  <a href={mailHref} className="stage-dark-box__link">
                    {t.direct.writeMail}
                  </a>
                </div>
                <div className="stage-dark-box">
                  <span className="stage-dark-box__label">{t.direct.boxForm}</span>
                  <strong className="stage-dark-box__title">{t.direct.boxFormTitle}</strong>
                  <a href={`#${t.form.id}`} className="stage-dark-box__link">
                    {t.direct.toForm}
                  </a>
                </div>
                <div className="stage-dark-box">
                  <span className="stage-dark-box__label">{t.direct.boxLocation}</span>
                  <strong className="stage-dark-box__title">{t.form.locationText}</strong>
                  <span className="stage-dark-box__meta">{t.direct.owner}</span>
                </div>
                <div className="stage-dark-box">
                  <span className="stage-dark-box__label">{t.direct.boxHours}</span>
                  <strong className="stage-dark-box__title">{t.direct.hoursText}</strong>
                  <span className="stage-dark-box__meta">{t.direct.responseText}</span>
                </div>
              </div>
            </div>
            <div className="stage-term__foot">
              {t.direct.foot}{" "}
              <span className="stage-term__ok">human in the loop</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
