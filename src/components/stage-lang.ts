/** Sprache der Bühne (DE/EN) — gemeinsamer Typ für Kopfzeile, Fußzeile und Seiten. */
export type StageLang = "de" | "en";

// Feste Gegenstück-Paare (kanonische Pfade ohne Query und Hash), DE → EN.
const STATIC_PAIRS: Record<string, string> = {
  "/": "/en",
  "/ueber-uns": "/en/about",
  "/kontakt": "/en/contact",
  "/leistungen": "/en/services",
  "/referenzen": "/en/references",
  "/blog": "/en/blog",
  "/impressum": "/en/legal",
  "/datenschutz": "/en/privacy",
};

// Routen mit Slug: das Präfix wechselt, der Slug bleibt.
const DYNAMIC_PAIRS: [de: string, en: string][] = [
  ["/leistungen", "/en/services"],
  ["/referenzen", "/en/references"],
  ["/blog", "/en/blog"],
];

/**
 * Pfad derselben Seite in der anderen Sprache (DE ↔ EN). Query und Hash
 * werden ignoriert, ein abschließender Schrägstrich entfernt. Unbekannte
 * Pfade fallen auf die Startseite der anderen Sprache zurück: /en/… → /,
 * sonst → /en.
 */
export function counterpartPath(pathname: string): string {
  const clean = pathname.split(/[?#]/, 1)[0].replace(/\/+$/, "") || "/";

  const toEn = STATIC_PAIRS[clean];
  if (toEn) return toEn;

  const toDe = Object.keys(STATIC_PAIRS).find((de) => STATIC_PAIRS[de] === clean);
  if (toDe) return toDe;

  for (const [de, en] of DYNAMIC_PAIRS) {
    if (clean.startsWith(`${en}/`)) return `${de}/${clean.slice(en.length + 1)}`;
    if (clean.startsWith(`${de}/`)) return `${en}/${clean.slice(de.length + 1)}`;
  }

  return clean === "/en" || clean.startsWith("/en/") ? "/" : "/en";
}
