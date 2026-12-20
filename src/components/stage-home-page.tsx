import { PILOT_CTA, pilotContactHref } from "@/components/pilot-offer";
import { GROUP_FIRMS, STAGE_DATA, ZERONOMY_URL } from "@/components/stage-data";
import { StagePilotCard } from "@/components/stage-pilot-card";
import {
  StageBranchCard,
  StageCtaBlock,
  StageSectionHeader,
  StageStats,
  StageTermBar,
  StageTermRow,
} from "@/components/stage-ui";

/**
 * Startseite / — MOHR & MORE als Gruppe eigener Firmen.
 *
 * Kernaussage: MOHR & MORE ist das Dach eigener Firmen. Das Agentensystem ist
 * der Betrieb, nicht eine Demo. Die Zero Human Company und Zeronomy.tech
 * werden bewusst erst im Abschnitt "Die Gruppe" genannt — als Brücke, wie das
 * System zwei Unternehmern mehrere Firmen tragen lässt. Nicht im Hero.
 *
 * Aufbau:
 * - Einsatzgebiete sind konkrete Aufgaben für Kunden: Leadgenerierung, Social
 *   Media, Kundensupport, Buchhaltung, Telefonie, Recruiting — je mit dem, was
 *   das System übernimmt, und dem, was beim Menschen bleibt.
 * - Die Gruppe und "Bei uns läuft es schon ohne Menschen" belegen den Betrieb.
 *   Personen und die Firmen-Karten im Detail stehen auf /ueber-uns.
 * - Keine Namen auf der Startseite (Vorgabe aus dem Auftrag); die Personen
 *   stehen auf /ueber-uns.
 * - Keine Video-Platzhalter und keine Drehbücher in der öffentlichen Vorschau; die Drehbücher liegen intern in docs/internal/stage-video-scripts.md.
 * - Human in the loop als wiederkehrender Slogan.
 * - Der Pilot-Block steht nach den drei Schritten im Ablauf. Preise kommen aus
 *   `pilot-offer.ts` und sind bis zur bestätigten Kalkulation ausgeblendet.
 * - Projekte als Beleg des Betriebs, ohne Kundenreferenz-Disclaimer.
 *
 * Regeln für die Texte: keine erfundenen Kunden, Referenzen oder Kennzahlen; nur
 * belegbare Zahlen aus dem eigenen Haus (272 Agenten, 15 Abteilungen, 5 Ebenen,
 * Quelle: `src/data/team-agents.ts`). Zeitgewinne bleiben qualitativ.
 */

const METRICS = [
  { value: String(STAGE_DATA.agentCount), label: "Agenten im System" },
  { value: String(STAGE_DATA.departments.length), label: "Abteilungen" },
  { value: String(STAGE_DATA.levels.length), label: "Hierarchie-Ebenen" },
];

const LEVELS = [
  { level: "Ebene 0", role: "Geschäftsführung", detail: "KALi · CEO (KI)" },
  { level: "Ebene 1", role: "C-Level", detail: "Strategie, Innovation, Qualität" },
  { level: "Ebene 2", role: "Direktion", detail: "Fachliche Führung je Abteilung" },
  { level: "Ebene 3", role: "Fachbereiche", detail: "Spezialisten für Aufgaben" },
  { level: "Ebene 4", role: "Ausführung", detail: "Operative Agenten" },
];

// Die acht größten Abteilungen; die übrigen stehen als Fließtext darunter.
const DEPARTMENTS = STAGE_DATA.departments.slice(0, 8);

type UseCase = {
  no: string;
  title: string;
  tag: string;
  system: string;
  human: string;
  gain: string;
};

const USE_CASES: UseCase[] = [
  {
    no: "01",
    title: "Leadgenerierung & Vertrieb",
    tag: "Vom Lead zum Termin",
    system:
      "Recherchiert passende Unternehmen und Ansprechpartner, schreibt sie persönlich an, qualifiziert Antworten und schlägt Termine vor. Jeder Schritt wird protokolliert.",
    human:
      "Angebot, Preis und Abschluss bleiben bei Ihnen. Was das System zusagen darf, legen Sie vorher fest.",
    gain: "Aus Anfragen werden qualifizierte Termine — nachvollziehbar dokumentiert.",
  },
  {
    no: "02",
    title: "Social Media & Marketing",
    tag: "Redaktion & Kampagnen",
    system:
      "Plant Beiträge, schreibt Texte, erstellt Grafiken und bereitet Kampagnen und Themen aus Trends und Suchanfragen vor.",
    human:
      "Veröffentlicht wird nach Ihrer Freigabe. Sprache, Marke und Grenzen legt Ihr Team fest.",
    gain: "Die Redaktion läuft weiter, ohne dass jede Aufgabe von Hand angestoßen wird.",
  },
  {
    no: "03",
    title: "Kundensupport",
    tag: "Telefon, Chat, E-Mail",
    system:
      "Beantwortet wiederkehrende Fragen zu Bestellung, Lieferung, Retoure und Rechnung, prüft den Status im System und leitet Sonderfälle mit Kontext weiter.",
    human: "Erstattungen über einem Grenzwert und abweichende Fälle entscheidet ein Mensch.",
    gain: "Kürzere Wartezeiten und weniger Rückfragen im Tagesgeschäft.",
  },
  {
    no: "04",
    title: "Buchhaltung & Controlling",
    tag: "Belege & Kennzahlen",
    system:
      "Liest Belege und Rechnungen, ordnet sie zu, gleicht Zahlungen ab, erinnert an offene Posten und bereitet Kennzahlen und Abweichungen als Bericht vor.",
    human:
      "Buchungen und Freigaben prüft ein Mensch. Die Steuerberatung bleibt bei Ihrer Kanzlei.",
    gain: "Belege und Zahlen sind aktuell, bevor der Monatsabschluss beginnt.",
  },
  {
    no: "05",
    title: "Telefonie & Termine",
    tag: "Anrufe & Buchung",
    system:
      "Nimmt Anrufe an, beantwortet Fragen, vergibt, verschiebt und bestätigt Termine — auf Wunsch in mehreren Sprachen.",
    human:
      "Grenzen und Freigaben legen Sie fest; kritische Anliegen gehen mit Kontext an einen Menschen.",
    gain: "Erreichbar auch außerhalb der Geschäftszeiten, ohne dass jemand danebensitzt.",
  },
  {
    no: "06",
    title: "Recruiting & Verwaltung",
    tag: "Bewerbungen & Backoffice",
    system:
      "Liest Bewerbungen, gleicht sie mit der Stelle ab, fordert fehlende Unterlagen an, koordiniert Gespräche und übernimmt wiederkehrende Verwaltungsaufgaben.",
    human:
      "Einladung, Zusage und Absage kommen von Ihnen. Personalentscheidungen trifft ein Mensch.",
    gain: "Weniger Verwaltungsarbeit, ohne die Entscheidung abzugeben.",
  },
];

const CONTROL = [
  {
    key: "freigabe",
    title: "Freigaben",
    text: "Kritische Schritte laufen erst nach menschlicher Bestätigung. Die Grenzen legen Sie fest.",
  },
  {
    key: "rechte",
    title: "Rechte",
    text: "Agenten sehen und ändern nur, was für ihren Prozess freigegeben ist.",
  },
  {
    key: "protokoll",
    title: "Protokoll",
    text: "Jede Aktion bleibt nachvollziehbar: wer, was, wann, mit welchem Ergebnis.",
  },
  {
    key: "eskalation",
    title: "Eskalation",
    text: "Grenzfälle und Konflikte gehen mit Kontext an einen Menschen, nicht in eine Sackgasse.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Prozess verstehen",
    text: "Wir sehen uns den Ablauf an, die Systeme dahinter, die Regeln und die Ausnahmen. Ergebnis: ein abgegrenzter Prozess mit klarer Messgröße.",
  },
  {
    num: "02",
    title: "Pilot definieren",
    text: "Wir grenzen den Ablauf ab, legen die Messgröße fest und bestimmen, welche Schritte das System übernimmt und wo Freigaben nötig sind.",
  },
  {
    num: "03",
    title: "Integrieren & betreiben",
    text: "Anbindung an Ihre Systeme, Rechte, Protokollierung und Übergabe. Danach entscheidet die Messung, ob wir erweitern.",
  },
];

export function StageHomePage() {
  return (
    <main id="main">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="stage-hero" aria-labelledby="stage-hero-title">
        <div className="mm-container">
          <div className="stage-hero__grid">
            <div>
              <span className="stage-hero__label">MOHR &amp; MORE BUSINESS // 2026</span>
              <h1 id="stage-hero-title">
                Commerce.
                <br />
                Technology.
                <br />
                Execution.
              </h1>
              <p className="stage-hero__intro">
                MOHR &amp; MORE ist eine Gruppe eigener Firmen: Handel, Telefonie, Sprache,
                Infrastruktur. Was sie verbindet, ist ein System aus {STAGE_DATA.agentCount}{" "}
                KI-Agenten in {STAGE_DATA.departments.length} Abteilungen. Sie übernehmen
                wiederkehrende Arbeit in Vertrieb, Marketing, Support und Backoffice — kritische
                Schritte bleiben bei Ihnen.
              </p>
              <div className="stage-hero__actions">
                <a href="#einsatzgebiete" className="mm-btn mm-btn-primary">
                  Einsatzgebiete ansehen
                </a>
                <a href="/kontakt" className="mm-btn mm-btn-secondary">
                  Erstgespräch vereinbaren
                </a>
              </div>

              <StageStats items={METRICS} />
              <p className="stage-hero__note">
                Für einen einzelnen Prozess startet ein kleines Agententeam. Es wächst mit der
                Aufgabe und mit der Messung — der Rest des Systems bleibt im Hintergrund.
              </p>
            </div>

            <div className="stage-term" aria-label="Aufbau des Agentensystems">
              <StageTermBar title="system · struktur" right={String(STAGE_DATA.agentCount)} />
              <div className="stage-term__body">
                <span className="stage-term__prompt">root@mohr-more:~$ system --levels</span>
                {LEVELS.map((l) => (
                  <StageTermRow key={l.level} label={l.level}>
                    {l.role}
                    <span className="stage-term__dim" style={{ display: "block" }}>
                      {l.detail}
                    </span>
                  </StageTermRow>
                ))}
              </div>
              <div className="stage-term__foot">
                kontrolle: <span className="stage-term__ok">human in the loop</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Einsatzgebiete: konkrete Aufgaben für Kunden ─────────────────── */}
      <section className="stage-section" id="einsatzgebiete">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Einsatzgebiete"
            title="Einsatzgebiete. Was das System übernimmt."
            intro="Sechs Aufgaben, die das System für Ihr Unternehmen übernehmen kann — mit dem, was das System tut, und dem, was beim Menschen bleibt."
          />

          <div className="stage-grid stage-grid--2">
            {USE_CASES.map((u) => (
              <StageBranchCard
                key={u.no}
                no={u.no}
                title={u.title}
                tag={u.tag}
                gain={u.gain}
                blocks={[
                  { label: "Das System", text: u.system },
                  { label: "Der Mensch", text: u.human },
                ]}
              />
            ))}
          </div>

          <p className="stage-usecase-proof">
            <strong>Im eigenen Betrieb belegt:</strong>{" "}
            <a href="https://termintelefon.de" target="_blank" rel="noopener noreferrer" className="stage-inline-link">
              TerminTelefon.de
            </a>{" "}
            nimmt Anfragen an und vergibt Termine. Alles10Euro beantwortet Bestellstatus und
            Retouren. MOHR &amp; MORE fährt Social Media, Online-Marketing und SEO.{" "}
            <a href="/ueber-uns" className="stage-inline-link">
              Was bei uns läuft →
            </a>
          </p>
        </div>
      </section>

      {/* ── Die Gruppe ───────────────────────────────────────────────────── */}
      <section className="stage-section" id="gruppe">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Die Gruppe"
            title="Eigene Firmen, ein System."
            intro="MOHR &amp; MORE ist keine einzelne Marke, sondern der Zusammenhang eigener Unternehmen. Jede Firma steht für sich: eigener Name, eigener Markt, eigene Verantwortung. Was sie teilen, ist das System, mit dem sie arbeiten."
          />
          <ul className="stage-projects">
            {GROUP_FIRMS.map((p) => (
              <li key={p.name}>
                {p.url ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stage-projects__link"
                  >
                    <strong>{p.name}</strong>
                  </a>
                ) : (
                  <strong>{p.name}</strong>
                )}
                <span>{p.field}</span>
              </li>
            ))}
          </ul>
          <p style={{ margin: "var(--mm-space-4) 0 0", color: "var(--mm-color-muted)", fontSize: "var(--mm-text-sm)", maxWidth: "80ch" }}>
            Jede dieser Firmen ist ein eigenes Unternehmen — keine Marke, keine Abteilung. Was sie
            verbindet, ist die Zusammenarbeit unter dem Dach von MOHR &amp; MORE.
          </p>

          <div className="stage-glass stage-card" style={{ marginTop: "var(--mm-space-8)" }}>
            <div className="stage-card__top">
              <h3>Bei uns läuft es schon ohne Menschen.</h3>
              <span className="stage-mono-label">Im eigenen Betrieb</span>
            </div>
            <p className="stage-card__text" style={{ maxWidth: "76ch" }}>
              TerminTelefon.de ist eine eigene Firma der Gruppe. Das Tagesgeschäft läuft zu 99 bis
              100 Prozent autonom: Anfragen annehmen, Termine vergeben, Bestätigungen schicken.
              Verbindlich wird trotzdem nichts ohne Regel oder Freigabe — genau das ist der
              Unterschied zwischen Autonomie und Kontrolle.
            </p>
            <p style={{ margin: 0 }}>
              <a href="/ueber-uns" className="stage-inline-link">
                Mehr über uns und unsere Firmen →
              </a>
            </p>
          </div>

          {/* Brücke: erste Nennung von Zero Human Company und Zeronomy.tech. */}
          <div className="stage-glass stage-origin" style={{ marginTop: "var(--mm-space-8)" }}>
            <div className="stage-origin__copy">
              <span className="stage-kicker">Der Rahmen</span>
              <h3 className="stage-origin__title">
                Zwei Unternehmer. {GROUP_FIRMS.length} Firmen. Ein Rahmen.
              </h3>
              <p>
                MOHR &amp; MORE ist das Dach, unter dem die eigenen Firmen geführt werden.
                Möglich macht das die <strong>Zero Human Company</strong>: ein Rahmen, in dem
                KI-Agenten die laufende Arbeit übernehmen. <strong>Zero Economy</strong> heißt
                das Prinzip — keine Mitarbeiter und keine Gehaltskosten für das Tagesgeschäft.
                Die Entscheidungen bleiben bei den Menschen.
              </p>
              <p>
                Hinter dem Rahmen steht <strong>Zeronomy.tech</strong> — die Firma hinter der
                Zero Human Company. MOHR &amp; MORE arbeitet mit diesem Rahmen.
              </p>
              <div className="stage-actions">
                <a href="/zero-humans" className="mm-btn mm-btn-primary">
                  Was heißt Zero Human?
                </a>
                <a
                  href={ZERONOMY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mm-btn mm-btn-secondary"
                >
                  Zeronomy.tech ansehen ↗
                </a>
              </div>
            </div>

            <aside className="stage-term" aria-label="Vom Dach bis zur Herkunft">
              <StageTermBar title="herkunft" right="zeronomy.tech" tone="mint" />
              <div className="stage-term__body">
                <span className="stage-term__prompt">root@mohr-more:~$ system --origin</span>
                <StageTermRow label="dach">MOHR &amp; MORE BUSINESS</StageTermRow>
                <StageTermRow label="firmen">{GROUP_FIRMS.length} eigene Unternehmen</StageTermRow>
                <StageTermRow label="rahmen">Zero Human Company</StageTermRow>
                <StageTermRow label="dahinter">Zeronomy.tech</StageTermRow>
              </div>
              <div className="stage-term__foot">
                prinzip: <span className="stage-term__ok">zero economy</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Das System ───────────────────────────────────────────────────── */}
      <section className="stage-section" id="system">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Das System"
            title="Das System ist das Unternehmen."
            intro="Kein einzelner Bot, sondern ein Betrieb: Forschung, Engineering, Marketing, Finanzen, Qualität. Jede Abteilung hat Aufgaben, Zuständigkeiten und eine Eskalation. Was in unseren Firmen anfällt, läuft durch dieses System."
          />
          <div className="stage-grid stage-grid--3">
            {[
              {
                title: "Abteilungen statt Einzelbots",
                text: "Jede Abteilung hat Aufgaben, Zuständigkeiten und eine Eskalation. Das System arbeitet wie ein Betrieb, nicht wie eine Sammlung einzelner Bots.",
              },
              {
                title: "Das System führt den Betrieb",
                text: "Es steuert die eigenen Firmen: Commerce, Telefonie, Infrastruktur, Sprache. Was dort passiert, ist der laufende Betrieb.",
              },
              {
                title: "Kontrolle ist eingebaut",
                text: "Kritische Schritte laufen erst nach Freigabe. Die Grenzen legen die Menschen fest, die die Verantwortung tragen.",
              },
            ].map((c) => (
              <article className="stage-glass stage-card" key={c.title}>
                <div className="stage-card__top">
                  <h3>{c.title}</h3>
                  <span className="stage-mono-label">[ ok ]</span>
                </div>
                <p style={{ margin: 0, color: "var(--mm-color-muted)", fontSize: "var(--mm-text-sm)", lineHeight: 1.6 }}>
                  {c.text}
                </p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: "var(--mm-space-10)" }}>
            <span className="stage-mono-label">Abteilungen &amp; Größe</span>
            <div className="stage-depts" style={{ marginTop: "var(--mm-space-4)" }}>
              {DEPARTMENTS.map((d) => (
                <div className="stage-dept" key={d.name}>
                  <span>{d.name}</span>
                  <strong>{d.count}</strong>
                </div>
              ))}
            </div>
            <p style={{ margin: "var(--mm-space-4) 0 0", color: "var(--mm-color-faint)", fontSize: "var(--mm-text-sm)" }}>
              Dazu Sicherheit &amp; Qualität, Betrieb, Design &amp; Doku, Prototyping, Innovation,
              Systemadministration und die Geschäftsführung.
            </p>
          </div>

          <div style={{ marginTop: "var(--mm-space-8)", display: "grid", gap: "var(--mm-space-4)", justifyItems: "start", maxWidth: "74ch" }}>
            <p style={{ margin: 0, color: "var(--mm-color-muted)" }}>
              {STAGE_DATA.agentCount} Agenten sind über Jahre entstanden. Abteilungen beliefern, prüfen und
              korrigieren einander — wie in einem gewachsenen Unternehmen. Für einen Prozess
              braucht es nur ein kleines Agententeam: Es startet mit einer klaren Aufgabe und
              wächst mit der Messung.
            </p>
            <p className="stage-hil" style={{ margin: 0 }}>
              Bei Ihnen bleibt die Entscheidung.
            </p>
            <a href="/zero-humans/team" className="mm-btn mm-btn-secondary">
              Das KI-Team ansehen
            </a>
          </div>
        </div>
      </section>

      {/* ── Kontrolle ────────────────────────────────────────────────────── */}
      <section className="stage-section" id="kontrolle">
        <div className="mm-container">
          <div className="stage-term stage-term--flat">
            <StageTermBar title="governance" right="human in the loop" tone="mint" />
            <div className="stage-body-font" style={{ padding: "clamp(20px, 4vw, 40px)" }}>
              <span className="stage-kicker stage-kicker--mint">Kontrolle</span>
              <h2 className="stage-section-title" style={{ color: "var(--stage-term-fg)" }}>
                Human in the loop. Bei Ihnen bleibt die Entscheidung.
              </h2>
              <p style={{ margin: "var(--mm-space-4) 0 0", maxWidth: "62ch", color: "var(--stage-term-dim)" }}>
                Das System übernimmt die Wiederholung. Der Mensch übernimmt die Verantwortung. Vier
                Regeln gelten für jeden Prozess, den wir begleiten.
              </p>

              <div className="stage-grid stage-grid--2" style={{ marginTop: "var(--mm-space-8)" }}>
                {CONTROL.map((c) => (
                  <div className="stage-dark-box" key={c.key}>
                    <span className="stage-dark-box__label">[ {c.key} ]</span>
                    <strong className="stage-dark-box__title">{c.title}</strong>
                    <span className="stage-dark-box__meta">{c.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Ablauf ───────────────────────────────────────────────────────── */}
      <section className="stage-section" id="ablauf">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Zusammenarbeit"
            title="In drei Schritten zum ersten Prozess."
            intro="Wir starten nicht mit einem großen Transformationsprogramm. Wir starten mit einem Ablauf, der sich messen lässt."
          />
          <div className="stage-grid stage-grid--3">
            {STEPS.map((s) => (
              <article className="stage-glass stage-step" key={s.num}>
                <span className="stage-step__num">{s.num}</span>
                <h3 style={{ fontSize: "var(--mm-text-lg)" }}>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          <StagePilotCard source="home" id="pilot" />
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="stage-section stage-section--tight" aria-labelledby="stage-cta-title">
        <div className="mm-container">
          <StageCtaBlock
            titleId="stage-cta-title"
            kicker="Nächster Schritt"
            title="Sie sprechen mit der Gruppe, nicht mit einem KI-Anbieter."
            actions={
              <>
                <a href={pilotContactHref("home")} className="mm-btn mm-btn-primary">
                  {PILOT_CTA}
                </a>
                <a href="/ueber-uns" className="mm-btn mm-btn-secondary">
                  Mehr über uns
                </a>
              </>
            }
          >
            MOHR &amp; MORE ist eine Gruppe eigener Firmen, betrieben mit demselben System. Wenn ein
            Ablauf aus Ihrem Haus passt, sehen wir ihn uns im Erstgespräch an: was das System
            übernimmt, welche Systeme angebunden werden und wo die Entscheidung bei Ihnen bleibt.
          </StageCtaBlock>
        </div>
      </section>
    </main>
  );
}
