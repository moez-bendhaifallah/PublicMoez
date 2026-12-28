import { SUPPORTED_FUELS } from "./config.js";
import { fetchStations } from "./api.js";
import { formatPrice, normalizeStation, rankStations, summarizeStations } from "./radar.js";

const form = document.querySelector("form");
const place = document.querySelector("#place");
const fuel = document.querySelector("#fuel");
const submit = form.querySelector("button");
const status = document.querySelector("[role=status]");
const retry = document.querySelector("#retry");
const results = document.querySelector("section");
const list = results.querySelector("ol");
const [best, average, savings] = results.querySelectorAll("dd");

for (const { id, label } of SUPPORTED_FUELS) fuel.add(new Option(label, id));

function element(tag, text, className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = className;
  return node;
}

function card(station, index) {
  const item = document.createElement("li");
  const { level, label } = station.freshness;
  item.append(
    element("span", "#" + (index + 1), "rank"),
    element("strong", station.priceLabel),
    element("span", label, level),
    element("p", station.address)
  );
  if (station.services.length) item.append(element("small", station.services.join(" · ")));
  if (station.automatic) item.append(element("span", "24h/24", "auto"));
  if (station.directions) {
    const link = element("a", "Itinéraire ↗");
    link.href = station.directions;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    item.append(link);
  }
  return item;
}

retry.onclick = () => form.requestSubmit();
form.onsubmit = async event => {
  event.preventDefault();
  if (submit.disabled) return;
  const query = place.value.trim();
  const id = fuel.value;
  const description = fuel.selectedOptions[0].text + " · " + query;
  retry.hidden = results.hidden = true;
  submit.disabled = true;
  status.textContent = "Recherche en cours…";
  try {
    const rows = await fetchStations(query, id);
    const now = Date.now();
    const stations = rankStations(rows.map(row => normalizeStation(row, id, now)));
    const summary = summarizeStations(stations);
    if (!summary) {
      status.textContent = description + " — Aucun prix disponible. Essayez un autre lieu ou carburant.";
      return;
    }
    best.textContent = formatPrice(summary.min);
    average.textContent = formatPrice(summary.average);
    savings.textContent = summary.savings.toFixed(2).replace(".", ",") + " €";
    list.replaceChildren(...stations.map(card));
    results.hidden = false;
    status.textContent = description + " — " + stations.length + (stations.length > 1 ? " stations" : " station");
  } catch {
    status.textContent = "Impossible de charger les prix. Vérifiez votre connexion ou réessayez plus tard.";
    retry.hidden = false;
  } finally {
    submit.disabled = false;
  }
};
