import test from "node:test";
import assert from "node:assert/strict";
import { normalizeStation, computeFreshness, rankStations, summarizeStations } from "../src/radar.js";

const now = Date.parse("2026-12-28T12:00:00Z");
const ago = ms => new Date(now - ms).toISOString();
const hour = 3600000;
for (const [ms, level, label] of [
  [0, "fresh", "Moins d’une heure"], [4 * hour, "fresh", "Il y a 4 h"],
  [24 * hour, "fresh", "Il y a 1 j"], [24 * hour + 1, "recent", "Il y a 1 j"],
  [72 * hour, "recent", "Il y a 3 j"], [72 * hour + 1, "stale", "Ancien · 3 j"],
  [288 * hour, "stale", "Ancien · 12 j"]
]) {
  test("fraîcheur à " + ms + " ms", () => {
    assert.deepEqual(computeFreshness(ago(ms), now), { level, label });
  });
}

test("date absente, invalide ou future", () => {
  for (const date of [null, undefined, "", "invalide", ago(-1)]) {
    assert.deepEqual(computeFreshness(date, now), { level: "stale", label: "Date inconnue" });
  }
});

test("normalise le carburant choisi et limite les services", () => {
  const station = normalizeStation({
    id: 42, e10_prix: 1.8, gazole_prix: 2, e10_maj: ago(hour),
    ville: "Lyon", cp: "69001", adresse: " Rue A ", horaires_automate_24_24: "Oui",
    services_service: [" Air ", null, "", "Café", "Lavage", "Boutique"], geom: { lat: 45, lon: 4 }
  }, "e10", now);
  assert.deepEqual(station, {
    id: 42, price: 1.8, priceLabel: "1,800 €/L", address: "Rue A, 69001 Lyon",
    automatic: true, services: ["Air", "Café", "Lavage"],
    freshness: { level: "fresh", label: "Il y a 1 h" },
    directions: "https://www.google.com/maps/dir/?api=1&destination=45%2C4"
  });
});

test("itinéraire par adresse encodée ou sans lien", () => {
  const row = { sp98_prix: 2, services_service: null, geom: { lat: 91, lon: 1 } };
  const s = normalizeStation(row, "sp98");
  assert.equal(s.directions, null);
  assert.equal(s.automatic, false);
  assert.deepEqual(s.services, []);
  const address = "A&B #1";
  const link = normalizeStation({ ...row, adresse: address }, "sp98").directions;
  assert.equal(new URL(link).searchParams.get("destination"), address);
  assert.throws(() => normalizeStation(row, "unknown"), TypeError);
});

const invalid = [undefined, null, NaN, Infinity, 0, -1, "1.5", true].map(price => ({ price }));
test("écarte les prix invalides à chaque étape", () => {
  for (const { price } of invalid) assert.equal(normalizeStation({ e85_prix: price }, "e85"), null);
  assert.deepEqual(rankStations([null, ...invalid]), []);
  assert.equal(summarizeStations(invalid), null);
  assert.equal(summarizeStations([]), null);
});

test("tri stable sans mutation", () => {
  const rows = Object.freeze([{ price: 2 }, { price: 1, id: 2 }, { price: 1, id: 3 }]);
  assert.deepEqual(rankStations(rows), [rows[1], rows[2], rows[0]]);
});

test("moyenne et économie sur 50 litres, même sans tri", () => {
  assert.deepEqual(summarizeStations([{ price: 1.999 }, ...invalid, { price: 1.75 }]),
    { min: 1.75, max: 1.999, average: 1.8745, savings: 12.45 });
  assert.equal(summarizeStations([{ price: 1.8 }]).savings, 0);
});
