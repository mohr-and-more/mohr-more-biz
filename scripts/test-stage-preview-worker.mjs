/**
 * Prüft Passwortschutz und bestehende Weiterleitungen des Vorschau-Workers
 * ohne Netzwerk (ASSETS wird gestubbt).
 *
 *   node scripts/test-stage-preview-worker.mjs
 */
import assert from "node:assert/strict";

const worker = (await import(new URL("../stage-preview-worker.js", import.meta.url).href)).default;
const PASSWORD = "test-passwort-123";
const HTML = "<!doctype html><html><head><title>t</title></head><body>ok</body></html>";

function stubAssets() {
  const calls = [];
  const env = {
    STAGE_PREVIEW_PASSWORD: PASSWORD,
    ASSETS: {
      async fetch(request) {
        calls.push(request.url);
        return new Response(HTML, {
          status: 200,
          headers: { "content-type": "text/html; charset=utf-8" },
        });
      },
    },
  };
  return { env, calls };
}

function basic(user, password) {
  return "Basic " + Buffer.from(`${user}:${password}`).toString("base64");
}

async function call(env, path, headers = {}) {
  return worker.fetch(new Request(`https://preview.example${path}`, { headers }), env);
}

// 1 — Secret fehlt: geschlossen, kein Asset-Zugriff
{
  const { env, calls } = stubAssets();
  delete env.STAGE_PREVIEW_PASSWORD;
  const res = await call(env, "/stage");
  assert.equal(res.status, 503);
  assert.equal(res.headers.get("x-robots-tag"), "noindex, nofollow");
  assert.equal(calls.length, 0);
  console.log("ok 1 fehlendes Secret -> 503");
}

// 2 — kein Authorization-Header
{
  const { env, calls } = stubAssets();
  const res = await call(env, "/stage");
  assert.equal(res.status, 401);
  assert.match(res.headers.get("www-authenticate") ?? "", /^Basic realm="MOHR & MORE Vorschau"/);
  assert.equal(res.headers.get("cache-control"), "no-store");
  assert.equal(res.headers.get("x-robots-tag"), "noindex, nofollow");
  assert.equal(calls.length, 0);
  console.log("ok 2 ohne Zugangsdaten -> 401, kein Asset-Zugriff");
}

// 3 — falsches Passwort und kaputter Header
{
  const { env, calls } = stubAssets();
  const wrong = await call(env, "/stage", { authorization: basic("vorschau", "falsch") });
  assert.equal(wrong.status, 401);
  const broken = await call(env, "/stage", { authorization: "Basic !!!" });
  assert.equal(broken.status, 401);
  assert.equal(calls.length, 0);
  console.log("ok 3 falsches Passwort / kaputter Header -> 401");
}

// 4 — richtiges Passwort: HTML mit noindex, Benutzername beliebig
{
  const { env, calls } = stubAssets();
  const res = await call(env, "/", { authorization: basic("egal", PASSWORD) });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("x-robots-tag"), "noindex, nofollow");
  const html = await res.text();
  assert.ok(html.includes('<meta name="robots" content="noindex, nofollow"/>'));
  assert.equal(res.headers.get("cache-control"), "private, no-store");
  assert.equal(res.headers.get("vary"), "Authorization");
  assert.equal(calls.length, 1);
  console.log("ok 4 gültige Zugangsdaten -> 200 mit noindex");
}

// 5 — Alte Staging-Pfade leiten auf die kanonischen Seiten um (mit Zugang)
{
  const { env } = stubAssets();
  const auth = { authorization: basic("vorschau", PASSWORD) };
  const boot = await call(env, "/stage", auth);
  assert.equal(boot.status, 302);
  assert.equal(boot.headers.get("cache-control"), "private, no-store");
  assert.equal(boot.headers.get("vary"), "Authorization");
  assert.equal(new URL(boot.headers.get("location")).pathname, "/");
  const contact = await call(env, "/stage/kontakt", auth);
  assert.equal(contact.status, 302);
  assert.equal(new URL(contact.headers.get("location")).pathname, "/kontakt");
  const about = await call(env, "/de/ueber-uns", auth);
  assert.equal(about.status, 302);
  assert.equal(new URL(about.headers.get("location")).pathname, "/ueber-uns");
  const home = await call(env, "/", auth);
  assert.equal(home.status, 200);
  console.log("ok 5 Weiterleitungen /stage -> /, /stage/kontakt -> /kontakt, /de/ueber-uns -> /ueber-uns");
}

// 6 — robots.txt und Asset-Umbenennung bleiben erreichbar (mit Zugang)
{
  const { env, calls } = stubAssets();
  const auth = { authorization: basic("vorschau", PASSWORD) };
  const robots = await call(env, "/robots.txt", auth);
  assert.equal(robots.status, 200);
  assert.equal(robots.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(robots.headers.get("cache-control"), "private, no-store");
  await call(env, "/_next/static/chunks/__next.%21KGRL.txt", auth);
  assert.ok(calls.some((url) => url.endsWith("/_next/static/chunks/__next._KGRL.txt")));
  console.log("ok 6 robots.txt und Asset-Umbenennung funktionieren weiter");
}

console.log("\nAlle 6 Prüfungen bestanden.");
