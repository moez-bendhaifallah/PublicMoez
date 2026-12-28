import test from "node:test";
import assert from "node:assert/strict";
import { buildApiUrl, fetchStations } from "../src/api.js";
import { API_BASE_URL } from "../src/config.js";

for (const [query, area] of [
  [" 01000 ", 'cp="01000"'], ["75", 'code_departement="75"'],
  ["974", 'code_departement="974"'], [" Lyon ", 'search(ville, "Lyon")'],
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

test("refuse les saisies vides et les champs arbitraires", () => {
  assert.throws(() => buildApiUrl("  ", "e85"), TypeError);
  assert.throws(() => buildApiUrl("Paris", "prix OR true"), TypeError);
});

test("fetch reçoit l'URL et restitue les stations", async () => {
  const rows = [{ id: 1 }];
  assert.deepEqual(await fetchStations("75", "sp98", url => {
    assert.equal(url, buildApiUrl("75", "sp98"));
    return Response.json({ results: rows });
  }), rows);
});

test("propage les erreurs réseau, HTTP, JSON et de structure", async () => {
  for (const request of [
    () => Promise.reject(new Error("offline")), () => new Response(null, { status: 503 }),
    () => new Response("html"), () => Response.json({ results: {} })
  ]) await assert.rejects(fetchStations("75", "e85", request));
});
