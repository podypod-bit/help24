export type Bi = { th: string; en: string };

export type NearbyKindId =
  | "police" | "hospital" | "fire_station" | "car_repair" | "tyres" | "fuel"
  | "ev_charging" | "pharmacy" | "rescue" | "shelter" | "bank" | "embassy";

export type Category = Bi & {
  id: string;
  nearbyKind: NearbyKindId | null;
  tint: string;      // light background behind the icon
  color: string;     // icon stroke colour
  icon: string;      // SVG path (24×24, stroke)
  keywords: string;
  camera: boolean;   // open the camera when this alert is sent
  mapsQuery: string; // Thai search words for Google Maps
  lines: (Bi & { number: string })[];
  doNow: Bi[];
  dont: Bi[];
  tell: Bi[];
};

export type NearbyKind = Bi & { id: NearbyKindId; icon: string; osm: string[] };

export type Contact = { id: string; name: string; relation: string; phone: string; lineId: string };

export type MedicalCard = {
  name: string; phone: string; blood: string; allergies: string; conditions: string; medications: string;
};

export type LangMode = "both" | "th" | "en";
