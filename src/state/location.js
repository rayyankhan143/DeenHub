// One saved location for the whole app (prayer times, Qibla, mosques, Ramadan,
// alerts). Typed cities are looked up once on OpenStreetMap (Nominatim, free,
// no key) so everything gets real coordinates, and GPS spots get a city name.

// A sensible calculation method for each country, used until the user picks one.
const COUNTRY_METHOD = {
  pk: 1, in: 1, bd: 1, af: 1, lk: 1, np: 1,
  sa: 4, ye: 4,
  us: 2, ca: 2, mx: 2,
  gb: 15, ie: 15,
  eg: 5, sd: 5, ly: 5, sy: 5, lb: 5, iq: 5, ng: 5, so: 5, et: 5, ke: 5, tz: 5, za: 3,
  ae: 16, kw: 9, qa: 10, bh: 8, om: 8,
  sg: 11, my: 17, bn: 17, id: 20,
  tr: 13, fr: 12, ru: 14, tn: 18, dz: 19, ma: 21, jo: 23, ps: 23, pt: 22, ir: 7,
};
export const methodForCountry = (code) => COUNTRY_METHOD[String(code || "").toLowerCase()];

// Countries where most mosques follow the Hanafi (later) Asr time.
const HANAFI_COUNTRIES = new Set(["pk", "in", "bd", "af"]);
export const schoolForCountry = (code) => (HANAFI_COUNTRIES.has(String(code || "").toLowerCase()) ? 1 : 0);

// Typed country names (and common spellings) to a country code, so a typed
// "Pakistan" still gets the right method even if the city lookup fails.
const COUNTRY_NAMES = { pakistan: "pk", pak: "pk", "پاکستان": "pk", india: "in", bangladesh: "bd", afghanistan: "af",
  "united kingdom": "gb", uk: "gb", england: "gb", "saudi arabia": "sa", ksa: "sa", uae: "ae", "united arab emirates": "ae",
  usa: "us", "united states": "us", canada: "ca", qatar: "qa", kuwait: "kw", oman: "om", bahrain: "bh" };
export const ccFromName = (name) => COUNTRY_NAMES[String(name || "").trim().toLowerCase()] || "";

const NOM = "https://nominatim.openstreetmap.org";

export async function lookupCity(city, country) {
  const q = encodeURIComponent([city, country].filter(Boolean).join(", "));
  const j = await fetch(`${NOM}/search?format=json&limit=1&addressdetails=1&q=${q}`).then((r) => r.json());
  const hit = j?.[0];
  if (!hit) return null;
  const a = hit.address || {};
  return {
    lat: +(+hit.lat).toFixed(4),
    lon: +(+hit.lon).toFixed(4),
    city,
    country: country || a.country || "",
    cc: a.country_code || ccFromName(country),
    label: [city, country || a.country].filter(Boolean).join(", "),
  };
}

export async function nameSpot(lat, lon) {
  try {
    const j = await fetch(`${NOM}/reverse?format=json&zoom=10&lat=${lat}&lon=${lon}`).then((r) => r.json());
    const a = j?.address || {};
    const city = a.city || a.town || a.village || a.county || a.state || "";
    return { city, country: a.country || "", cc: a.country_code || "", label: [city, a.country].filter(Boolean).join(", ") || "My location" };
  } catch {
    return { label: "My location" };
  }
}

export function gpsSpot() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("Your browser can't share location. Type your city instead."));
    navigator.geolocation.getCurrentPosition(
      async (p) => {
        const lat = +p.coords.latitude.toFixed(4), lon = +p.coords.longitude.toFixed(4);
        resolve({ lat, lon, ...(await nameSpot(lat, lon)) });
      },
      () => reject(new Error("Location was blocked. Allow location for this site in your browser settings, or type your city.")),
      { enableHighAccuracy: true, timeout: 12000 }
    );
  });
}

// The settings patch for a new location: also picks the country's usual
// calculation method, unless the user already chose one by hand.
export function locationPatch(settings, spot) {
  const cc = spot.cc || ccFromName(spot.country);
  const patch = { prayer_location: cc && !spot.cc ? { ...spot, cc } : spot };
  const m = methodForCountry(cc);
  if (!settings.prayer_method_chosen && m != null) patch.prayer_method = m;
  if (!settings.prayer_school_chosen && cc) patch.prayer_school = schoolForCountry(cc);
  return patch;
}
