import AsyncStorage from "@react-native-async-storage/async-storage";
import type { NearbyKind } from "../data/types";
import { distanceKm } from "./location";

export type Place = { id: string; name: string; lat: number; lng: number; km: number; phone: string | null };
export type NearbyResult = { places: Place[]; radiusKm: number; fromCache: boolean; savedAt: number };

const ENDPOINT = "https://overpass-api.de/api/interpreter";
const RADII_KM = [5, 15, 40];
const cacheKey = (k: string) => `help24.nearby.${k}`;

async function query(kind: NearbyKind, lat: number, lng: number, radiusKm: number): Promise<Place[]> {
  const r = Math.round(radiusKm * 1000);
  const body = `[out:json][timeout:20];(${kind.osm.map((f) => `${f}(around:${r},${lat},${lng});`).join("")});out center 60;`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 25_000);
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: "data=" + encodeURIComponent(body),
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = (await res.json()) as { elements: any[] };
    const seen = new Set<string>();
    return json.elements
      .map((e) => {
        const plat = e.lat ?? e.center?.lat, plng = e.lon ?? e.center?.lon;
        const tags = e.tags || {};
        const name: string = tags["name:th"] || tags.name || tags["name:en"] || "";
        if (plat == null || !name) return null;
        return {
          id: `${e.type}/${e.id}`, name, lat: plat, lng: plng,
          km: distanceKm(lat, lng, plat, plng),
          phone: (tags.phone || tags["contact:phone"] || tags["phone:mobile"] || "").split(";")[0].trim() || null,
        } as Place;
      })
      .filter((p): p is Place => !!p && !seen.has(p.name + p.lat.toFixed(4)) && !!seen.add(p.name + p.lat.toFixed(4)))
      .sort((a, b) => a.km - b.km)
      .slice(0, 25);
  } finally {
    clearTimeout(timer);
  }
}

/** Search outward 5 → 15 → 40 km until something is found. Falls back to the last saved result when offline. */
export async function findNearby(kind: NearbyKind, lat: number, lng: number): Promise<NearbyResult> {
  try {
    for (const radiusKm of RADII_KM) {
      const places = await query(kind, lat, lng, radiusKm);
      if (places.length || radiusKm === RADII_KM[RADII_KM.length - 1]) {
        const result = { places, radiusKm, fromCache: false, savedAt: Date.now() };
        AsyncStorage.setItem(cacheKey(kind.id), JSON.stringify(result)).catch(() => {});
        return result;
      }
    }
  } catch (e) {
    const raw = await AsyncStorage.getItem(cacheKey(kind.id)).catch(() => null);
    if (raw) return { ...(JSON.parse(raw) as NearbyResult), fromCache: true };
    throw e;
  }
  return { places: [], radiusKm: 40, fromCache: false, savedAt: Date.now() };
}

export const directionsUrl = (lat: number, lng: number) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
export const mapsSearchUrl = (q: string) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
