import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  API_BASE_URL,
  DEFAULT_LIMIT,
  DEFAULT_TANK_LITERS,
  FRESHNESS_THRESHOLDS_HOURS,
  SUPPORTED_FUELS,
  getFuelById
} from "../src/config.js";

describe("CarbuRadar Jalon 1 - Contrat de configuration", () => {
  it("pointe vers le dataset officiel data.economie.gouv.fr en HTTPS", () => {
    assert.ok(API_BASE_URL.startsWith("https://data.economie.gouv.fr/api/explore/v2.1/"));
    assert.ok(API_BASE_URL.includes("prix-des-carburants-en-france-flux-instantane-v2/records"));
  });

  it("expose les carburants principaux avec leurs champs prix et date de mise à jour", () => {
    const ids = SUPPORTED_FUELS.map((f) => f.id);
    for (const required of ["gazole", "e10", "sp98", "e85"]) {
      assert.ok(ids.includes(required), `Carburant manquant : ${required}`);
    }
    for (const fuel of SUPPORTED_FUELS) {
      assert.match(fuel.priceField, /_prix$/);
      assert.match(fuel.majField, /_maj$/);
      assert.ok(fuel.label.length > 0);
    }
  });

  it("retrouve un carburant par identifiant et renvoie null si inconnu", () => {
    const gazole = getFuelById("gazole");
    assert.equal(gazole?.priceField, "gazole_prix");
    assert.equal(getFuelById("inconnu"), null);
  });

  it("définit des seuils cohérents pour la fraîcheur et la taille de plein", () => {
    assert.ok(FRESHNESS_THRESHOLDS_HOURS.fresh < FRESHNESS_THRESHOLDS_HOURS.recent);
    assert.equal(DEFAULT_LIMIT, 50);
    assert.equal(DEFAULT_TANK_LITERS, 50);
  });
});
