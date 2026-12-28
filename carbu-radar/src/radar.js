import { DEFAULT_TANK_LITERS, FRESHNESS_THRESHOLDS_HOURS as thresholds, getFuelById } from "./config.js";

const decimal = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
export const formatPrice = price => decimal.format(price) + " €/L";

export function computeFreshness(majIso, now = Date.now()) {
  const timestamp = typeof majIso === "string" ? Date.parse(majIso) : NaN;
  const hours = (now - timestamp) / 3600000;
  if (!Number.isFinite(hours) || hours < 0) {
    return { level: "stale", label: "Date inconnue" };
  }
  const level = hours <= thresholds.fresh ? "fresh" : hours <= thresholds.recent ? "recent" : "stale";
  const age = hours < 24 ? Math.floor(hours) + " h" : Math.floor(hours / 24) + " j";
  const label = hours < 1 ? "Moins d’une heure" : level === "stale" ? "Ancien · " + age : "Il y a " + age;
  return { level, label };
}

const clean = value => typeof value === "string" ? value.trim() : "";
const validPrice = price => Number.isFinite(price) && price > 0;

export function normalizeStation(row, fuelId, now = Date.now()) {
  const fuel = getFuelById(fuelId);
  if (!fuel) throw new TypeError("Carburant inconnu");
  const price = row?.[fuel.priceField];
  if (!validPrice(price)) return null;

  const city = [clean(row.cp), clean(row.ville)].filter(Boolean).join(" ");
  const address = [clean(row.adresse), city].filter(Boolean).join(", ");
  const { lat, lon } = row.geom ?? {};
  const coordinates = Number.isFinite(lat) && Math.abs(lat) <= 90
    && Number.isFinite(lon) && Math.abs(lon) <= 180;
  const destination = coordinates ? `${lat},${lon}` : address;
  return {
    id: row.id, price, priceLabel: formatPrice(price),
    address: address || "Adresse indisponible",
    freshness: computeFreshness(row[fuel.majField], now),
    automatic: row.horaires_automate_24_24 === "Oui",
    services: Array.isArray(row.services_service)
      ? row.services_service.map(clean).filter(Boolean).slice(0, 3) : [],
    directions: destination
      ? "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(destination) : null
  };
}

export function rankStations(stations) {
  return stations.filter(s => validPrice(s?.price)).sort((a, b) => a.price - b.price);
}

export function summarizeStations(stations) {
  const prices = stations.map(s => s?.price).filter(validPrice).map(p => Math.round(p * 1000));
  if (!prices.length) return null;
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return {
    min: min / 1000, max: max / 1000,
    average: prices.reduce((sum, p) => sum + p, 0) / prices.length / 1000,
    savings: (max - min) * DEFAULT_TANK_LITERS / 1000
  };
}
