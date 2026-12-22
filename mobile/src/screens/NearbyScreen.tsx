import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, View } from "react-native";
import { Icon } from "../components/Icon";
import { Bi, T } from "../components/Text";
import { Button, Card, Status, Title } from "../components/ui";
import { NEARBY_KINDS } from "../data/categories";
import type { NearbyKind, NearbyKindId } from "../data/types";
import { call, open } from "../lib/alert";
import { Fix, getFix } from "../lib/location";
import { NearbyResult, directionsUrl, findNearby, mapsSearchUrl } from "../lib/nearby";
import { useT } from "../store";
import { useTheme } from "../theme";

export function NearbyScreen({ initialKind }: { initialKind: NearbyKindId | null }) {
  const t = useTheme();
  const { t: tr, tt } = useT();
  const [fix, setFix] = useState<Fix | null>(null);
  const [gps, setGps] = useState<"wait" | "ok" | "fail">("wait");
  const [kind, setKind] = useState<NearbyKind | null>(NEARBY_KINDS.find((k) => k.id === initialKind) ?? null);
  const [result, setResult] = useState<NearbyResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  const locate = useCallback(() => {
    setGps("wait");
    getFix().then((f) => { setFix(f); setGps(f ? "ok" : "fail"); });
  }, []);
  useEffect(locate, [locate]);

  useEffect(() => {
    if (!kind || !fix) return;
    let live = true;
    setBusy(true); setError(false); setResult(null);
    findNearby(kind, fix.lat, fix.lng)
      .then((r) => live && setResult(r))
      .catch(() => live && setError(true))
      .finally(() => live && setBusy(false));
    return () => { live = false; };
  }, [kind, fix]);

  const pick = (k: NearbyKind) => {
    if (gps === "fail") { open(mapsSearchUrl(`${k.th} ใกล้ฉัน`)); return; }
    setKind(k);
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 56 }}>
      <Title th="หน่วยงานใกล้ฉัน" en="Help near me" />
      {gps === "wait" ? <Status>{tr("กำลังหาตำแหน่งของคุณ...", "Finding your location...")}</Status>
        : gps === "ok" && fix ? <Status kind="ok">{fix.address || `${fix.lat.toFixed(5)}, ${fix.lng.toFixed(5)}`}</Status>
          : (
            <View style={{ gap: 8 }}>
              <Status kind="warn">{tr("หาตำแหน่งไม่ได้ แตะหมวดด้านล่างเพื่อค้นหาใน Google Maps แทน", "No location — tap a category to search in Google Maps instead")}</Status>
              <Button th="ลองอีกครั้ง" en="Try again" icon="refresh" small onPress={locate} style={{ alignSelf: "flex-start" }} />
            </View>
          )}

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
        {NEARBY_KINDS.map((k) => {
          const on = kind?.id === k.id;
          return (
            <Pressable key={k.id} onPress={() => pick(k)} accessibilityRole="button" accessibilityState={{ selected: on }}
              style={{ width: "31.8%", alignItems: "center", gap: 6, paddingVertical: 12, paddingHorizontal: 4, borderRadius: 16, borderWidth: on ? 2 : 1, borderColor: on ? t.brand : t.line, backgroundColor: on ? t.sunTint : t.surface }}>
              <Icon d={k.icon} size={30} color={on ? t.brand : t.ink2} />
              <Bi th={k.th} en={k.en} size={12.5} weight={600} enSize={10.5} align="center" numberOfLines={2} />
            </Pressable>
          );
        })}
      </View>

      {kind && gps === "ok" ? (
        <View style={{ marginTop: 18 }}>
          {busy ? (
            <View style={{ alignItems: "center", padding: 24, gap: 10 }}>
              <ActivityIndicator color={t.red} />
              <T size={14} weight={400} color={t.muted}>{tr("กำลังค้นหาในรัศมี 5–40 กม.", "Searching within 5–40 km")}</T>
            </View>
          ) : error ? (
            <Card style={{ gap: 10 }}>
              <Status kind="warn">{tr("ค้นหาไม่สำเร็จ (อาจไม่มีอินเทอร์เน็ต)", "Search failed (maybe offline)")}</Status>
              <Button th="เปิดใน Google Maps" en="Open in Google Maps" icon="pin" onPress={() => open(mapsSearchUrl(`${kind.th} ใกล้ฉัน`))} />
            </Card>
          ) : result ? (
            <>
              <T size={14} weight={500} color={t.muted} style={{ marginBottom: 8 }}>
                {result.fromCache
                  ? tt(`ผลค้นหาที่บันทึกไว้ล่าสุด (${new Date(result.savedAt).toLocaleDateString("th-TH")})`, "Last saved results (offline)")
                  : tt(`พบ ${result.places.length} แห่ง ในรัศมี ${result.radiusKm} กม.`, `${result.places.length} found within ${result.radiusKm} km`)}
              </T>
              {result.places.length ? (
                <Card style={{ paddingVertical: 4 }}>
                  {result.places.map((p, i) => (
                    <View key={p.id} style={{ paddingVertical: 12, borderTopWidth: i ? 1 : 0, borderTopColor: t.line, gap: 8 }}>
                      <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 10 }}>
                        <T size={16} weight={600} style={{ flex: 1 }}>{p.name}</T>
                        <T size={15} weight={700} display thai={false} color={t.red}>{p.km < 1 ? `${Math.round(p.km * 1000)} m` : `${p.km.toFixed(1)} km`}</T>
                      </View>
                      <View style={{ flexDirection: "row", gap: 8 }}>
                        <Button th="นำทาง" en="Directions" icon="nav" small onPress={() => open(directionsUrl(p.lat, p.lng))} />
                        {p.phone ? <Button th={p.phone} en={p.phone} icon="phone" small variant="red" onPress={() => call(p.phone!)} /> : null}
                      </View>
                    </View>
                  ))}
                </Card>
              ) : (
                <Card style={{ gap: 10 }}>
                  <Bi th="ไม่พบข้อมูลในรัศมี 40 กม." en="Nothing found within 40 km" size={15} />
                  <Button th="ค้นหาใน Google Maps" en="Search Google Maps" icon="pin" onPress={() => open(mapsSearchUrl(`${kind.th} ใกล้ฉัน`))} />
                </Card>
              )}
              <T size={12} weight={400} thai={false} color={t.muted} style={{ marginTop: 8 }}>Data © OpenStreetMap contributors</T>
            </>
          ) : null}
        </View>
      ) : null}
    </ScrollView>
  );
}
