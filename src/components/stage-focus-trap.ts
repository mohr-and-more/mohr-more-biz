/** Fokussierbare Elemente im Detailfenster. */
export const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Nächstes Ziel für Tab/Shift+Tab in einer Fokusfalle.
 * Gibt nur dann ein Element zurück, wenn der Fokus umlaufen muss
 * (letztes Element vorwärts, erstes rückwärts, Fokus außerhalb).
 * null bedeutet: Standardverhalten des Browsers.
 */
export function nextTrapTarget<T>(
  items: readonly T[],
  active: T | null,
  backwards: boolean,
): T | null {
  if (items.length === 0) return null;
  const index = active === null ? -1 : items.indexOf(active);
  if (index === -1) return backwards ? items[items.length - 1] : items[0];
  if (!backwards && index === items.length - 1) return items[0];
  if (backwards && index === 0) return items[items.length - 1];
  return null;
}
