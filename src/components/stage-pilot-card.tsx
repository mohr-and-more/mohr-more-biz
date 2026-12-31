import type { Lang } from "@/lib/i18n";

import {
  getPilotFacts,
  pilotContactHref,
  pilotCopy,
  type PilotSource,
} from "@/components/pilot-offer";

/**
 * Pilot-Block für / (nach den drei Schritten) und /kontakt
 * (kompakt in der Formularspalte). Preise kommen aus `pilot-offer.ts` und
 * bleiben ohne bestätigte Kalkulation ausgeblendet.
 *
 * Mit `lang` wechseln alle sichtbaren Texte; `id`, Klassen und Anker bleiben
 * gleich (CSS-Haken, Anker in pilotContactHref).
 */
type StagePilotCardProps = { id?: string; lang?: Lang } & (
  { compact: true; source?: never } | { compact?: false; source: PilotSource }
);

export function StagePilotCard(props: StagePilotCardProps) {
  const { id, lang = "de", compact = false } = props;
  const copy = pilotCopy(lang);
  const facts = getPilotFacts(undefined, lang);

  return (
    <article
      id={id}
      aria-label={compact ? copy.label : undefined}
      className={compact ? "stage-pilot stage-pilot--compact" : "stage-glass stage-card stage-pilot"}
    >
      {props.compact ? (
        <span className="stage-mono-label" aria-hidden="true">
          {copy.label}
        </span>
      ) : (
        <div className="stage-pilot__top">
          <h3>{copy.title}</h3>
          <span className="stage-mono-label">{copy.label}</span>
        </div>
      )}

      <dl className="stage-pilot__facts">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.text}</dd>
          </div>
        ))}
      </dl>

      {props.compact ? null : (
        <div className="stage-pilot__actions">
          <a href={pilotContactHref(props.source, lang)} className="mm-btn mm-btn-primary">
            {copy.cta}
          </a>
        </div>
      )}
    </article>
  );
}
