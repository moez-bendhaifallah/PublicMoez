export const API_BASE_URL =
  "https://data.economie.gouv.fr/api/explore/v2.1/catalog/datasets/prix-des-carburants-en-france-flux-instantane-v2/records";

export const DEFAULT_LIMIT = 50;
export const DEFAULT_TANK_LITERS = 50;

export const SUPPORTED_FUELS = Object.freeze([
  { id: "gazole", label: "Gazole", priceField: "gazole_prix", majField: "gazole_maj" },
  { id: "e10", label: "SP95-E10", priceField: "e10_prix", majField: "e10_maj" },
  { id: "sp98", label: "SP98", priceField: "sp98_prix", majField: "sp98_maj" },
  { id: "e85", label: "E85", priceField: "e85_prix", majField: "e85_maj" },
  { id: "sp95", label: "SP95", priceField: "sp95_prix", majField: "sp95_maj" },
  { id: "gplc", label: "GPLc", priceField: "gplc_prix", majField: "gplc_maj" }
]);

export const FRESHNESS_THRESHOLDS_HOURS = Object.freeze({
  fresh: 24,
  recent: 72
});

export function getFuelById(fuelId) {
  return SUPPORTED_FUELS.find((fuel) => fuel.id === fuelId) || null;
}
