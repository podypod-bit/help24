import { Linking } from "react-native";
import type { Category, Contact, MedicalCard } from "../data/types";
import { Fix, mapsLink } from "./location";

export function buildMessage(opts: {
  cat: Category; lang: "th" | "en"; fix: Fix | null; place: string; note: string; card: MedicalCard; photos: number;
  callAgency?: boolean; liveAt?: number | null;
}) {
  const { cat, lang, fix, place, note, card, photos, callAgency, liveAt } = opts;
  const en = lang === "en";
  const now = new Date().toLocaleString(en ? "en-GB" : "th-TH", { dateStyle: "short", timeStyle: "short" });
  const out: string[] = [];
  out.push(en ? `🚨 EMERGENCY: ${cat.en}` : `🚨 แจ้งเหตุด่วน: ${cat.th}`);
  if (card.name) out.push((en ? "From: " : "จาก: ") + card.name + (card.phone ? ` (${card.phone})` : ""));
  out.push((en ? "Time: " : "เวลา: ") + now);
  if (fix) out.push((en ? "Location: " : "ตำแหน่ง: ") + mapsLink(fix.lat, fix.lng));
  if (fix?.address) out.push((en ? "Near: " : "ใกล้: ") + fix.address);
  if (place) out.push((en ? "Landmark: " : "จุดสังเกต: ") + place);
  if (note) out.push((en ? "Details: " : "รายละเอียด: ") + note);
  const med: string[] = [];
  if (card.blood) med.push((en ? "Blood " : "กรุ๊ปเลือด ") + card.blood);
  if (card.allergies) med.push((en ? "Allergies: " : "แพ้: ") + card.allergies);
  if (card.conditions) med.push((en ? "Conditions: " : "โรคประจำตัว: ") + card.conditions);
  if (card.medications) med.push((en ? "Meds: " : "ยาประจำ: ") + card.medications);
  if (med.length) out.push((en ? "Health: " : "สุขภาพ: ") + med.join(", "));
  if (photos) out.push(en ? `📷 ${photos} photo(s) attached` : `📷 แนบรูป ${photos} รูป`);
  if (liveAt) out.push((en ? "Live location, updated " : "ติดตามพิกัดต่อเนื่อง อัปเดตล่าสุด ") + new Date(liveAt).toLocaleTimeString(en ? "en-GB" : "th-TH", { hour: "2-digit", minute: "2-digit" }));
  out.push(callAgency ? (en ? `Calling ${cat.lines[0].number} — please call me back` : `กำลังโทร ${cat.lines[0].number} — ช่วยโทรกลับด้วย`) : (en ? "Please call me back urgently" : "ช่วยโทรกลับด่วน"));
  out.push("— Help24");
  return out.join("\n");
}

export const lineShareUrl = (text: string) => "https://line.me/R/share?text=" + encodeURIComponent(text);
export function lineChatUrl(id: string) {
  const v = id.trim();
  if (!v) return "";
  return v.startsWith("@") ? "https://line.me/R/ti/p/" + encodeURIComponent(v) : "https://line.me/R/ti/p/~" + encodeURIComponent(v);
}
export const LINE_STORE = "https://line.me/R/";

export async function open(url: string) {
  try {
    await Linking.openURL(url);
    return true;
  } catch {
    return false;
  }
}
export const call = (n: string) => open("tel:" + n.replace(/[^\d+]/g, ""));
export const phonesOf = (cs: Contact[]) => cs.map((c) => c.phone).filter(Boolean);
