import * as Location from "expo-location";

export type Fix = { lat: number; lng: number; accuracy: number | null; address: string | null };

/** Ask for permission and get the current position. Returns null when denied or unavailable. */
export async function getFix(withAddress = true): Promise<Fix | null> {
  try {
    const perm = await Location.requestForegroundPermissionsAsync();
    if (perm.status !== "granted") return null;
    let pos = await Location.getLastKnownPositionAsync({ maxAge: 60_000 });
    try {
      pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
    } catch {
      // keep last known position
    }
    if (!pos) return null;
    const fix: Fix = { lat: pos.coords.latitude, lng: pos.coords.longitude, accuracy: pos.coords.accuracy ?? null, address: null };
    if (withAddress) {
      try {
        const [a] = await Location.reverseGeocodeAsync({ latitude: fix.lat, longitude: fix.lng });
        if (a) fix.address = [a.name, a.street, a.district, a.subregion, a.region].filter(Boolean).filter((v, i, arr) => arr.indexOf(v) === i).join(" ");
      } catch {
        // address is optional
      }
    }
    return fix;
  } catch {
    return null;
  }
}

export const mapsLink = (lat: number, lng: number) => `https://maps.google.com/?q=${lat.toFixed(6)},${lng.toFixed(6)}`;

export function distanceKm(aLat: number, aLng: number, bLat: number, bLng: number) {
  const R = 6371, toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(bLat - aLat), dLng = toRad(bLng - aLng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
