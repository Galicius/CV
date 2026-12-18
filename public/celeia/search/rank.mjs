// The small catalogue chooses candidate shards, including for a typo in the first two letters.
const cache = new Map();
async function load(url) {
  if (!cache.has(url)) {
    const pending = fetch(url).then(response => {
      if (!response.ok) throw new Error(`Search asset ${url} returned ${response.status}`);
      return response.json();
    }).catch(error => {
      cache.delete(url);
      throw error;
    });
    cache.set(url, pending);
  }
  return cache.get(url);
}

function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

function splitAddress(value) {
  const [address, postalCode] = value.split(/,\s*(\d{4})\b/, 2);
  const clean = normalize(address);
  const match = clean.match(/^(.+?)\s+(\d+)\s*([a-z]?)$/);
  return match ? [match[1], match[2] + match[3], postalCode] : [clean, ""];
}

function street(value) {
  return value.replace(/\b(?:ulica|ul|cesta)\b/g, "").replace(/\s+/g, " ").trim();
}

// Optimal string alignment distance with adjacent transpositions.
function distance(a, b) {
  let prev = Array.from({length: b.length + 1}, (_, i) => i), older;
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(row[j-1] + 1, prev[j] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) {
        row[j] = Math.min(row[j], older[j-2] + 1);
      }
    }
    older = prev;
    prev = row;
  }
  return prev[b.length];
}

function score(label, query) {
  if (!query) return Infinity;
  if (label === query) return 0;
  if (label.startsWith(query)) return 1;
  if (label.includes(" " + query)) return 2;
  const budget = query.length >= 8 ? 2 : 1;
  if (query.length < 4 || label.length < query.length - budget) return Infinity;
  const edits = distance(label.slice(0, Math.min(query.length, label.length)), query);
  return edits <= budget ? 3 + edits : Infinity;
}

const priority = ["buildings", "addresses", "settlements", "streets", "tourism", "osm-tourism", "bus-stops", "amenities"];

// These are the municipal names with departure boards for the two timetable
// aliases. Limit the expansion to station queries so "Celje" stays a place.
function stationLabel(query) {
  const name = query.replace(/^celje | celje$/g, "");
  if (name === "zp" || name === "zelezniska postaja") return "zelezniska postaja";
  if (name === "ap" || name === "avtobusna postaja") return "celeiapark ap celje";
  return null;
}

export async function searchPlaces(query, limit = 8) {
  const [name, number, postalCode] = splitAddress(query);
  if (name.length < 2 || limit < 1) return [];
  const index = await load("/search/index.json");
  const catalogue = await load(index.catalogue);
  const station = stationLabel(normalize(query));
  const full = station ?? normalize(query);
  const target = number ? street(name) : name;
  const candidates = new Map();
  for (const [label, prefix, house] of catalogue) {
    if (house && !number) continue;
    const value = normalize(label);
    if (station && value !== station) continue;
    // Named stops can end in a digit. Keep an exact name alongside house hits.
    if (!house && number && value !== full) continue;
    const rank = house ? score(street(value), target) : score(value, full);
    if (rank < (candidates.get(prefix) ?? Infinity)) candidates.set(prefix, rank);
  }
  const sorted = [...candidates].sort((a,b) => a[1] - b[1]);
  // One shard normally holds all exact and prefix hits. Expand only on a miss.
  const sources = sorted.filter(([,score]) => score <= Math.max(sorted[0][1], 1)).slice(0, 4);
  const shards = await Promise.all(sources.map(([prefix]) => load(index.shards[prefix])));
  const requestedSuffix = query.split(",")[0].trim().toLowerCase().match(/\d+\s*(\p{L})$/u)?.[1];
  const results = [];
  for (const row of shards.flat()) {
    const house = row.layerId === "buildings" || row.layerId === "addresses";
    if (house && !number) continue;
    if (station && (row.layerId !== "bus-stops" || normalize(row.label) !== station)) continue;
    const [label, suffix, code] = house ? splitAddress(row.label) : [normalize(row.label), ""];
    if (postalCode && code !== postalCode) continue;
    if (house ? suffix !== number : number && label !== full) continue;
    const rank = house ? score(street(label), target) : score(label, full);
    const suffixPenalty = house && requestedSuffix && !row.label.split(",")[0].endsWith(requestedSuffix) ? 0.1 : 0;
    if (Number.isFinite(rank)) results.push({row, rank: rank + suffixPenalty});
  }
  results.sort((a,b) => a.rank - b.rank ||
    priority.indexOf(a.row.layerId) - priority.indexOf(b.row.layerId) ||
    a.row.label.length - b.row.label.length || a.row.label.localeCompare(b.row.label, "sl"));
  const unique = new Map();
  for (const {row} of results) {
    // Merge cadastral address and building hits, but preserve distinct physical sites.
    const key = number ? row.label : [row.label, row.e, row.n].join("|");
    if (!unique.has(key)) unique.set(key, row);
    if (unique.size >= limit) break;
  }
  return [...unique.values()].map(row => ({...row, name: row.label}));
}

// Resolve the selected feature for every searchable layer, including stops.
// Network and parse errors reject separately from an empty query result.
export async function resolveSearch(query, language = "sl") {
  const [result] = await searchPlaces(query, 1);
  if (!result) {
    return {status: "empty", message: language === "sl" ? "Ni zadetkov." : "No results."};
  }
  const {layerId, key, featureId, label} = result;
  const response = await fetch(`/vector/${layerId}/${key}.attrs.json`);
  if (!response.ok) throw new Error(`Search attributes returned ${response.status}`);
  const attrs = (await response.json())[featureId];
  if (!attrs) throw new Error(`Missing pick record for ${layerId} ${featureId}`);
  return {status: "found", result, properties: {...attrs, name: attrs.name || label}};
}
