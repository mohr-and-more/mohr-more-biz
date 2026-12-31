import { Fragment, type ReactNode } from "react";
import type { StageLang } from "@/components/stage-lang";

/** Gemeinsame Bausteine für die Startseite und ihre Unterseiten (DE und EN). */

export type StageCrumb = { label: string; href?: string };

/** Brotkrumen; die Labels kommen von der aufrufenden Seite, nur der aria-Label ist zweisprachig. */
export function StageCrumbs({ items, lang = "de" }: { items: StageCrumb[]; lang?: StageLang }) {
  return (
    <nav className="stage-crumbs" aria-label={lang === "en" ? "Breadcrumb navigation" : "Brotkrümelnavigation"}>
      {items.map((item, index) => (
        <Fragment key={item.label}>
          {index > 0 ? (
            <span className="stage-crumbs__sep" aria-hidden="true">
              /
            </span>
          ) : null}
          {item.href ? <a href={item.href}>{item.label}</a> : <span aria-current="page">{item.label}</span>}
        </Fragment>
      ))}
    </nav>
  );
}

export function StageSectionHeader({
  kicker,
  title,
  intro,
}: {
  kicker: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="stage-section-head">
      <span className="stage-kicker">{kicker}</span>
      <h2 className="stage-section-title">{title}</h2>
      {intro ? <p className="stage-lead">{intro}</p> : null}
    </header>
  );
}

export function StageStats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="stage-hero__stats">
      {items.map((item) => (
        <div className="stage-hero__stat" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </dl>
  );
}

export function StageAsciiRule() {
  return (
    <div className="stage-ascii-rule" aria-hidden="true">
      {"─".repeat(24)}┼{"─".repeat(24)}┼{"─".repeat(24)}┼{"─".repeat(24)}
    </div>
  );
}

export function StageTermBar({
  title,
  right,
  tone = "accent",
}: {
  title: string;
  right?: string;
  tone?: "accent" | "mint";
}) {
  return (
    <div className="stage-term__bar">
      <span className="stage-term__dots" aria-hidden="true">
        <span />
        <span />
        <span className="stage-term__dot-live" />
      </span>
      <span>{title}</span>
      {right ? <span className={`stage-term__bar-end stage-term__bar-end--${tone}`}>{right}</span> : null}
    </div>
  );
}

export function StageTermRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="stage-term__row">
      <span className="stage-term__caret" aria-hidden="true">
        &gt;
      </span>
      <span className="stage-term__key">{label}</span>
      <span className="stage-term__value">{children}</span>
    </div>
  );
}

export function StageBranchCard({
  no,
  title,
  tag,
  future,
  blocks,
  gain,
}: {
  no: string;
  title: string;
  tag?: string;
  future?: boolean;
  blocks: { label: string; text: string }[];
  gain: string;
}) {
  return (
    <article className="stage-glass stage-branch">
      <div className="stage-branch__head">
        <div style={{ display: "flex", alignItems: "baseline", gap: "var(--mm-space-3)", flexWrap: "wrap" }}>
          <span className="stage-branch__no">{no}</span>
          <h3>{title}</h3>
        </div>
        {tag ? (
          <span className={`stage-branch__tag${future ? " stage-branch__tag--future" : ""}`}>{tag}</span>
        ) : null}
      </div>

      {blocks.map((block) => (
        <div className="stage-branch__block" key={block.label}>
          <span className="stage-mono-label">{block.label}</span>
          <p>{block.text}</p>
        </div>
      ))}
      <p className="stage-branch__gain">→ {gain}</p>
    </article>
  );
}

export function StageCtaBlock({
  kicker,
  title,
  titleId,
  actions,
  children,
}: {
  kicker: string;
  title: string;
  titleId?: string;
  actions: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="stage-glass stage-cta-block">
      <span className="stage-kicker">{kicker}</span>
      <h2 id={titleId} className="stage-section-title" style={{ margin: 0 }}>
        {title}
      </h2>
      <p>{children}</p>
      <div className="stage-cta-block__actions">{actions}</div>
    </div>
  );
}
