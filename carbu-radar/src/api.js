import { API_BASE_URL, DEFAULT_LIMIT, getFuelById } from "./config.js";

export function buildApiUrl(query, fuelId) {
  const fuel = getFuelById(fuelId);
  const place = query.trim().replace(/\s+/gu, " ");
  if (!fuel || !place || /[\x00-\x1f]/.test(place)) {
    throw new TypeError("Recherche invalide");
  }

  const literal = JSON.stringify(place);
  const area = /^\d{5}$/.test(place) ? `cp=${literal}`
    : /^\d{2,3}$/.test(place) ? `code_departement=${literal}`
    : `search(ville, ${literal})`;
  const url = new URL(API_BASE_URL);
  url.searchParams.set("where", `${area} AND ${fuel.priceField} is not null`);
  url.searchParams.set("order_by", `${fuel.priceField} asc`);
  url.searchParams.set("limit", DEFAULT_LIMIT);
  return url.href;
}

export async function fetchStations(query, fuelId, request = fetch) {
  const response = await request(buildApiUrl(query, fuelId));
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  if (!Array.isArray(data?.results)) throw new TypeError("Réponse inattendue");
  return data.results;
}
