import React, { useEffect, useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Switch, View } from "react-native";
import { Icon } from "../components/Icon";
import { Bi, T, initial } from "../components/Text";
import { Button, Card, Field, Section, Title } from "../components/ui";
import { RoundButton } from "../components/PageHeader";
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import type { Contact, LangMode } from "../data/types";
import { call, lineChatUrl, lineShareUrl, open } from "../lib/alert";
import { ALERT_SERVER, LINE_OA_ID, linkedCount } from "../lib/autoLine";
import { MAX_CONTACTS, useStore, useT } from "../store";
import { useTheme } from "../theme";

const BLOOD = ["", "A", "B", "AB", "O", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function ContactForm({ initial, onClose }: { initial: Contact | null; onClose: () => void }) {
  const t = useTheme();
  const { saveContact } = useStore();
  const { tt, t: tr } = useT();
  const [c, setC] = useState<Contact>(initial ?? { id: String(Date.now()), name: "", relation: "", phone: "", lineId: "" });
  const [err, setErr] = useState("");
  const save = () => {
    if (!c.name.trim()) return setErr(tr("กรุณาใส่ชื่อ", "Please enter a name"));
    if (!c.phone.trim() && !c.lineId.trim()) return setErr(tr("ใส่เบอร์โทรหรือ LINE ID อย่างน้อย 1 อย่าง", "Add a phone number or LINE ID"));
    saveContact({ ...c, name: c.name.trim(), relation: c.relation.trim(), phone: c.phone.replace(/[^\d+]/g, ""), lineId: c.lineId.trim() });
    onClose();
  };
  return (
    <Modal animationType="slide" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(8,12,18,0.55)" }}>
        <View style={{ backgroundColor: t.surface, borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: 20, paddingBottom: 32 }}>
          <Bi th={initial ? "แก้ไขผู้ติดต่อ" : "เพิ่มผู้ติดต่อ"} en={initial ? "Edit contact" : "Add contact"} size={21} weight={700} display />
          <Field th="ชื่อ *" en="Name *" value={c.name} onChangeText={(v) => setC({ ...c, name: v })} autoFocus />
          <Field th="ความสัมพันธ์" en="Relationship" value={c.relation} onChangeText={(v) => setC({ ...c, relation: v })} placeholder={tt("แม่ พี่ เพื่อน", "Mother, friend")} />
          <Field th="เบอร์โทร" en="Phone" value={c.phone} onChangeText={(v) => setC({ ...c, phone: v })} keyboardType="phone-pad" placeholder="08x-xxx-xxxx" />
          <Field th="LINE ID" en="LINE ID" value={c.lineId} onChangeText={(v) => setC({ ...c, lineId: v })} autoCapitalize="none" autoCorrect={false} placeholder={tt("ไอดีไลน์", "LINE ID")} />
          {err ? <T size={14} weight={600} color={t.red} style={{ marginTop: 8 }}>{err}</T> : null}
          <View style={{ flexDirection: "row", gap: 10, marginTop: 18 }}>
            <Button th="ยกเลิก" en="Cancel" onPress={onClose} style={{ flex: 1 }} />
            <Button th="บันทึก" en="Save" variant="red" onPress={save} style={{ flex: 1 }} />
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

export function ContactsScreen() {
  const t = useTheme();
  const { contacts, removeContact, card, setCard, lang, setLang, pairCode, pairSecret, renewPairCode, track, setTrack } = useStore();
  const { t: tr, tt } = useT();
  const [editing, setEditing] = useState<Contact | null | "new">(null);
  const [editCard, setEditCard] = useState(false);
  const [linked, setLinked] = useState<number | null>(null);
  useEffect(() => {
    linkedCount(pairCode, pairSecret).then((n) => (n === -1 ? renewPairCode() : setLinked(n)));
  }, [pairCode, pairSecret, renewPairCode]);

  const testMsg = tr("ทดสอบระบบแจ้งเหตุ Help24 — ถ้าได้รับข้อความนี้ แปลว่าคุณเป็นผู้ติดต่อฉุกเฉินของฉัน", "Help24 test — if you got this, you're my emergency contact");

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 56 }} keyboardShouldPersistTaps="handled">
      <Title th="ผู้ติดต่อฉุกเฉิน" en="Emergency contacts" />
      <Section th="คนที่จะได้รับแจ้งเหตุ" en="Who gets your alerts" />
      <Card style={{ paddingVertical: 4 }}>
        {contacts.length ? contacts.map((x, i) => (
          <View key={x.id} style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 12, borderTopWidth: i ? 1 : 0, borderTopColor: t.line }}>
            <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: t.sun, alignItems: "center", justifyContent: "center" }}>
              <T size={17} weight={700} display color={t.brand}>{initial(x.name)}</T>
            </View>
            <View style={{ flex: 1 }}>
              <T size={16} weight={600}>{x.name}{x.relation ? `  ·  ${x.relation}` : ""}</T>
              <T size={12.5} weight={400} color={t.muted} thai={false}>{[x.phone, x.lineId && `LINE: ${x.lineId}`].filter(Boolean).join(" · ")}</T>
              <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 4, marginTop: 6 }}>
                {[[tr("ทดสอบส่ง", "Test"), () => open(lineShareUrl(testMsg))], [tr("แก้ไข", "Edit"), () => setEditing(x)], [tr("ลบ", "Remove"), () => removeContact(x.id)]].map(([l, fn]) => (
                  <Pressable key={l as string} onPress={fn as () => void} accessibilityRole="button" style={{ backgroundColor: t.paper, borderRadius: 999, paddingHorizontal: 11, paddingVertical: 3 }}>
                    <T size={12.5} weight={600} color={t.ink2}>{l as string}</T>
                  </Pressable>
                ))}
              </View>
            </View>
            {x.lineId ? <RoundButton icon="message" bg={t.line_green} color="#fff" label={`LINE ${x.name}`} onPress={() => open(lineChatUrl(x.lineId))} /> : null}
            {x.phone ? <RoundButton icon="phone" bg={t.sunTint} color={t.brand} label={`${tr("โทร", "Call")} ${x.name}`} onPress={() => call(x.phone)} /> : null}
          </View>
        )) : <Bi th="ยังไม่มีผู้ติดต่อ เพิ่มคนที่ควรรู้เมื่อคุณเกิดเหตุ" en="No contacts yet — add the people who should know" size={15} weight={500} style={{ paddingVertical: 12 }} />}
      </Card>
      {contacts.length < MAX_CONTACTS ? (
        <Button th={`เพิ่มผู้ติดต่อ (${contacts.length}/${MAX_CONTACTS})`} en={`Add contact (${contacts.length}/${MAX_CONTACTS})`} icon="plus" variant="sun" onPress={() => setEditing("new")} style={{ marginTop: 12 }} />
      ) : null}

      {ALERT_SERVER ? (
        <>
          <Section th="ส่ง LINE อัตโนมัติ" en="Automatic LINE alerts" />
          <Card style={{ gap: 8 }}>
            <Bi th="ให้ผู้ติดต่อเพิ่มเพื่อน LINE ของ Help24 แล้วพิมพ์รหัสนี้ 1 ครั้ง" en="Ask contacts to add the Help24 LINE account and send this code once" size={14.5} weight={500} enSize={12} />
            <T size={40} weight={700} display thai={false} align="center" style={{ letterSpacing: 6, marginVertical: 4 }}>{pairCode}</T>
            <T size={14} weight={500} color={t.muted} align="center">{linked == null ? "" : tr(`เชื่อมแล้ว ${linked} คน`, `${linked} linked`)}</T>
            {LINE_OA_ID ? <Button th="เปิดบัญชี LINE ของ Help24" en="Open Help24 on LINE" variant="line" onPress={() => open(lineChatUrl(LINE_OA_ID))} /> : null}
            <Button th="ส่งรหัสให้ผู้ติดต่อทาง LINE" en="Share code on LINE" icon="send" onPress={() => open(lineShareUrl(tr(`เพิ่มเพื่อน LINE ${LINE_OA_ID || "Help24"} แล้วพิมพ์รหัส ${pairCode} เพื่อรับแจ้งเหตุฉุกเฉินจากฉัน`, `Add ${LINE_OA_ID || "Help24"} on LINE and send code ${pairCode} to get my emergency alerts`)))} />
          </Card>
        </>
      ) : null}

      <Section th="บัตรข้อมูลฉุกเฉิน" en="My emergency card" />
      <View style={{ borderRadius: 22, overflow: "hidden", padding: 18, shadowColor: "#1E2A5E", shadowOpacity: 0.35, shadowRadius: 16, shadowOffset: { width: 0, height: 10 }, elevation: 8, backgroundColor: "#1E2A5E" }}>
        <Svg style={{ position: "absolute", left: 0, top: 0, right: 0, bottom: 0 }} width="100%" height="100%">
          <Defs><LinearGradient id="ec" x1="0" y1="0" x2="1" y2="1"><Stop offset="0" stopColor="#283887" /><Stop offset="1" stopColor="#1E2A5E" /></LinearGradient></Defs>
          <Rect x="0" y="0" width="100%" height="100%" fill="url(#ec)" />
        </Svg>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
          <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: "rgba(255,255,255,0.14)", alignItems: "center", justifyContent: "center" }}><Icon name="heart" size={24} color="#fff" /></View>
          <View style={{ flex: 1 }}>
            <T size={18} weight={700} display color="#fff">{card.name || tr("ยังไม่ได้ใส่ชื่อ", "No name yet")}</T>
            <T size={12.5} weight={400} color="rgba(255,255,255,0.75)">{card.phone || tr("แตะ \"แก้ไขบัตรข้อมูล\" เพื่อกรอก", "Tap \"Edit card\" to fill in")}</T>
          </View>
          {card.blood ? (
            <View style={{ backgroundColor: t.sun, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 4, alignItems: "center" }}>
              <T size={22} weight={700} display thai={false} color={t.brand} style={{ lineHeight: 28 }}>{card.blood}</T>
              <T size={10.5} weight={600} color={t.brand}>{tr("กรุ๊ปเลือด", "Blood")}</T>
            </View>
          ) : null}
        </View>
        {card.allergies || card.conditions || card.medications ? (
          <View style={{ borderTopWidth: 1, borderTopColor: "rgba(255,255,255,0.15)", marginTop: 14, paddingTop: 10, gap: 6 }}>
            {([["แพ้ยา/อาหาร", "Allergies", card.allergies], ["โรคประจำตัว", "Conditions", card.conditions], ["ยาที่ใช้ประจำ", "Medication", card.medications]] as const).filter(([, , v]) => v).map(([th, en, v]) => (
              <View key={en} style={{ flexDirection: "row", justifyContent: "space-between", gap: 12 }}>
                <T size={12.5} weight={400} color="rgba(255,255,255,0.7)">{tt(th, en)}</T>
                <T size={14} weight={600} color="#fff" style={{ flexShrink: 1, textAlign: "right" }}>{v}</T>
              </View>
            ))}
          </View>
        ) : null}
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 12 }}>
          <Icon name="check" size={14} color="rgba(255,255,255,0.7)" />
          <T size={12} weight={400} color="rgba(255,255,255,0.7)" style={{ flex: 1 }}>{tt("เก็บในเครื่องนี้เท่านั้น · ใส่ในข้อความแจ้งเหตุอัตโนมัติ", "Saved on this phone only · added to alerts")}</T>
        </View>
      </View>
      <Button th={editCard ? "ซ่อนการแก้ไข" : "แก้ไขบัตรข้อมูล"} en={editCard ? "Hide editor" : "Edit card"} icon="edit" onPress={() => setEditCard((v) => !v)} style={{ marginTop: 10 }} />
      {editCard ? <Card style={{ marginTop: 10 }}>
        <Field th="ชื่อ" en="Name" value={card.name} onChangeText={(v) => setCard({ name: v })} />
        <Field th="เบอร์ของฉัน" en="My phone" value={card.phone} onChangeText={(v) => setCard({ phone: v })} keyboardType="phone-pad" />
        <View style={{ marginTop: 12 }}>
          <Bi th="กรุ๊ปเลือด" en="Blood type" size={14.5} weight={600} enSize={12} style={{ marginBottom: 6 }} />
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6 }}>
            {BLOOD.map((b) => {
              const on = card.blood === b;
              return (
                <Pressable key={b || "none"} onPress={() => setCard({ blood: b })} accessibilityState={{ selected: on }}
                  style={{ minWidth: 48, alignItems: "center", paddingVertical: 8, paddingHorizontal: 10, borderRadius: 11, borderWidth: 1.5, borderColor: on ? t.brand : t.line, backgroundColor: on ? t.brand : t.surface }}>
                  <T size={14} weight={600} thai={false} color={on ? t.surface : t.ink}>{b || "–"}</T>
                </Pressable>
              );
            })}
          </View>
        </View>
        <Field th="ยา/อาหารที่แพ้" en="Allergies" value={card.allergies} onChangeText={(v) => setCard({ allergies: v })} />
        <Field th="โรคประจำตัว" en="Medical conditions" value={card.conditions} onChangeText={(v) => setCard({ conditions: v })} />
        <Field th="ยาที่ใช้ประจำ" en="Regular medication" value={card.medications} onChangeText={(v) => setCard({ medications: v })} />
        <T size={13.5} weight={400} color={t.muted} style={{ marginTop: 10 }}>
          {tr("บันทึกอัตโนมัติขณะพิมพ์", "Saved automatically as you type")}
        </T>
      </Card> : null}

      <Section th="ตั้งค่า" en="Settings" />
      <Card style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Bi th="ติดตามพิกัด GPS ต่อเนื่องเมื่อแจ้งเหตุ" en="Live GPS tracking during alerts" size={15} weight={600} enSize={12} />
          <T size={12} weight={400} color={t.muted}>{tr("อัปเดตแผนที่และข้อความแจ้งเหตุอัตโนมัติ ขณะเปิดหน้าแจ้งเหตุ", "Keeps your map and alert message up to date while the alert screen is open")}</T>
        </View>
        <Switch value={track} onValueChange={setTrack} trackColor={{ true: t.green, false: t.line }} thumbColor="#fff" accessibilityLabel={tr("ติดตามพิกัดต่อเนื่อง", "Live GPS tracking")} />
      </Card>
      <Section th="ภาษา" en="Language" />
      <View style={{ flexDirection: "row", gap: 4, backgroundColor: t.surface, borderWidth: 1, borderColor: t.line, borderRadius: 15, padding: 4 }}>
        {([["both", "ไทย + EN"], ["th", "ไทย"], ["en", "English"]] as [LangMode, string][]).map(([v, label]) => (
          <Pressable key={v} onPress={() => setLang(v)} accessibilityState={{ selected: lang === v }}
            style={{ flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 11, backgroundColor: lang === v ? t.ink : "transparent" }}>
            <T size={15} weight={600} thai={false} color={lang === v ? t.surface : t.ink}>{label}</T>
          </Pressable>
        ))}
      </View>
      <T size={12.5} weight={400} color={t.muted} align="center" style={{ marginTop: 24 }}>
        {tr("Help24 ใช้ประกอบการตัดสินใจเท่านั้น ทำตามคำแนะนำของเจ้าหน้าที่เสมอ", "Help24 is guidance only — always follow emergency staff")}
      </T>

      {editing ? <ContactForm initial={editing === "new" ? null : editing} onClose={() => setEditing(null)} /> : null}
    </ScrollView>
  );
}
