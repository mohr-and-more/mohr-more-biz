/**
 * Prüft die Fokusfalle des Agenten-Detailfensters ohne DOM.
 *
 *   node scripts/test-stage-a11y.mjs
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { FOCUSABLE_SELECTOR, nextTrapTarget } from "../src/components/stage-focus-trap.ts";

const box = ["a", "b", "c"];
assert.equal(nextTrapTarget([], null, false), null);
assert.equal(nextTrapTarget([], "a", true), null);
assert.equal(nextTrapTarget(["close"], "close", false), "close");
assert.equal(nextTrapTarget(["close"], "close", true), "close");
assert.equal(nextTrapTarget(box, "c", false), "a");
assert.equal(nextTrapTarget(box, "a", true), "c");
assert.equal(nextTrapTarget(box, "b", false), null);
assert.equal(nextTrapTarget(box, "b", true), null);
assert.equal(nextTrapTarget(box, "a", false), null);
assert.equal(nextTrapTarget(box, "c", true), null);
assert.equal(nextTrapTarget(box, null, false), "a");
assert.equal(nextTrapTarget(box, null, true), "c");
assert.equal(nextTrapTarget(box, "outside", false), "a");
assert.equal(nextTrapTarget(box, "outside", true), "c");
assert.ok(FOCUSABLE_SELECTOR.includes("button:not([disabled])"));
console.log("ok Fokusfalle: Umlauf und Rückkehr aus dem Hintergrund geprüft");

// Reduced Motion in stage.css
const css = await readFile(new URL("../src/app/(stage)/stage.css", import.meta.url), "utf8");
assert.match(css, /@media \(prefers-reduced-motion: reduce\)\s*\{/);
assert.match(css, /transition-duration:\s*0\.01ms !important/);

// Team-Bilder im Export: alle 272 lazy, feste Maße, asynchron dekodiert
const exportDir = path.resolve(process.argv[2] ?? "out");
const teamHtml = await readFile(path.join(exportDir, "zero-humans/team.html"), "utf8");
assert.equal((teamHtml.match(/loading="lazy"/g) ?? []).length, 272);
assert.equal((teamHtml.match(/decoding="async"/g) ?? []).length, 272);
assert.equal((teamHtml.match(/width="96" height="96"/g) ?? []).length, 272);

console.log("ok Barrierefreiheit: Reduced Motion gesetzt, 272 Team-Bilder lazy und bemessen");
