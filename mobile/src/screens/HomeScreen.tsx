import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { Icon, IconName } from "../components/Icon";
import { PageHeader, cardShadow } from "../components/PageHeader";
import { Bi, T } from "../components/Text";
import { CATEGORIES } from "../data/categories";
import { HERO_EVENT, HOME_EVENTS } from "../data/home";
import { useStore, useT } from "../store";
import { useTheme } from "../theme";

const byId = (id: string) => CATEGORIES.find((c) => c.id === id)!;

export function HomeScreen({ onAlert, onGuide, onContacts }: { onAlert: (id: string) => void; onGuide: (id: string) => void; onContacts: () => void }) {
  const t = useTheme();
  const { contacts } = useStore();
  const { t: tr, tt } = useT();
  const hero = byId(HERO_EVENT);
  const hold = (id: string) => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {}); onGuide(id); };

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 56 }}>
      <PageHeader tone="sun" big th="เกิดอะไรขึ้น?" en="What's happening?" sub={tr("แตะ 1 ครั้ง = แจ้งเหตุ · กดค้าง = ดูวิธีรับมือ", "Tap once to alert · hold for the guide")} />

      {/* Who receives the alert */}
      <Pressable onPress={onContacts} accessibilityRole="button"
        style={{ flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: contacts.length ? t.surface : t.amberTint, borderWidth: contacts.length ? 1 : 0, borderColor: t.line, borderRadius: 18, paddingVertical: 12, paddingHorizontal: 14, marginBottom: 14, ...cardShadow }}>
        {contacts.length ? (
          <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: t.sunTint, alignItems: "center", justifyContent: "center" }}><Icon name="users" size={22} color={t.brand} /></View>
        ) : <Icon name="warn" size={26} color={t.amber} />}
        <View style={{ flex: 1 }}>
          {contacts.length ? (
            <>
              <T size={12.5} weight={400} color={t.muted}>{tt("แจ้งเหตุจะส่งถึง", "Alerts go to")}</T>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 5, marginTop: 4 }}>
                {contacts.map((c) => (
                  <View key={c.id} style={{ backgroundColor: t.paper, borderRadius: 999, paddingHorizontal: 11, paddingVertical: 2 }}>
                    <T size={14} weight={600}>{c.name}{c.lineId ? " · LINE" : ""}</T>
                  </View>
                ))}
              </View>
            </>
          ) : (
            <Bi th="ยังไม่มีผู้ติดต่อฉุกเฉิน — แตะเพื่อเพิ่ม" en="No emergency contacts yet — tap to add" size={14.5} weight={600} enSize={12} color={t.amber} enColor={t.amber} />
          )}
        </View>
        <Icon name="chevron" size={20} color={contacts.length ? t.muted : t.amber} />
      </Pressable>

      {/* The one loud element */}
      <Pressable onPress={() => onAlert(hero.id)} onLongPress={() => hold(hero.id)} delayLongPress={550} accessibilityRole="button" accessibilityHint={tr("แตะเพื่อแจ้งเหตุ กดค้างเพื่อดูวิธีรับมือ", "Tap to alert, hold for the guide")}
        style={({ pressed }) => ({ backgroundColor: t.red, borderRadius: 26, padding: 20, transform: [{ scale: pressed ? 0.98 : 1 }], shadowColor: t.red, shadowOpacity: 0.45, shadowRadius: 16, shadowOffset: { width: 0, height: 10 }, elevation: 8, overflow: "hidden" })}>
        <View style={{ position: "absolute", right: -70, bottom: -90, width: 200, height: 200, borderRadius: 100, borderWidth: 26, borderColor: "rgba(255,255,255,0.08)" }} />
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
          <View style={{ width: 72, height: 72, borderRadius: 22, backgroundColor: "rgba(255,255,255,0.18)", alignItems: "center", justifyContent: "center" }}>
            <Icon d={hero.icon} size={42} color="#fff" />
          </View>
          <Bi th={hero.th} en={hero.en} size={24} weight={700} display color="#fff" enColor="rgba(255,255,255,0.85)" enSize={14} style={{ flex: 1 }} />
        </View>
        <View style={{ flexDirection: "row", gap: 6, marginTop: 16, flexWrap: "wrap" }}>
          {([["camera", tr("ถ่ายรูป", "Photo")], ["pin", tr("ส่งพิกัด", "Location")], ["phone", tr("โทร 191 (เลือกได้)", "Call 191 (optional)")]] as [IconName, string][]).map(([ic, s]) => (
            <View key={s} style={{ flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: "rgba(255,255,255,0.18)", borderRadius: 999, paddingLeft: 10, paddingRight: 12, paddingVertical: 4 }}>
              <Icon name={ic} size={15} color="#fff" />
              <T size={13} weight={600} color="#fff">{s}</T>
            </View>
          ))}
        </View>
      </Pressable>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 12 }}>
        {HOME_EVENTS.map(byId).map((c) => (
          <Pressable key={c.id} onPress={() => onAlert(c.id)} onLongPress={() => hold(c.id)} delayLongPress={550} accessibilityRole="button" accessibilityLabel={tr(c.th, c.en)}
            style={({ pressed }) => ({ width: "48.5%", minHeight: 140, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, borderRadius: 20, padding: 16, justifyContent: "space-between", gap: 12, transform: [{ scale: pressed ? 0.97 : 1 }], ...cardShadow })}>
            <View style={{ width: 62, height: 62, borderRadius: 19, backgroundColor: c.tint, alignItems: "center", justifyContent: "center" }}>
              <Icon d={c.icon} size={34} color={c.color} />
            </View>
            <Bi th={c.th} en={c.en} size={16.5} weight={600} display enSize={12.5} />
          </Pressable>
        ))}
      </View>

      <T size={13} weight={400} color={t.muted} align="center" style={{ marginTop: 16 }}>
        {tt("เหตุอันตรายต่อชีวิต โทร 191 / 1669 / 199 ก่อนเสมอ", "If life is in danger, call 191 / 1669 / 199 first")}
      </T>
    </ScrollView>
  );
}
