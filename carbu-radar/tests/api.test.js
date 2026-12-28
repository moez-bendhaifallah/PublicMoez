import test from "node:test";
import assert from "node:assert/strict";
import { buildApiUrl, fetchStations } from "../src/api.js";
import { API_BASE_URL } from "../src/config.js";

for (const [query, area] of [
  [" 01000 ", 'cp="01000"'], ["75", 'code_departement="75"'],
  ["974", 'code_departement="974"'], ["2a", 'code_departement="2A"'],
  ["2B", 'code_departement="2B"'], [" Lyon ", 'search(ville, "Lyon")'],
  ["L'Haÿ & Évry+#", `search(ville, "L'Haÿ & Évry+#")`],
  ['a\\") OR true &limit=1', String.raw`search(ville, "a\\\") OR true &limit=1")`]
]) {
  test("URL pour " + query, () => {
    const url = new URL(buildApiUrl(query, "e10"));
    assert.equal(url.origin + url.pathname, API_BASE_URL);
    assert.deepEqual(Object.fromEntries(url.searchParams), {
      where: area + " AND e10_prix is not null", order_by: "e10_prix asc", limit: "50"
    });
  });
}

test("refuse les saisies vides, non-chaînes et les champs arbitraires", () => {
  assert.throws(() => buildApiUrl("  ", "e85"), TypeError);
  assert.throws(() => buildApiUrl(null, "e85"), TypeError);
  assert.throws(() => buildApiUrl(undefined, "e85"), TypeError);
  assert.throws(() => buildApiUrl("Paris", "prix OR true"), TypeError);
});

test("fetch reçoit l'URL et restitue les stations", async () => {
  const rows = [{ id: 1 }];
  assert.deepEqual(await fetchStations("75", "sp98", (url, options) => {
    assert.equal(url, buildApiUrl("75", "sp98"));
    assert.ok(options?.signal instanceof AbortSignal);
    return Response.json({ results: rows });
  }), rows);
});

test("interrompt proprement une requête bloquée au-delà du timeout", async () => {
  const hangingRequest = (_url, { signal }) => new Promise((_resolve, reject) => {
    signal.addEventListener("abort", () => reject(signal.reason || new Error("Aborted")), { once: true });
  });
  await assert.rejects(
    fetchStations("2A", "gazole", hangingRequest, { timeoutMs: 25 }),
    /Délai dépassé/
  );
});

test("propage les erreurs réseau, HTTP, JSON et de structure", async () => {
  for (const request of [
    () => Promise.reject(new Error("offline")), () => new Response(null, { status: 503 }),
    () => new Response("html"), () => Response.json({ results: {} })
  ]) await assert.rejects(fetchStations("75", "e85", request));
});
