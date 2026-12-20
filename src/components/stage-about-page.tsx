import { GROUP_FIRMS, STAGE_DATA, ZERONOMY_URL } from "@/components/stage-data";
import {
  StageBranchCard,
  StageCrumbs,
  StageCtaBlock,
  StageSectionHeader,
  StageStats,
  StageTermBar,
  StageTermRow,
} from "@/components/stage-ui";

/**
 * Seite /ueber-uns — Personen und eigene Firmen.
 *
 * Hier stehen die Namen der Unternehmer und die Details zu den eigenen Firmen
 * ("Was bei uns schon läuft"). Die Startseite nennt bewusst keine Personen und
 * zeigt nur kompakte Belege.
 *
 * Regeln für die Texte: keine erfundenen Kunden, Referenzen oder Kennzahlen; nur
 * belegbare Angaben aus dem eigenen Haus (Quelle: src/data/team-agents.ts,
 * src/data/about.ts, GROUP_FIRMS). Zeitgewinne bleiben qualitativ.
 */

const PEOPLE = [
  {
    name: "Gregor Mohr",
    role: "Commerce & Markt",
    text: "Verantwortet Strategie und Kundenbeziehungen. Über 20 Jahre Erfahrung in Handel und E-Commerce — pragmatisch und direkt.",
    focus: ["Handel & E-Commerce", "Marktprojekte der Gruppe", "Kundenbeziehungen"],
  },
  {
    name: "Gunnar Mohr",
    role: "Technologie & System",
    text: "Verantwortet Architektur, KI-Agenten und Infrastruktur. Full-Stack mit Fokus auf Cloud, Automatisierung und messbare Resultate.",
    focus: ["Technologie & Architektur", "KI-Agenten & Infrastruktur", "Aufbau des Agentensystems"],
  },
];

const METRICS = [
  { value: String(STAGE_DATA.agentCount), label: "Agenten im System" },
  { value: String(STAGE_DATA.departments.length), label: "Abteilungen" },
  { value: String(GROUP_FIRMS.length), label: "Eigene Firmen" },
];

type Area = {
  no: string;
  name: string;
  tag?: string;
  future?: boolean;
  pain: string;
  organ: string;
  control: string;
  gain: string;
};

const AREAS: Area[] = [
  {
    no: "01",
    name: "Trabusco",
    tag: "Handel · Agent to Agent · in Entwicklung",
    future: true,
    pain: "Überproduktion und nicht abverkaufte Ware liegen im Lager. Heute gibt jemand sie von Hand in Portale ein, schreibt Aufkäufer an und verhandelt jeden Preis einzeln.",
    organ: "Der Agent kennt den Bestand: was da ist, was sich verkauft hat, wie viel noch zu lösen ist. Er stellt die Ware in das Agent-to-Agent-Portal der Gruppe. Dort sitzen Aufkäufer, deren Agenten genau wissen, was gesucht wird und zu welchem Preis. Die beiden handeln Preis und Menge aus — wie zwei Menschen, nur schneller und genauer.",
    control: "Preisgrenzen, Mindestmengen und Freigaben legen wir fest. Was darunter liegt oder aus dem Rahmen fällt, entscheidet ein Mensch.",
    gain: "Ware wird ohne Vertriebsteam vermarktet — schneller, genauer und mit minimalen Kosten gegenüber einer Person.",
  },
  {
    no: "02",
    name: "Alles10Euro",
    tag: "E-Commerce",
    pain: "Bestellstatus, Retouren, Produktfragen: immer dieselben Fragen, über Telefon, Chat und Mail. Wer gerade frei ist, antwortet. Oder niemand.",
    organ: "Nimmt Status- und Retourenfragen an, prüft die Bestellung, ordnet den Fall zu und stößt Erstattung oder Ersatz an. Bei Stammkunden liegt die Historie sofort vor.",
    control: "Erstattungen über einem Grenzwert und alles, was vom Standardschema abweicht, gehen mit Kontext an das Team zurück.",
    gain: "Weniger Rückfragen im Tagesgeschäft, kürzere Wartezeiten.",
  },
  {
    no: "03",
    name: "TerminTelefon.de",
    tag: "KI-Telefonie",
    pain: "Entwicklung, Betrieb und Kundenservice in einem: Anfragen, Termine, Änderungswünsche, Rechnungen. Jeder Vorgang landet zuerst bei einem Menschen.",
    organ: "Übernimmt Entwicklungsarbeit und Weiterentwicklung, den Kundenservice und die Kommunikation: Anfragen annehmen, Termine vergeben, Änderungen einspielen, die App administrieren. Programmierarbeit bleibt bei einem Menschen.",
    control: "Code, Releases und alles, was in die Produktion geht, prüft ein Mensch. Der Betrieb drumherum läuft autonom.",
    gain: "Die Firma läuft weiter, ohne dass jede Anfrage und jede Änderung von Hand aufgenommen wird.",
  },
  {
    no: "04",
    name: "NODᵉSIM",
    tag: "eSIM, IoT & Blockchain · in Entwicklung",
    future: true,
    pain: "eSIM, IoT und Tokenisierung: spezialisierte Technik, teure Entwicklung. Web3- und Blockchain-Infrastruktur kostet normalerweise ein Team, bevor etwas läuft.",
    organ: "Das System bildet die Entwicklung ab: eSIM- und IoT-Infrastruktur, Blockchain-Protokoll, Tokenisierung — auf dem eigenen Stack statt Lizenzabhängigkeit.",
    control: "Entwicklung läuft mit Human in the Loop: Architektur, Sicherheit und Releases entscheidet ein Mensch.",
    gain: "Spezialisierte Infrastruktur, die sonst ein teures Entwicklungsteam braucht.",
  },
  {
    no: "05",
    name: "Nachhall.life",
    tag: "Stimme & Wissen",
    pain: "Ein Mensch erzählt sein Leben — und irgendwann ist seine Stimme weg. Für die Familie bleiben Fotos und eine Lücke.",
    organ: "Ein Agent führt das Interview am Telefon und baut aus Stimme, Wissen und Humor einen Klon. Anrufen kann man ihn später jederzeit: Er antwortet in der eigenen Stimme, mit dem eigenen Wissen, mit den eigenen Ratschlägen.",
    control: "Wer Zugang bekommt, entscheidet die Familie. Die Inhalte gehören dem Menschen, der sie erzählt hat.",
    gain: "Für Angehörige bleibt die Person anrufbar — mit Rat, Trost und dem, was sie ausgemacht hat.",
  },
  {
    no: "06",
    name: "VOcura.me™",
    tag: "Sprachoptimierung",
    pain: "Sprachnachrichten werden schnell und unprofessionell eingesprochen. Neu aufnehmen, nochmal, nochmal — oder rausschicken und hoffen.",
    organ: "Nimmt die Nachricht in der eigenen Stimme auf, glättet sie zu einer professionellen Sprachnachricht und übersetzt sie in 44 Sprachen — gesprochen in der eigenen Stimme. Gesteuert wird die App per Sprache.",
    control: "Vor dem Senden hört der Mensch die Nachricht und gibt sie frei.",
    gain: "Professionelle Sprachnachrichten in der eigenen Stimme, ohne Studio und ohne Neuaufnahme.",
  },
  {
    no: "07",
    name: "MOHR & MORE",
    tag: "Die Gruppe selbst",
    pain: "Social Media, Online-Marketing, SEO, Web-Pflege und Administration: laufende Aufgaben, die jeden Tag anfallen und selten fertig werden.",
    organ: "Das System fährt Social Media, Online-Marketing und SEO, pflegt die Webseiten und übernimmt die Administration. In den anderen Firmen läuft auch die Kommunikation größtenteils über das System.",
    control: "Veröffentlicht wird nach Freigabe. Die Kommunikation mit Kunden und Partnern bei MOHR & MORE führen Menschen — der persönliche Draht gehört nicht an einen Agenten.",
    gain: "Das Tagesgeschäft läuft weiter, ohne dass für jede Routine jemand eingestellt wird.",
  },
  {
    no: "08",
    name: "myAI ℡",
    tag: "Sprach-Agenten",
    pain: "Telefonate, Nachrichten, Termine, Rückfragen: Die Kommunikation läuft über viele Werkzeuge, und jedes braucht seine eigene Bedienung.",
    organ: "Der Agent nimmt Anrufe an und tätigt sie, bedient die Kommunikationskette des Nutzers: Anrufe, Nachrichten, Termine, Rückfragen. Eingerichtet wird er im Sprachdialog in der App — jeder Agent entsteht im Gespräch mit dem in-app-Agenten, der führt, Rückmeldung gibt und Informationen austauscht.",
    control: "Was der Agent zusagen darf und wen er anruft, legen Grenzen und Freigaben fest. Kritisches geht an einen Menschen.",
    gain: "Ein Agent statt vieler Werkzeuge — eingerichtet im Gespräch, nicht im Formular.",
  },
];

export function StageAboutPage() {
  return (
    <main id="main">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="stage-hero" aria-labelledby="about-hero-title">
        <div className="mm-container">
          <StageCrumbs items={[{ label: "Startseite", href: "/" }, { label: "Über uns" }]} />
          <div className="stage-hero__grid">
            <div>
              <span className="stage-hero__label">Über uns // MOHR &amp; MORE</span>
              <h1 id="about-hero-title" className="stage-page-title">
                Menschen.
                <br />
                Firmen.
                <br />
                Ein System.
              </h1>
              <p className="stage-hero__intro">
                MOHR &amp; MORE ist eine Gruppe eigener Firmen. Gregor Mohr und Gunnar Mohr führen
                das Unternehmen; {STAGE_DATA.agentCount} KI-Agenten in{" "}
                {STAGE_DATA.departments.length} Abteilungen betreiben den laufenden Betrieb. Möglich
                macht das der Zero-Human-Company-Rahmen von{" "}
                <a
                  href={ZERONOMY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="stage-inline-link"
                >
                  Zeronomy.tech
                </a>
                . Kritische Entscheidungen bleiben bei den Menschen.
              </p>
              <div className="stage-hero__actions">
                <a href="/kontakt" className="mm-btn mm-btn-primary">
                  Erstgespräch vereinbaren
                </a>
                <a href="/#einsatzgebiete" className="mm-btn mm-btn-secondary">
                  Einsatzgebiete ansehen
                </a>
              </div>

              <StageStats items={METRICS} />
            </div>

            <aside className="stage-term" aria-label="Inhaber und Rollen">
              <StageTermBar title="team · inhaber" right={String(PEOPLE.length)} />
              <div className="stage-term__body">
                <span className="stage-term__prompt">root@mohr-more:~$ who --founders</span>
                {PEOPLE.map((p) => (
                  <StageTermRow key={p.name} label="inhaber">
                    {p.name}
                    <span className="stage-term__dim" style={{ display: "block" }}>
                      {p.role}
                    </span>
                  </StageTermRow>
                ))}
                <StageTermRow label="kontrolle">
                  human in the loop <span className="stage-term__ok">[ mensch ]</span>
                </StageTermRow>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Die Personen ─────────────────────────────────────────────────── */}
      <section className="stage-section stage-section--tight" id="personen">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Die Personen"
            title="Wer führt."
            intro="Zwei Profile, ein gemeinsames System: Handel und Markt auf der einen, Technologie und Aufbau auf der anderen Seite."
          />
          <div className="stage-grid stage-grid--2">
            {PEOPLE.map((p) => (
              <article className="stage-glass stage-card" key={p.name}>
                <div className="stage-card__top">
                  <h3>{p.name}</h3>
                  <span className="stage-mono-label">{p.role}</span>
                </div>
                <p className="stage-card__text">{p.text}</p>
                <span className="stage-mono-label">Verantwortung</span>
                <ul style={{ margin: 0, paddingLeft: "1.1rem", display: "grid", gap: 4, color: "var(--mm-color-muted)", fontSize: "var(--mm-text-sm)", lineHeight: 1.5 }}>
                  {p.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bei uns läuft es schon ohne Menschen ─────────────────────────── */}
      <section className="stage-section stage-section--tight" id="betrieb">
        <div className="mm-container">
          <div className="stage-glass stage-card" style={{ padding: "clamp(20px, 4vw, 40px)" }}>
            <div className="stage-grid stage-grid--2" style={{ alignItems: "start" }}>
              <div>
                <span className="stage-kicker">Im eigenen Betrieb</span>
                <h2 className="stage-section-title" style={{ fontSize: "clamp(1.6rem, 1rem + 1.8vw, 2.3rem)" }}>
                  Bei uns läuft es schon ohne Menschen.
                </h2>
                <p style={{ margin: "var(--mm-space-4) 0 0", color: "var(--mm-color-muted)" }}>
                  <a
                    href="https://termintelefon.de"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stage-inline-link"
                  >
                    TerminTelefon.de
                  </a>{" "}
                  ist eine eigene Firma der Gruppe. Das Tagesgeschäft läuft zu 99 bis 100 Prozent
                  autonom: Anfragen annehmen, Termine vergeben, Bestätigungen schicken. Niemand
                  sitzt daneben und tippt mit.{" "}
                  <a
                    href="https://vocura.me"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stage-inline-link"
                  >
                    VOcura.me™
                  </a>{" "}
                  ist ebenfalls eine eigene Firma der Gruppe — eine App für professionelle
                  Sprachnachrichten in der eigenen Stimme.
                </p>
                <p style={{ margin: "var(--mm-space-4) 0 0", color: "var(--mm-color-muted)" }}>
                  Verbindlich wird trotzdem nichts ohne Regel oder Freigabe. Genau das ist der
                  Unterschied zwischen Autonomie und Kontrolle.
                </p>
                <p className="stage-hil" style={{ margin: "var(--mm-space-4) 0 0" }}>
                  Bei Ihnen bleibt die Entscheidung.
                </p>
              </div>

              <div className="stage-term stage-term--flat">
                <StageTermBar title="betrieb · autonomie" />
                <div className="stage-term__body">
                  <StageTermRow label="telefonie">annahme, qualifizierung, termin</StageTermRow>
                  <StageTermRow label="termine">buchen, verschieben, bestätigen</StageTermRow>
                  <StageTermRow label="freigabe">
                    human in the loop <span className="stage-term__ok">[ mensch ]</span>
                  </StageTermRow>
                </div>
                <div className="stage-term__foot">99 bis 100 % autonom im tagesgeschäft</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Was bei uns schon läuft (frühere Einsatzgebiete) ─────────────── */}
      <section className="stage-section" id="firmen">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Einsatzgebiete im eigenen Betrieb"
            title="Was bei uns läuft — und was entsteht."
            intro="Was das System in unseren Firmen heute übernimmt — und welche Themen noch in Entwicklung sind. Die Kennzeichnung an jeder Karte zeigt den Stand."
          />

          <div className="stage-grid stage-grid--2">
            {AREAS.map((b) => (
              <StageBranchCard
                key={b.no}
                no={b.no}
                title={b.name}
                tag={b.tag}
                future={b.future}
                gain={b.gain}
                blocks={[
                  { label: "Heute", text: b.pain },
                  { label: "Das System", text: b.organ },
                  { label: "Kontrolle", text: b.control },
                ]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Abschluss ────────────────────────────────────────────────────── */}
      <section className="stage-section stage-section--tight" aria-labelledby="about-cta-title">
        <div className="mm-container">
          <StageCtaBlock
            titleId="about-cta-title"
            kicker="Nächster Schritt"
            title="Sehen wir uns Ihren Ablauf an."
            actions={
              <>
                <a href="/kontakt" className="mm-btn mm-btn-primary">
                  Erstgespräch vereinbaren
                </a>
                <a href="/#einsatzgebiete" className="mm-btn mm-btn-secondary">
                  Einsatzgebiete ansehen
                </a>
              </>
            }
          >
            MOHR &amp; MORE ist eine Gruppe eigener Firmen, betrieben mit demselben Agentensystem.
            Wenn ein Ablauf aus Ihrem Haus dazu passt, sehen wir ihn uns im Erstgespräch an: was
            das System übernimmt, welche Systeme angebunden werden und wo die Entscheidung bei
            Ihnen bleibt.
          </StageCtaBlock>
        </div>
      </section>
    </main>
  );
}
