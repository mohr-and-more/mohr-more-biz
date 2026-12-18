// Vorschau-Worker: die Wurzel leitet immer auf die Staging-Startseite /stage.
// Die komplette Vorschau ist auf noindex gesetzt: HTTP-Header, Meta-Tag und robots.txt.
// Zugang nur per HTTP Basic; das Passwort kommt aus dem Sites-Secret STAGE_PREVIEW_PASSWORD.
const NOINDEX = "noindex, nofollow";
const META = '<meta name="robots" content="noindex, nofollow"/>';
// Crawler dürfen die Vorschau abrufen, damit sie das noindex überhaupt lesen – ein Disallow würde es verbergen.
const ROBOTS = "User-Agent: *\nAllow: /\n";

// Alte Pfade aus der Staging-Zeit zeigen auf die neuen kanonischen Seiten.
const MOVED = {
  "/stage": "/",
  "/stage/kontakt": "/kontakt",
  "/stage/ueber-uns": "/ueber-uns",
  "/stage/zero-humans": "/zero-humans",
  "/stage/zero-humans/team": "/zero-humans/team",
  "/stage/ki-entwicklung": "/ki-entwicklung",
  "/de": "/",
  "/de/ueber-uns": "/ueber-uns",
};

// Passwortschutz: nur mit gültiger HTTP-Basic-Anmeldung (Passwort = Sites-Secret
// STAGE_PREVIEW_PASSWORD) wird etwas ausgeliefert. Fehlt das Secret, bleibt die
// Vorschau zu. Der Benutzername ist frei wählbar.
const AUTH_REALM = 'Basic realm="MOHR & MORE Vorschau", charset="UTF-8"';

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function isAuthorized(request, expected) {
  const header = request.headers.get("authorization") ?? "";
  if (!header.startsWith("Basic ")) return false;
  let decoded = "";
  try {
    const bytes = Uint8Array.from(atob(header.slice(6).trim()), (char) => char.charCodeAt(0));
    decoded = new TextDecoder().decode(bytes);
  } catch {
    return false;
  }
  const separator = decoded.indexOf(":");
  if (separator === -1) return false;
  return safeEqual(decoded.slice(separator + 1), expected);
}

function textResponse(message, status, extraHeaders = {}) {
  return new Response(message, {
    status,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": NOINDEX,
      ...extraHeaders,
    },
  });
}

async function secure(response) {
  const headers = new Headers(response.headers);
  headers.set("x-robots-tag", NOINDEX);
  // Passwortgeschützte Antworten dürfen nicht im gemeinsamen Cache landen und
  // hängen von der Anmeldung ab.
  headers.set("cache-control", "private, no-store");
  headers.set("vary", "Authorization");

  const isHtml = (headers.get("content-type") ?? "").toLowerCase().includes("text/html");
  if (!isHtml || !response.body) {
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  let html = await response.text();
  // Alte Seiten tragen "index, follow" im Meta-Tag; das würde dem Header widersprechen.
  html = html.replace(/<meta[^>]*name=["']robots["'][^>]*>/gi, META);
  if (!/name=["']robots["']/i.test(html)) {
    html = html.replace(/<head(\s[^>]*)?>/i, (head) => `${head}${META}`);
  }

  // Der Body ändert sich, alte Längen-/Kodierungs- und ETag-Header gelten nicht mehr.
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.delete("etag");
  headers.delete("last-modified");

  return new Response(html, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const expected = (env?.STAGE_PREVIEW_PASSWORD ?? "").trim();
    if (!expected) {
      return textResponse("Vorschau nicht konfiguriert: STAGE_PREVIEW_PASSWORD fehlt.", 503);
    }
    if (!isAuthorized(request, expected)) {
      return textResponse("Zugang zur Vorschau nur mit Passwort.", 401, {
        "www-authenticate": AUTH_REALM,
      });
    }

    const url = new URL(request.url);
    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;

    // Alte Staging- und Umzugspfade leiten auf die kanonischen Seiten um.
    const moved = MOVED[path];
    if (moved) {
      const target = new URL(url);
      target.pathname = moved;
      return await secure(Response.redirect(target.toString(), 302));
    }

    if (path === "/robots.txt") {
      return await secure(
        new Response(ROBOTS, {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "no-store",
          },
        }),
      );
    }

    // Der Export enthält RSC-Dateien mit "!"/"$" im Namen; die Ablage im Deploy nutzt "_" statt dieser Zeichen.
    const assetPath = url.pathname.replace(/%21|%24|!|\$/gi, "_");
    let response;
    if (assetPath !== url.pathname && (request.method === "GET" || request.method === "HEAD")) {
      const target = new URL(url);
      target.pathname = assetPath;
      response = await env.ASSETS.fetch(
        new Request(target.toString(), { method: request.method, headers: request.headers }),
      );
    } else {
      response = await env.ASSETS.fetch(request);
    }

    return await secure(response);
  },
};
