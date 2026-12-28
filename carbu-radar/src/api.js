import { API_BASE_URL, DEFAULT_LIMIT, getFuelById } from "./config.js";

export const DEFAULT_TIMEOUT_MS = 10000;

export function buildApiUrl(query, fuelId) {
  const fuel = getFuelById(fuelId);
  if (!fuel || typeof query !== "string") {
    throw new TypeError("Recherche invalide");
  }
  const place = query.trim().replace(/\s+/gu, " ");
  if (!place || /[\x00-\x1f]/.test(place)) {
    throw new TypeError("Recherche invalide");
  }

  const normalizedDept = /^2[AB]$/i.test(place) ? place.toUpperCase() : place;
  const literal = JSON.stringify(normalizedDept);
  const area = /^\d{5}$/.test(place) ? `cp=${literal}`
    : /^(?:\d{2,3}|2[AB])$/i.test(place) ? `code_departement=${literal}`
    : `search(ville, ${JSON.stringify(place)})`;
  const url = new URL(API_BASE_URL);
  url.searchParams.set("where", `${area} AND ${fuel.priceField} is not null`);
  url.searchParams.set("order_by", `${fuel.priceField} asc`);
  url.searchParams.set("limit", DEFAULT_LIMIT);
  return url.href;
}

export async function fetchStations(
  query,
  fuelId,
  request = fetch,
  { timeoutMs = DEFAULT_TIMEOUT_MS } = {}
) {
  const url = buildApiUrl(query, fuelId);
  const controller = new AbortController();
  const timer = timeoutMs > 0
    ? setTimeout(() => controller.abort(new Error("Délai dépassé")), timeoutMs)
    : null;
  try {
    const response = await request(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data?.results)) throw new TypeError("Réponse inattendue");
    return data.results;
  } finally {
    if (timer) clearTimeout(timer);
  }
}
