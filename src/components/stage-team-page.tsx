"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { teamAgents, type TeamAgent } from "@/data/team-agents";
import { STAGE_DATA, STATUS_ORDER } from "@/components/stage-data";
import { FOCUSABLE_SELECTOR, nextTrapTarget } from "@/components/stage-focus-trap";
import {
  StageAsciiRule,
  StageCrumbs,
  StageStats,
  StageTermBar,
  StageTermRow,
} from "@/components/stage-ui";

const STATUS_LABEL: Record<string, string> = {
  active: "Aktiv",
  running: "Läuft",
  idle: "Bereit",
  error: "Fehler",
};

const {
  agentCount: AGENT_COUNT,
  departments: DEPARTMENT_OPTIONS,
  levels: LEVEL_OPTIONS,
  statusCounts: STATUS_COUNTS,
} = STAGE_DATA;

const STATS = [
  { value: String(AGENT_COUNT), label: "Agenten" },
  { value: String(DEPARTMENT_OPTIONS.length), label: "Abteilungen" },
  { value: String(LEVEL_OPTIONS.length), label: "Hierarchie-Ebenen" },
];

function statusLabel(status: string) {
  return STATUS_LABEL[status] ?? status;
}

export function StageTeamPage() {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("all");
  const [level, setLevel] = useState("all");
  const [selected, setSelected] = useState<TeamAgent | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return teamAgents.filter((agent) => {
      if (dept !== "all" && agent.dept.de !== dept) return false;
      if (level !== "all" && agent.level !== Number(level)) return false;
      if (q) {
        const haystack = `${agent.name} ${agent.title} ${agent.dept.de}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [query, dept, level]);

  const hasFilter = query.trim() !== "" || dept !== "all" || level !== "all";

  const resetFilters = () => {
    setQuery("");
    setDept("all");
    setLevel("all");
  };

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [selected]);

  return (
    <main id="main">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="stage-hero" aria-labelledby="team-hero-title">
        <div className="mm-container">
          <StageCrumbs
            items={[
              { label: "Startseite", href: "/" },
              { label: "Zero Humans", href: "/zero-humans" },
              { label: "KI-Team" },
            ]}
          />
          <div className="stage-hero__grid">
            <div>
              <span className="stage-hero__label">Das KI-Team</span>
              <h1 id="team-hero-title" className="stage-page-title">
                {AGENT_COUNT} Köpfe.
                <br />
                Null Menschen.
              </h1>
              <p className="stage-hero__intro">
                Jeder KI-Agent von MOHR &amp; MORE ist ein einzigartiges 24×24-Pixel-Porträt im
                Cryptopunks-Stil — deterministisch generiert, Accessoire nach Rolle. Wählen Sie
                einen Kopf, um Rolle, Abteilung und Hierarchie zu sehen.
              </p>
              <div className="stage-hero__actions">
                <a href="/zero-humans" className="mm-btn mm-btn-secondary">
                  Zero Humans ansehen
                </a>
                <a href="/kontakt" className="mm-btn mm-btn-primary">
                  Erstgespräch vereinbaren
                </a>
              </div>
              <StageStats items={STATS} />
            </div>

            <aside className="stage-term" aria-label="Teamstatus">
              <StageTermBar title={`team · ${AGENT_COUNT}`} right="24 × 24" />
              <div className="stage-term__body">
                <span className="stage-term__prompt">root@mohr-more:~$ team --status</span>
                <StageTermRow label="agenten">
                  {AGENT_COUNT} <span className="stage-term__ok">[ aktiv ]</span>
                </StageTermRow>
                <StageTermRow label="abteilungen">{DEPARTMENT_OPTIONS.length}</StageTermRow>
                <StageTermRow label="ebenen">
                  {LEVEL_OPTIONS.length}{" "}
                  <span className="stage-term__dim">— Geschäftsführung bis Ausführung</span>
                </StageTermRow>
                <StageTermRow label="status">
                  aktiv {STATUS_COUNTS.active} · läuft {STATUS_COUNTS.running} · bereit{" "}
                  {STATUS_COUNTS.idle} · fehler {STATUS_COUNTS.error}
                </StageTermRow>
              </div>
              <div className="stage-term__foot">jeder Kopf ein Agent · jedes Porträt einzigartig</div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── Filter ───────────────────────────────────────────────────────── */}
      <section className="stage-team-controls" aria-label="Agenten filtern">
        <div className="mm-container">
          <div className="stage-team-controls__row">
            <label className="stage-team-field stage-team-field--search">
              <span className="stage-team-field__label">Suche</span>
              <input
                className="stage-team-input"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Agent oder Rolle suchen…"
              />
            </label>

            <label className="stage-team-field stage-team-field--select">
              <span className="stage-team-field__label">Abteilung</span>
              <select
                className="stage-team-input"
                value={dept}
                onChange={(event) => setDept(event.target.value)}
              >
                <option value="all">Alle Abteilungen ({AGENT_COUNT})</option>
                {DEPARTMENT_OPTIONS.map((option) => (
                  <option key={option.name} value={option.name}>
                    {option.name} ({option.count})
                  </option>
                ))}
              </select>
            </label>

            <label className="stage-team-field stage-team-field--select">
              <span className="stage-team-field__label">Ebene</span>
              <select
                className="stage-team-input"
                value={level}
                onChange={(event) => setLevel(event.target.value)}
              >
                <option value="all">Alle Ebenen</option>
                {LEVEL_OPTIONS.map((option) => (
                  <option key={option.level} value={String(option.level)}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="stage-team-controls__meta">
            <span>
              <strong>{filtered.length}</strong> von {AGENT_COUNT} Agenten
            </span>
            {hasFilter ? (
              <button type="button" className="stage-team-reset" onClick={resetFilters}>
                Filter zurücksetzen
              </button>
            ) : null}
            <span className="stage-team-legend" aria-label="Status im gesamten Team">
              {STATUS_ORDER.map((status) => (
                <span key={status}>
                  <span className="stage-status-dot" data-status={status} aria-hidden="true" />
                  {statusLabel(status)} {STATUS_COUNTS[status]}
                </span>
              ))}
            </span>
          </div>
        </div>
      </section>

      {/* ── Raster ───────────────────────────────────────────────────────── */}
      <section className="stage-team-section" aria-label="Agenten">
        <div className="mm-container">
          {filtered.length === 0 ? (
            <div className="stage-glass stage-card stage-team-empty">
              <h3>Keine Agenten gefunden.</h3>
              <p className="stage-card__text">
                Kein Agent passt zu Suche, Abteilung und Ebene. Setzen Sie die Filter zurück.
              </p>
              <button type="button" className="mm-btn mm-btn-secondary" onClick={resetFilters}>
                Filter zurücksetzen
              </button>
            </div>
          ) : (
            <div className="stage-team-grid">
              {filtered.map((agent) => (
                <button
                  key={agent.slug}
                  type="button"
                  className="stage-agent"
                  onClick={() => setSelected(agent)}
                  aria-label={`${agent.name} — ${agent.title}. Details öffnen`}
                >
                  <span className="stage-agent__frame">
                    <img
                      className="stage-agent__img"
                      src={`/team/${agent.slug}.png`}
                      alt=""
                      width={96}
                      height={96}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                    <span
                      className="stage-agent__status stage-status-dot"
                      data-status={agent.status}
                      title={statusLabel(agent.status)}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="stage-agent__name">{agent.name}</span>
                  <span className="stage-agent__dept" title={agent.dept.de}>
                    {agent.dept.de}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Hinweis ──────────────────────────────────────────────────────── */}
      <section className="stage-section stage-section--tight">
        <div className="mm-container">
          <StageAsciiRule />
          <p className="stage-team-note" style={{ marginTop: "var(--mm-space-4)" }}>
            Porträts werden deterministisch aus der Agenten-ID generiert · Cryptopunks-Stil ·
            keine echten personenbezogenen Daten
          </p>
        </div>
      </section>

      {selected ? <AgentModal agent={selected} onClose={() => setSelected(null)} /> : null}
    </main>
  );
}

function AgentModal({ agent, onClose }: { agent: TeamAgent; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const panel = panelRef.current;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
      const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const target = nextTrapTarget(items, active, event.shiftKey);
      if (target) {
        event.preventDefault();
        target.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus();
    };
  }, []);

  return (
    <div
      className="stage-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stage-agent-modal-title"
      onClick={onClose}
    >
      <div ref={panelRef} className="stage-modal__panel" onClick={(event) => event.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          className="stage-modal__close"
          aria-label="Schließen"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="stage-modal__head">
          <div className="stage-agent__frame stage-modal__frame">
            <img
              className="stage-agent__img stage-agent__img--large"
              src={`/team/${agent.slug}.png`}
              alt={`Pixelporträt von ${agent.name}`}
              width={120}
              height={120}
              draggable={false}
            />
          </div>
          <div className="stage-modal__ident">
            <span className="stage-mono-label">{agent.dept.de}</span>
            <h2 id="stage-agent-modal-title" className="stage-modal__name">
              {agent.name}
            </h2>
            <p className="stage-modal__role">{agent.title}</p>
          </div>
        </div>

        <div className="stage-modal__body">
          <dl className="stage-modal__facts">
            <div>
              <dt>Abteilung</dt>
              <dd>{agent.dept.de}</dd>
            </div>
            <div>
              <dt>Hierarchie</dt>
              <dd>{agent.levelLabel.de}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd className="stage-modal__status">
                <span className="stage-status-dot" data-status={agent.status} aria-hidden="true" />
                {statusLabel(agent.status)}
              </dd>
            </div>
          </dl>
          <div className="stage-modal__desc">
            <span className="stage-mono-label">Was macht der Agent?</span>
            <p>{agent.desc.de}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
