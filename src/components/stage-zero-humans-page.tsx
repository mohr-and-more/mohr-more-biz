import { GROUP_FIRMS, STAGE_DATA, ZERONOMY_URL } from "@/components/stage-data";
import {
  StageCrumbs,
  StageCtaBlock,
  StageSectionHeader,
  StageStats,
  StageTermBar,
  StageTermRow,
} from "@/components/stage-ui";

/**
 * Seite /zero-humans — der Zero-Human-Company-Rahmen im Designsystem der
 * Startseite. MOHR & MORE ist nicht die Zero Human Company, sondern arbeitet
 * mit dem Rahmen von Zeronomy.tech. Die Seite erklärt das Prinzip (Zero
 * Economy) und führt zu Zeronomy.tech. Die Unternehmer stehen mit Namen auf
 * /ueber-uns. Zahlen aus dem Agentenverzeichnis und der Firmenliste der
 * Startseite; keine unbelegten Kennzahlen.
 */

const OWNERS_COUNT = 2;

const countDept = (name: string) =>
  STAGE_DATA.departments.find((dept) => dept.name === name)?.count ?? 0;

const RESEARCH_COUNT = countDept("Forschung & Wissenschaft");
const SECURITY_COUNT = countDept("IT-Sicherheit");
const C_LEVEL_COUNT = STAGE_DATA.levelCounts[1] ?? 0;

const METRICS = [
  { value: String(STAGE_DATA.agentCount), label: "KI-Agenten" },
  { value: String(STAGE_DATA.departments.length), label: "Abteilungen" },
  { value: String(STAGE_DATA.levels.length), label: "Ebenen" },
  { value: String(GROUP_FIRMS.length), label: "Eigene Firmen" },
  { value: String(C_LEVEL_COUNT), label: "C-Level" },
  { value: String(OWNERS_COUNT), label: "Unternehmer" },
];

const POWER_CELLS = [
  { icon: "🧠", title: "Selbstdenkend", text: "Strategische Analyse, Entscheidungsrahmen und Szenarien — aufbereitet für die Unternehmer." },
  { icon: "🏗", title: "Selbstbauend", text: "Full-Stack, Cloud und Container — von KI-Agenten programmiert, kritische Releases prüft ein Mensch." },
  { icon: "🔬", title: "Selbstforschend", text: `Bioinformatik, Drug Discovery, Genomik und klinische Daten — ${RESEARCH_COUNT} Agenten in der Forschung.` },
  { icon: "🛡", title: "Selbstschützend", text: `${SECURITY_COUNT} Agenten in der IT-Sicherheit — Penetration Testing, Threat Intelligence, Forensik und SOC.` },
  { icon: "📈", title: "Selbstwachsend", text: "Branding, Content, Online-Marketing und Vertrieb — veröffentlicht wird nach Freigabe." },
  { icon: "✅", title: "Selbstverifizierend", text: "Unit-, Integration-, E2E- und Load-Testing, Code Review — Abteilungen prüfen und korrigieren einander." },
  { icon: "💰", title: "Selbstfinanzierend", text: "Finanzanalyse, Forecasting und Budgetplanung — Entscheidungen bleiben bei den Unternehmern." },
  { icon: "🤝", title: "Selbstverkaufend", text: "Inbound Sales, CRM und Deal Closing — vorbereitet vom System; Kundenkontakt bleibt bei Menschen." },
];

type CompareItem = [icon: string, title: string, text: string];

type CompareColumn = { title: string; type: string; items: CompareItem[] };

const OLD_WORLD: CompareColumn = {
  title: "Klassischer Betrieb.",
  type: "Skaliert über Stellen und Abstimmung",
  items: [
    ["👥", "Stellen aufbauen.", "Rekrutierung, Einarbeitung und Vertretung dauern — Kapazität wächst erst mit dem Team."],
    ["🐌", "Viele Übergaben.", "Abstimmung, Meetings und Schnittstellen kosten Zeit, bevor Arbeit sichtbar wird."],
    ["📉", "Wissen hängt an Personen.", "Verlässt jemand das Team, muss Wissen erst wieder aufgebaut werden."],
    ["🕗", "Der Arbeitstag begrenzt.", "Außerhalb der Arbeitszeiten steht der Betrieb still."],
    ["🎲", "Qualität schwankt.", "Ergebnisse hängen von Auslastung, Tagesform und Abstimmung ab."],
    ["📏", "Wachstum kostet Einstellungen.", "Mehr Kapazität heißt mehr Personal und mehr Koordination."],
  ],
};

const NEW_WORLD: CompareColumn = {
  title: "Zero Human Company.",
  type: "Skaliert über ein Agentensystem — mit menschlicher Freigabe",
  items: [
    ["⚡", "System statt Stellen.", `${STAGE_DATA.agentCount} KI-Agenten in ${STAGE_DATA.departments.length} Abteilungen — Spezialisten stehen im Verzeichnis bereit.`],
    ["🚀", "Klare Abläufe.", "Jede Abteilung hat Aufgaben, Zuständigkeiten und eine Eskalation."],
    ["🧠", "Wissen bleibt im System.", "Rollen und Aufgaben stehen im Verzeichnis; Abteilungen beliefern, prüfen und korrigieren einander."],
    ["🌍", "Betrieb ohne Feierabend.", "Das System nimmt Anfragen an, vergibt Termine und bestätigt — niemand muss danebensitzen und mittippen."],
    ["🎯", "Human in the loop.", "Kritische Schritte laufen erst nach menschlicher Bestätigung. Die Grenzen legen die Unternehmer fest."],
    ["📈", "Wächst mit der Aufgabe.", "Für einen Prozess startet ein kleines Agententeam und wächst mit der Messung."],
  ],
};

const BULLETS = [
  { icon: "🛡", title: "Redundanz eingebaut", text: `${STAGE_DATA.agentCount} Agenten in ${STAGE_DATA.departments.length} Abteilungen. Fällt ein Agent aus, übernimmt ein anderer aus dem Verzeichnis.` },
  { icon: "🧬", title: "Wissen im System", text: "Rollen, Aufgaben und Abteilungen stehen im Agentenverzeichnis — nachvollziehbar dokumentiert." },
  { icon: "♾", title: "Wächst mit der Aufgabe", text: "Für einen Prozess startet ein kleines Agententeam. Es wächst mit der Messung, nicht mit dem Katalog." },
  { icon: "🕐", title: "Immer erreichbar", text: "Das System nimmt Anfragen an, vergibt Termine und bestätigt — auch ohne dass jemand danebensitzt." },
  { icon: "🎯", title: "Human in the loop", text: "Kritische Schritte laufen erst nach menschlicher Bestätigung. Die Grenzen legen die Unternehmer fest." },
  { icon: "🏢", title: "Eigene Firmen als Beleg", text: `${GROUP_FIRMS.length} eigene Firmen der Gruppe — darunter TerminTelefon.de, VOcura.me™ und Trabusco.` },
  { icon: "🔄", title: "Selbstverbessernd", text: "Abteilungen beliefern, prüfen und korrigieren einander — wie in einem gewachsenen Unternehmen." },
  { icon: "🔐", title: "Selbstsichernd", text: `${SECURITY_COUNT} Agenten in der Abteilung IT-Sicherheit — mit Penetration Testing, Threat Intelligence, Forensik und SOC.` },
];

function CompareList({ items }: { items: CompareItem[] }) {
  return (
    <ul className="stage-compare__list">
      {items.map(([icon, title, text]) => (
        <li key={title}>
          <span className="stage-compare__icon" aria-hidden="true">
            {icon}
          </span>
          <span>
            <strong>{title}</strong> {text}
          </span>
        </li>
      ))}
    </ul>
  );
}

const STATUS_ROWS: Array<[string, string]> = [
  ["agenten", `${STAGE_DATA.agentCount} [ im Verzeichnis ]`],
  ["abteilungen", String(STAGE_DATA.departments.length)],
  ["ebenen", `${STAGE_DATA.levels.length} — Geschäftsführung bis Ausführung`],
  ["firmen", `${GROUP_FIRMS.length} — eigene Firmen der Gruppe`],
  ["unternehmer", `${OWNERS_COUNT} — Geschäftsführung`],
  ["freigabe", "human in the loop [ mensch ]"],
];

export function StageZeroHumansPage() {
  return (
    <main id="main">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="stage-hero" aria-labelledby="zero-hero-title">
        <div className="mm-container">
          <StageCrumbs items={[{ label: "Startseite", href: "/" }, { label: "Zero Humans" }]} />
          <div className="stage-hero__grid">
            <div>
              <span className="stage-hero__label">Zero Human Company // Rahmen von Zeronomy.tech</span>
              <h1 id="zero-hero-title" className="stage-page-title">
                Zero Humans.
                <br />
                {STAGE_DATA.agentCount} AI Agents.
                <br />
                Bullet Proof.
              </h1>
              <p className="stage-hero__intro">
                Zero Human Company ist ein Rahmen für Unternehmen: Die operative Arbeit übernehmen
                KI-Agenten, die Entscheidungen bleiben bei Menschen. MOHR &amp; MORE arbeitet mit
                diesem Rahmen: {STAGE_DATA.agentCount} KI-Agenten in{" "}
                {STAGE_DATA.departments.length} Abteilungen führen den laufenden Betrieb der eigenen
                Firmen — kritische Schritte laufen erst nach Freigabe.
              </p>
              <div className="stage-hero__actions">
                <a href="/zero-humans/team" className="mm-btn mm-btn-primary">
                  Das KI-Team ansehen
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

              <StageStats items={METRICS} />
            </div>

            <aside className="stage-term" aria-label="Systemstatus des Agentensystems">
              <StageTermBar title="system · zero humans" right={String(STAGE_DATA.agentCount)} />
              <div className="stage-term__body">
                <span className="stage-term__prompt">root@mohr-more:~$ system --status</span>
                {STATUS_ROWS.map(([key, value]) => (
                  <StageTermRow key={key} label={key}>
                    {value}
                  </StageTermRow>
                ))}
              </div>
              <div className="stage-term__foot">
                kontrolle: <span className="stage-term__ok">human in the loop</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Die Zero Human Company ───────────────────────────────────────── */}
      <section className="stage-section" id="kraft">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Die Zero Human Company"
            title="Das System ist das Unternehmen."
            intro={`Zero Human Company heißt: Die Arbeit machen KI-Agenten, die Verantwortung bleibt bei Menschen. Bei MOHR & MORE denken, bauen, testen, deployen, verkaufen und unterstützen ${STAGE_DATA.agentCount} KI-Agenten — in den eigenen Firmen der Gruppe. Die Unternehmer behalten die Kontrolle: kritische Schritte laufen erst nach Freigabe.`}
          />
          <div className="stage-grid stage-grid--3">
            {POWER_CELLS.map((cell) => (
              <article className="stage-glass stage-card" key={cell.title}>
                <div className="stage-card__top">
                  <h3>{cell.title}</h3>
                  <span className="stage-feature__icon" aria-hidden="true">
                    {cell.icon}
                  </span>
                </div>
                <p className="stage-card__text">{cell.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Zero Economy: woher der Rahmen kommt ─────────────────────────── */}
      <section className="stage-section stage-section--tight" id="zero-economy">
        <div className="mm-container">
          <div className="stage-glass stage-origin">
            <div className="stage-origin__copy">
              <span className="stage-kicker">Zero Economy</span>
              <h2 className="stage-origin__title">
                Zero heißt: keine Stellen, keine Gehaltskosten.
              </h2>
              <p>
                Zero Economy beschreibt Unternehmen, in denen die operative Arbeit nicht von
                Mitarbeitern, sondern von KI-Agenten geleistet wird. Es gibt keine Stellen und keine
                Gehälter für das Tagesgeschäft. Die Menschen, die das Unternehmen führen, setzen die
                Ziele, geben frei und tragen die Verantwortung.
              </p>
              <p>
                Die Zero Human Company ist der Rahmen dafür. Die Firma dahinter ist{" "}
                <strong>Zeronomy.tech</strong> — MOHR &amp; MORE arbeitet mit diesem Rahmen.
              </p>
              <div className="stage-actions">
                <a href="/ueber-uns" className="mm-btn mm-btn-primary">
                  Mehr über MOHR &amp; MORE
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

            <aside className="stage-term" aria-label="Prinzip Zero Economy">
              <StageTermBar title="prinzip" right="human in the loop" tone="mint" />
              <div className="stage-term__body">
                <span className="stage-term__prompt">root@mohr-more:~$ system --prinzip</span>
                <StageTermRow label="stellen">0 im tagesgeschäft</StageTermRow>
                <StageTermRow label="gehälter">0 für operative arbeit</StageTermRow>
                <StageTermRow label="arbeit">KI-Agenten</StageTermRow>
                <StageTermRow label="entscheidung">Menschen</StageTermRow>
              </div>
              <div className="stage-term__foot">
                rahmen: <span className="stage-term__ok">zero human company</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Vergleich ────────────────────────────────────────────────────── */}
      <section className="stage-section" id="vergleich">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Der Vergleich"
            title="Klassischer Betrieb. vs. Zero Human Company."
            intro="Traditionelle Firmen skalieren über Personal. Mit dem Zero-Human-Company-Rahmen skaliert MOHR & MORE über ein System — mit den Unternehmern als letzter Instanz."
          />
          <div className="stage-grid stage-grid--2">
            <article className="stage-glass stage-card stage-compare">
              <h3>{OLD_WORLD.title}</h3>
              <span className="stage-compare__type">{OLD_WORLD.type}</span>
              <CompareList items={OLD_WORLD.items} />
            </article>

            <article className="stage-term stage-term--flat stage-compare stage-compare--new">
              <StageTermBar title="zero human company" right="human in the loop" tone="mint" />
              <div className="stage-term__body stage-body-font" style={{ padding: "clamp(20px, 4vw, 32px)" }}>
                <h3 className="stage-compare__title">{NEW_WORLD.title}</h3>
                <span className="stage-compare__type">{NEW_WORLD.type}</span>
                <CompareList items={NEW_WORLD.items} />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Warum Bullet Proof ───────────────────────────────────────────── */}
      <section className="stage-section" id="bulletproof">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Warum Bullet Proof"
            title="Bullet Proof. Mit der Entscheidung bei den Unternehmern."
            intro="Acht Eigenschaften, die den Betrieb tragen — vom Wissen im System bis zur eingebauten Sicherheit."
          />
          <div className="stage-grid stage-grid--3">
            {BULLETS.map((item) => (
              <article className="stage-glass stage-card" key={item.title}>
                <div className="stage-card__top">
                  <h3>{item.title}</h3>
                  <span className="stage-feature__icon" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <p className="stage-card__text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Abteilungen ──────────────────────────────────────────────────── */}
      <section className="stage-section" id="abteilungen">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Abteilungen"
            title="Jede Fähigkeit. Klar zugeordnet."
            intro={`${STAGE_DATA.departments.length} Abteilungen mit ${STAGE_DATA.agentCount} Agenten. Die Zahlen stammen direkt aus dem Agentenverzeichnis — dieselbe Quelle wie die Team-Seite.`}
          />
          <div className="stage-depts">
            {STAGE_DATA.departments.map((dept) => (
              <div className="stage-dept" key={dept.name}>
                <span>{dept.name}</span>
                <strong>{dept.count}</strong>
              </div>
            ))}
          </div>
          <div className="stage-actions" style={{ marginTop: "var(--mm-space-8)" }}>
            <a href="/zero-humans/team" className="mm-btn mm-btn-primary">
              Alle {STAGE_DATA.agentCount} Agenten ansehen
            </a>
            <a href="/ki-entwicklung" className="mm-btn mm-btn-secondary">
              KI Entwicklung
            </a>
          </div>
        </div>
      </section>

      {/* ── Abschluss ────────────────────────────────────────────────────── */}
      <section className="stage-section stage-section--tight">
        <div className="mm-container">
          <StageCtaBlock
            kicker="Nächster Schritt"
            title="Das System arbeitet. Die Entscheidung bleibt bei Ihnen."
            actions={
              <>
                <a href="/kontakt" className="mm-btn mm-btn-primary">
                  Erstgespräch vereinbaren
                </a>
                <a href="/ueber-uns" className="mm-btn mm-btn-secondary">
                  Mehr über uns
                </a>
              </>
            }
          >
            MOHR &amp; MORE arbeitet mit dem Rahmen der Zero Human Company: Die Unternehmer führen
            die Gruppe, {STAGE_DATA.agentCount} KI-Agenten betreiben den laufenden Betrieb der
            eigenen Firmen. Kritische Entscheidungen bleiben beim Menschen. Sehen Sie sich das Team
            an — oder sprechen Sie mit uns.
          </StageCtaBlock>
        </div>
      </section>
    </main>
  );
}
