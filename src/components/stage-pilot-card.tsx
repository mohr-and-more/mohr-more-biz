import {
  PILOT_CTA,
  PILOT_LABEL,
  PILOT_TITLE,
  getPilotFacts,
  pilotContactHref,
  type PilotSource,
} from "@/components/pilot-offer";

/**
 * Pilot-Block für / (nach den drei Schritten) und /kontakt
 * (kompakt in der Formularspalte). Preise kommen aus `pilot-offer.ts` und
 * bleiben ohne bestätigte Kalkulation ausgeblendet.
 */
type StagePilotCardProps = { id?: string } &
  ({ compact: true; source?: never } | { compact?: false; source: PilotSource });

export function StagePilotCard(props: StagePilotCardProps) {
  const { id, compact = false } = props;
  const facts = getPilotFacts();

  return (
    <article
      id={id}
      aria-label={compact ? PILOT_LABEL : undefined}
      className={compact ? "stage-pilot stage-pilot--compact" : "stage-glass stage-card stage-pilot"}
    >
      {props.compact ? (
        <span className="stage-mono-label" aria-hidden="true">
          {PILOT_LABEL}
        </span>
      ) : (
        <div className="stage-pilot__top">
          <h3>{PILOT_TITLE}</h3>
          <span className="stage-mono-label">{PILOT_LABEL}</span>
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
          <a href={pilotContactHref(props.source)} className="mm-btn mm-btn-primary">
            {PILOT_CTA}
          </a>
        </div>
      )}
    </article>
  );
}
