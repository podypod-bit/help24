import * as Clipboard from "expo-clipboard";
import React, { useMemo, useState } from "react";
import { Pressable, ScrollView, TextInput, View } from "react-native";
import { Icon } from "../components/Icon";
import { Bi, T } from "../components/Text";
import { Button, Card, Section, Title } from "../components/ui";
import { PageHeader, RoundButton } from "../components/PageHeader";
import { CATEGORIES } from "../data/categories";
import type { Bi as BiT, NearbyKindId } from "../data/types";
import { call } from "../lib/alert";
import { useT } from "../store";
import { F, useTheme } from "../theme";

export function GuideScreen({ onOpen }: { onOpen: (id: string) => void }) {
  const t = useTheme();
  const { tt } = useT();
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return CATEGORIES;
    const words = s.split(/\s+/);
    return CATEGORIES.filter((c) => {
      const hay = `${c.th} ${c.en} ${c.keywords}`.toLowerCase();
      return hay.includes(s) || words.some((w) => w && hay.includes(w));
    });
  }, [q]);

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 56 }} keyboardShouldPersistTaps="handled">
      <Title th="คู่มือรับมือเหตุ 16 หมวด" en="Emergency guide — 16 topics" />
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: t.surface, borderWidth: 1.5, borderColor: t.line, borderRadius: 999, paddingHorizontal: 16, marginBottom: 14 }}>
        <Icon name="search" size={24} color={t.muted} />
        <TextInput value={q} onChangeText={setQ} placeholder={tt("พิมพ์สิ่งที่เกิดขึ้น เช่น ยางแตก", "Type what happened, e.g. snake")} placeholderTextColor={t.muted}
          style={{ flex: 1, minHeight: 52, fontSize: 17, fontFamily: F.body[500], color: t.ink }} returnKeyType="search" />
        {q ? <Pressable onPress={() => setQ("")} accessibilityLabel="Clear"><Icon name="close" size={18} color={t.muted} /></Pressable> : null}
      </View>
      {list.length ? (
        <View style={{ backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, borderRadius: 18, overflow: "hidden" }}>
          {list.map((c, i) => (
            <Pressable key={c.id} onPress={() => onOpen(c.id)} accessibilityRole="button"
              style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 11, paddingHorizontal: 14, borderTopWidth: i ? 1 : 0, borderTopColor: t.line, backgroundColor: pressed ? t.paper : "transparent" })}>
              <View style={{ width: 54, height: 54, borderRadius: 16, backgroundColor: c.tint, alignItems: "center", justifyContent: "center" }}>
                <Icon d={c.icon} size={30} color={c.color} />
              </View>
              <Bi th={c.th} en={c.en} size={15.5} weight={600} display enSize={12} style={{ flex: 1 }} />
              <T size={13} weight={600} display thai={false} color={t.red}>{c.lines[0].number}</T>
              <Icon name="chevron" size={18} color={t.muted} />
            </Pressable>
          ))}
        </View>
      ) : (
        <Card><Bi th="ไม่พบหมวดที่ตรงกัน ลองใช้คำอื่น" en="No match — try other words" size={15} /></Card>
      )}
    </ScrollView>
  );
}

function Steps({ items, kind }: { items: BiT[]; kind: "do" | "dont" | "tell" }) {
  const t = useTheme();
  return (
    <>
      {items.map((d, i) => (
        <View key={i} style={{ flexDirection: "row", gap: 12, paddingVertical: 9, borderTopWidth: i ? 1 : 0, borderTopColor: t.line }}>
          {kind === "do" ? (
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: t.green, alignItems: "center", justifyContent: "center", marginTop: 2 }}>
              <T size={14} weight={700} display thai={false} color="#fff">{i + 1}</T>
            </View>
          ) : kind === "dont" ? (
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: t.red, alignItems: "center", justifyContent: "center", marginTop: 2 }}>
              <Icon name="close" size={15} color="#fff" strokeWidth={3} />
            </View>
          ) : (
            <View style={{ width: 28, alignItems: "center", paddingTop: 11 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: t.blue }} />
            </View>
          )}
          <Bi th={d.th} en={d.en} size={15.5} weight={500} style={{ flex: 1 }} />
        </View>
      ))}
    </>
  );
}

export function GuideDetail({ id, onBack, onAlert, onNearby }: { id: string; onBack: () => void; onAlert: (id: string) => void; onNearby: (k: NearbyKindId | null) => void }) {
  const t = useTheme();
  const { t: tr } = useT();
  const c = CATEGORIES.find((x) => x.id === id)!;
  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 56 }}>
      <PageHeader tone={c.tint} onBack={onBack} backTh="เลือกเหตุอื่น" backEn="Other topics" icon={c.icon} iconColor={c.color} th={c.th} en={c.en} />

      <Section th="สายด่วน" en="Hotlines" />
      <Card style={{ paddingVertical: 6 }}>
        {c.lines.map((l, i) => (
          <View key={l.number} style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10, borderTopWidth: i ? 1 : 0, borderTopColor: t.line }}>
            <T size={26} weight={700} display thai={false} color={t.red} style={{ minWidth: 72 }}>{l.number}</T>
            <Bi th={l.th} en={l.en} size={14.5} weight={600} enSize={12} style={{ flex: 1 }} />
            <RoundButton icon="copy" bg={t.paper} color={t.muted} size={36} label={`${tr("คัดลอก", "Copy")} ${l.number}`} onPress={() => Clipboard.setStringAsync(l.number).catch(() => {})} />
            <RoundButton icon="phone" bg={t.red} color="#fff" label={`${tr("โทร", "Call")} ${l.number}`} onPress={() => call(l.number)} />
          </View>
        ))}
      </Card>
      <View style={{ gap: 10, marginTop: 12 }}>
        <Button th="แจ้งเหตุนี้ถึงผู้ติดต่อ" en="Alert my contacts" variant="red" icon="alert" onPress={() => onAlert(c.id)} />
        <Button th="หาหน่วยงานใกล้ที่สุด" en="Find the nearest help" icon="pin" onPress={() => onNearby(c.nearbyKind)} />
      </View>

      <Section th="สิ่งที่ต้องทำทันที" en="Do now" />
      <Card accent={t.green}><Steps items={c.doNow} kind="do" /></Card>
      <Section th="สิ่งที่ห้ามทำ" en="Don't" />
      <Card accent={t.red}><Steps items={c.dont} kind="dont" /></Card>
      <Section th="ข้อมูลที่ต้องบอกเจ้าหน้าที่" en="Tell the operator" />
      <Card accent={t.blue}><Steps items={c.tell} kind="tell" /></Card>
    </ScrollView>
  );
}
