import { STAGE_DATA } from "@/components/stage-data";
import {
  StageCrumbs,
  StageCtaBlock,
  StageSectionHeader,
  StageStats,
  StageTermBar,
  StageTermRow,
} from "@/components/stage-ui";

/**
 * Seite /ki-entwicklung — Engineering-Sparte im Designsystem der Startseite.
 * Inhalte aus der bestehenden Seite übernommen.
 */

const METRICS = [
  { value: String(STAGE_DATA.agentCount), label: "Agenten im Netzwerk" },
  { value: String(STAGE_DATA.levels.length), label: "Hierarchie-Ebenen" },
  { value: "24/7", label: "Produktion & Deploy" },
];

const STACK = [
  { title: "AI Agents", meta: "GLM-5.2 · MiniMax M3 · Claude", state: "Operational" },
  { title: "Full-Stack", meta: "Next.js · React · TypeScript · Rust", state: "Modern" },
  { title: "Cloud", meta: "Cloudflare Pages · AWS · Docker", state: "Scalable" },
];

const MANIFEST = [
  {
    tag: "AI-First",
    title: "Agenten statt Tickets",
    text: `${STAGE_DATA.agentCount} spezialisierte Agenten orchestrieren Entwicklung, Review und Operations — kein klassischer Ticket-Stau.`,
  },
  {
    tag: "Zero-Human",
    title: "Zero-Human Company",
    text: "MOHR & MORE arbeitet mit dem Zero-Human-Company-Rahmen von Zeronomy.tech: ein menschlicher Architekt, ein KI-Umsetzer, ein gemeinsames System.",
  },
  {
    tag: "Cloud-Native",
    title: "Built for Scale",
    text: "Cloudflare Pages, AWS, Docker — skalierbare Architektur von Tag eins, nicht nachgerüstet.",
  },
  {
    tag: "Production",
    title: "Live & Operational",
    text: "Vier Sparten sind bereits in Produktion — nicht im Pitch-Deck.",
  },
];

const DIVISIONS = [
  {
    name: "LazyCode⋮Cologne",
    role: "Software-Sparte",
    tag: "Development",
    href: "/lazy-code",
    cta: "Sparte besuchen",
    desc: "Full-Stack Entwicklung, Cloud-Architektur und Automation aus Köln. MVPs bis Enterprise-Systeme.",
  },
  {
    name: "Flowfon / TerminTelefon.de",
    role: "KI-Telefonie",
    tag: "Voice",
    href: "/#einsatzgebiete",
    cta: "Im System",
    desc: "24/7 KI-Telefonassistenten für Terminbuchung, Kundenservice und Sales — produktiv in Produktion.",
  },
  {
    name: "FLIXFOTO™",
    role: "KI-Produktfotografie",
    tag: "Vision",
    href: "/#system",
    cta: "Im System",
    desc: "Produktfotos im industriellen Maßstab — KI-gestützt, markenkonform, in Sekunden statt Tagen.",
  },
  {
    name: "NODᵉSIM Network",
    role: "eSIM · IoT · Web3",
    tag: "Infra",
    href: "/#einsatzgebiete",
    cta: "Im System",
    desc: "eSIM-NFT, IoT-Konnektivität und Blockchain-Protokoll — eigene Infrastruktur statt Lizenz-Abhängigkeit.",
  },
];

const PRINCIPLES = [
  { num: "01", title: "AI-First Architecture.", text: "Agenten-Netzwerke statt monolithischer Tools. Modular, auditierbar, beobachtbar." },
  { num: "02", title: "Clean Code.", text: "Lesbar, testbar, wartbar — jeder Commit folgt Best Practices." },
  { num: "03", title: "Ship Fast.", text: "CI/CD, automatisiertes Testing, schneller Feedback-Loop — Features in Tagen, nicht Monaten." },
  { num: "04", title: "Scale Smart.", text: "Serverless, Edge Computing, Caching — Performance auf allen Ebenen." },
  { num: "05", title: "Secure by Default.", text: "Security Reviews, Dependency Scanning, Best Practices — kein Kompromiss." },
  { num: "06", title: "Customer Focus.", text: "Wir bauen, was Nutzer brauchen — nicht was wir toll finden." },
];

const VISION = [
  { tag: "MVP", title: "Schnell zum Produkt", text: "Ideen validieren, iterieren, deployen — in Tagen statt Monaten." },
  { tag: "Scale", title: "Enterprise-Ready", text: "Architektur, Security, Compliance — bereit für Wachstum." },
  { tag: "Support", title: "Partner, nicht Vendor", text: "Monitoring, Bug-Fixes, Optimierung — wir bleiben an Bord." },
  { tag: "AI", title: "Next-Gen Automation", text: "AI-Integration, Agenten-Orchestrierung, autonome Workflows." },
];

const ASCII = `██╗  ██╗██╗
██║ ██╔╝██║
█████╔╝ ██║
██╔═██╗ ██║
██║  ██╗██║
╚═╝  ╚═╝╚═╝

   ◢▣Ŀ◣ ENGINEERING
 ⊙◬⊙  COLOGNE
   ◥▤⫱◤

 DEVELOPMENT`;

export function StageKiPage() {
  return (
    <main id="main">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="stage-hero" aria-labelledby="ki-hero-title">
        <div className="mm-container">
          <StageCrumbs items={[{ label: "Startseite", href: "/" }, { label: "KI Entwicklung" }]} />
          <div className="stage-hero__grid">
            <div>
              <span className="stage-hero__label">KI Entwicklung // Engineering Division</span>
              <h1 id="ki-hero-title" className="stage-page-title">
                Wir bauen <span className="stage-page-title__accent">Unternehmen</span>, die wie
                Software skalieren.
              </h1>
              <p className="stage-hero__intro">
                KI Entwicklung ist die Engineering-Sparte von MOHR &amp; MORE Business. AI Agents,
                Full-Stack Entwicklung, Cloud-Architektur und Automation — vom Konzept bis zur
                Produktion.
              </p>
              <div className="stage-hero__actions">
                <a href="#divisionen" className="mm-btn mm-btn-primary">
                  Sparten ansehen
                </a>
                <a href="/kontakt" className="mm-btn mm-btn-secondary">
                  Erstgespräch vereinbaren
                </a>
              </div>

              <StageStats items={METRICS} />
            </div>

            <aside className="stage-term" aria-label="Stack der KI Entwicklung">
              <StageTermBar title="ki entwicklung · stack" right="24/7" />
              <div className="stage-term__body">
                <pre className="stage-term__ascii" aria-hidden="true">
                  {ASCII}
                </pre>
                {STACK.map((item) => (
                  <StageTermRow key={item.title} label={item.title}>
                    {item.meta}
                    <span className="stage-term__ok" style={{ display: "block" }}>
                      [ {item.state.toLowerCase()} ]
                    </span>
                  </StageTermRow>
                ))}
              </div>
              <div className="stage-term__foot">vom konzept bis zur produktion · aus köln</div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Manifest ─────────────────────────────────────────────────────── */}
      <section className="stage-section" id="manifest">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Manifest"
            title="Software, die Probleme vorwegnimmt."
            intro="KI Entwicklung vereint AI-Agenten-Netzwerke, Full-Stack Engineering und Cloud-Infrastruktur. Vier spezialisierte Sparten — eine gemeinsame Plattform für KI-gestützte Geschäftsmodelle."
          />
          <div className="stage-grid stage-grid--2">
            {MANIFEST.map((item) => (
              <article className="stage-glass stage-card" key={item.title}>
                <span className="stage-mono-label">{item.tag}</span>
                <h3>{item.title}</h3>
                <p className="stage-card__text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sparten ──────────────────────────────────────────────────────── */}
      <section className="stage-section" id="divisionen">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Sparten"
            title="Vier Sparten. Eine Plattform."
            intro="Jede Sparte ist eigenständig operativ, aber technologisch und organisatorisch verzahnt — über die gleiche AI-Agenten-Infrastruktur und das gleiche Code-Repository."
          />
          <div className="stage-grid stage-grid--2">
            {DIVISIONS.map((division) => (
              <article className="stage-glass stage-card" key={division.name}>
                <div className="stage-card__top">
                  <h3>{division.name}</h3>
                  <span className="stage-mono-label">{division.tag}</span>
                </div>
                <span className="stage-mono-label">{division.role}</span>
                <p className="stage-card__text">{division.desc}</p>
                <a href={division.href} className="stage-inline-link stage-card__link">
                  {division.cta} →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Prinzipien ───────────────────────────────────────────────────── */}
      <section className="stage-section" id="prinzipien">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Prinzipien"
            title="Built fast. Built right."
            intro="Wir optimieren nicht nur für Features — wir bauen für Wartbarkeit, Skalierbarkeit und langfristigen Wert."
          />
          <div className="stage-grid stage-grid--3">
            {PRINCIPLES.map((item) => (
              <article className="stage-glass stage-card" key={item.num}>
                <div className="stage-card__top">
                  <h3>{item.title}</h3>
                  <span className="stage-mono-label">{item.num}</span>
                </div>
                <p className="stage-card__text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vision ───────────────────────────────────────────────────────── */}
      <section className="stage-section" id="vision">
        <div className="mm-container">
          <StageSectionHeader
            kicker="Vision"
            title="Engineering, das mitwächst."
            intro="KI Entwicklung baut die technologische Substanz von MOHR & MORE — heute operativ, morgen skaliert. Vom MVP-Prototyp bis zum Produktions-Workload: wir bleiben Partner, nicht Lieferant."
          />
          <div className="stage-grid stage-grid--2">
            {VISION.map((item) => (
              <article className="stage-glass stage-card" key={item.title}>
                <span className="stage-mono-label">{item.tag}</span>
                <h3>{item.title}</h3>
                <p className="stage-card__text">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Abschluss ────────────────────────────────────────────────────── */}
      <section className="stage-section stage-section--tight" id="kontakt">
        <div className="mm-container">
          <StageCtaBlock
            kicker="Projekt anfragen"
            title="Was wir bauen, arbeitet für Sie."
            actions={
              <>
                <a href="/kontakt" className="mm-btn mm-btn-primary">
                  Erstgespräch vereinbaren
                </a>
                <a href="/" className="mm-btn mm-btn-secondary">
                  Zur Startseite
                </a>
              </>
            }
          >
            KI Entwicklung — Engineering-Sparte von MOHR &amp; MORE Business. MVPs, Web-Apps,
            API-Systeme, Cloud-Architektur, AI-Agenten. Scrum-friendly, transparent,
            zielgerichtet.
          </StageCtaBlock>
        </div>
      </section>
    </main>
  );
}
