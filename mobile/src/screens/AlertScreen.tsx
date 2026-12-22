import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import * as SMS from "expo-sms";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Animated, Easing, Image, Modal, Pressable, ScrollView, Switch, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { Icon } from "../components/Icon";
import { PageHeader, RoundButton, SectionTitle, cardShadow } from "../components/PageHeader";
import { Bi, T, initial } from "../components/Text";
import { Button, Card, Field, Section, Status } from "../components/ui";
import { CATEGORIES } from "../data/categories";
import type { NearbyKindId } from "../data/types";
import { buildMessage, call, lineChatUrl, lineShareUrl, open, phonesOf } from "../lib/alert";
import { ALERT_SERVER, sendAuto } from "../lib/autoLine";
import { Fix, getFix } from "../lib/location";
import { useStore, useT } from "../store";
import { useTheme } from "../theme";

const byId = (id: string) => CATEGORIES.find((c) => c.id === id)!;

/** 3-second countdown so a mistaken tap can be cancelled. */
export function Countdown({ id, onCancel, onGo }: { id: string; onCancel: () => void; onGo: (withCall: boolean) => void }) {
  const t = useTheme();
  const { contacts } = useStore();
  const { tt } = useT();
  const c = byId(id);
  const [n, setN] = useState(3);
  const [withCall, setWithCall] = useState(false); // off by default: prevents accidental calls and false reports
  const { t: tr } = useT();
  const num = c.lines[0].number;
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
    const loop = Animated.loop(Animated.timing(pulse, { toValue: 1, duration: 1000, easing: Easing.out(Easing.ease), useNativeDriver: true }));
    loop.start();
    const timer = setInterval(() => setN((x) => x - 1), 1000);
    return () => { clearInterval(timer); loop.stop(); };
  }, [pulse]);
  useEffect(() => { if (n <= 0) onGo(withCall); }, [n, onGo, withCall]);

  return (
    <Modal transparent animationType="fade" onRequestClose={onCancel}>
      <View style={{ flex: 1, backgroundColor: "rgba(8,12,18,0.7)", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <View style={{ backgroundColor: t.surface, borderRadius: 30, padding: 24, width: "100%", maxWidth: 380, alignItems: "center" }}>
          <View style={{ width: 76, height: 76, borderRadius: 23, backgroundColor: c.tint, alignItems: "center", justifyContent: "center", marginBottom: 8 }}>
            <Icon d={c.icon} size={42} color={c.color} />
          </View>
          <Bi th={c.th} en={c.en} size={20} weight={700} display align="center" />
          <View style={{ width: 150, height: 150, alignItems: "center", justifyContent: "center", marginVertical: 12 }}>
            <Animated.View style={{ position: "absolute", width: 124, height: 124, borderRadius: 62, backgroundColor: t.red, opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0] }), transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.4] }) }] }} />
            <View style={{ position: "absolute", width: 150, height: 150, borderRadius: 75, backgroundColor: t.redTint }} />
            <View style={{ width: 124, height: 124, borderRadius: 62, backgroundColor: t.red, alignItems: "center", justifyContent: "center" }}>
              <Svg width={124} height={124} style={{ position: "absolute" }}>
                <Circle cx={62} cy={62} r={57} stroke="rgba(255,255,255,0.92)" strokeWidth={5} fill="none" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 57}`} strokeDashoffset={(2 * Math.PI * 57 * Math.max(n, 0)) / 3} transform="rotate(-90 62 62)" />
              </Svg>
              <T size={60} weight={700} display thai={false} color="#fff" style={{ lineHeight: 72 }}>{Math.max(n, 1)}</T>
            </View>
          </View>
          <Bi th={contacts.length ? `กำลังส่งพิกัดถึง ${contacts.map((x) => x.name).join(", ")}` : "กำลังเตรียมแจ้งเหตุ"}
            en={contacts.length ? `Sending your location to ${contacts.map((x) => x.name).join(", ")}` : "Preparing your alert"}
            size={15} weight={500} color={t.ink2} enSize={12.5} align="center" />
          <Pressable onPress={() => setWithCall((v) => !v)} accessibilityRole="checkbox" accessibilityState={{ checked: withCall }}
            style={{ flexDirection: "row", alignItems: "center", gap: 10, alignSelf: "stretch", marginTop: 16, marginBottom: 6, padding: 12, borderRadius: 16, borderWidth: 1.5, borderColor: withCall ? t.red : t.line, backgroundColor: withCall ? t.redTint : t.surface }}>
            <View style={{ width: 24, height: 24, borderRadius: 7, borderWidth: 2, borderColor: withCall ? t.red : t.line, backgroundColor: withCall ? t.red : "transparent", alignItems: "center", justifyContent: "center" }}>
              {withCall ? <Icon name="check" size={16} color="#fff" strokeWidth={3} /> : null}
            </View>
            <Bi th={`โทร ${num} ทันทีหลังนับถอยหลัง`} en={`Call ${num} right after the countdown`} size={14.5} weight={600} enSize={12} style={{ flex: 1 }} />
          </Pressable>
          <View style={{ flexDirection: "row", gap: 6, alignSelf: "stretch", marginBottom: 16 }}>
            <Icon name="warn" size={14} color={t.amber} />
            <T size={12.5} weight={400} color={t.amber} style={{ flex: 1 }}>{tr("ติ๊กเฉพาะเหตุจริง · การแจ้งเหตุเท็จต่อเจ้าหน้าที่มีความผิดตามกฎหมาย", "Tick only for a real emergency · false reports to officials are a crime")}</T>
          </View>
          <View style={{ flexDirection: "row", gap: 10, width: "100%" }}>
            <Button th="ยกเลิก" en="Cancel" icon="close" onPress={onCancel} style={{ flex: 1 }} />
            <Button th="ส่งเลย" en="Send now" icon="send" variant="red" onPress={() => onGo(withCall)} style={{ flex: 1 }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

type Photo = { uri: string; base64?: string | null };

export function AlertScreen({ id, callAgency = false, onBack, onGuide, onNearby, onContacts }: {
  id: string; callAgency?: boolean; onBack: () => void; onGuide: (id: string) => void; onNearby: (k: NearbyKindId | null) => void; onContacts: () => void;
}) {
  const t = useTheme();
  const { contacts, card, pairCode, pairSecret, track } = useStore();
  const { t: tr, tt, msgLang } = useT();
  const c = byId(id);
  const [fix, setFix] = useState<Fix | null>(null);
  const [locState, setLocState] = useState<"wait" | "ok" | "fail">("wait");
  const [place, setPlace] = useState("");
  const [note, setNote] = useState("");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [camDone, setCamDone] = useState(!c.camera);
  const [auto, setAuto] = useState<"idle" | "sending" | "sent" | "fail">("idle");
  const [autoCount, setAutoCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [tracking, setTracking] = useState(track);
  const [liveAt, setLiveAt] = useState<number | null>(null);
  const [fixes, setFixes] = useState(0);
  const started = useMemo(() => new Date().toLocaleTimeString(msgLang === "en" ? "en-GB" : "th-TH", { hour: "2-digit", minute: "2-digit" }), [msgLang]);

  const msg = useMemo(() => buildMessage({ cat: c, lang: msgLang, fix, place, note, card, photos: photos.length, callAgency, liveAt: tracking ? liveAt : null }), [c, msgLang, fix, place, note, card, photos.length, callAgency, tracking, liveAt]);

  const takePhoto = async () => {
    try {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (perm.granted) {
        const r = await ImagePicker.launchCameraAsync({ mediaTypes: ["images"], quality: 0.6, base64: !!ALERT_SERVER });
        if (!r.canceled && r.assets?.[0]) setPhotos((p) => [...p, { uri: r.assets[0].uri, base64: r.assets[0].base64 }]);
      }
    } catch {
      // camera unavailable (e.g. simulator)
    }
    setCamDone(true);
  };

  useEffect(() => {
    getFix().then((f) => { setFix(f); setLocState(f ? "ok" : "fail"); });
    if (callAgency) call(c.lines[0].number);
    if (c.camera) takePhoto();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Live GPS tracking while this screen is open (foreground only)
  useEffect(() => {
    if (!tracking) return;
    let sub: Location.LocationSubscription | null = null;
    let alive = true;
    (async () => {
      const perm = await Location.requestForegroundPermissionsAsync().catch(() => null);
      if (!alive || perm?.status !== "granted") return;
      sub = await Location.watchPositionAsync({ accuracy: Location.Accuracy.High, timeInterval: 10_000, distanceInterval: 10 }, (p) => {
        setFix((f) => ({ lat: p.coords.latitude, lng: p.coords.longitude, accuracy: p.coords.accuracy ?? null, address: f?.address ?? null }));
        setLocState("ok"); setLiveAt(Date.now()); setFixes((n) => n + 1);
      }).catch(() => null);
      if (!alive) sub?.remove();
    })();
    return () => { alive = false; sub?.remove(); };
  }, [tracking]);

  // With the LINE Official Account server: send a location update every 5 minutes while tracking
  const lastSent = useRef<{ lat: number; lng: number } | null>(null);
  useEffect(() => {
    if (!ALERT_SERVER || !tracking || auto !== "sent") return;
    const timer = setInterval(() => {
      if (!fix) return;
      const prev = lastSent.current;
      if (prev && Math.abs(prev.lat - fix.lat) < 0.0005 && Math.abs(prev.lng - fix.lng) < 0.0005) return; // moved < ~50 m
      lastSent.current = { lat: fix.lat, lng: fix.lng };
      const text = (msgLang === "en" ? "📍 Latest location " : "📍 ตำแหน่งล่าสุด ") + new Date().toLocaleTimeString(msgLang === "en" ? "en-GB" : "th-TH", { hour: "2-digit", minute: "2-digit" }) + "\n— Help24";
      sendAuto(pairCode, pairSecret, text, fix.lat, fix.lng, null).catch(() => {});
    }, 5 * 60_000);
    return () => clearInterval(timer);
  }, [tracking, auto, fix, pairCode, pairSecret, msgLang]);

  // Automatic LINE alert (only when the Help24 LINE Official Account server is configured)
  useEffect(() => {
    if (!ALERT_SERVER || auto !== "idle" || locState === "wait" || !camDone) return;
    setAuto("sending");
    sendAuto(pairCode, pairSecret, msg, fix?.lat, fix?.lng, photos[0]?.base64)
      .then((r) => { setAuto(r.ok ? "sent" : "fail"); setAutoCount(r.sent); })
      .catch(() => setAuto("fail"));
  }, [auto, locState, camDone, pairCode, pairSecret, msg, fix, photos]);

  const sendSms = async () => {
    const nums = phonesOf(contacts);
    const ok = await SMS.isAvailableAsync().catch(() => false);
    if (ok) {
      await SMS.sendSMSAsync(nums, msg, photos.length ? { attachments: photos.map((p, i) => ({ uri: p.uri, mimeType: "image/jpeg", filename: `help24-${i + 1}.jpg` })) } : undefined).catch(() => {});
    } else {
      open(`sms:${nums.join(",")}?&body=${encodeURIComponent(msg)}`);
    }
  };
  const copyMsg = async () => { await Clipboard.setStringAsync(msg).catch(() => {}); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 56 }} keyboardShouldPersistTaps="handled">
      <PageHeader tone="red" onBack={onBack} backTh="กลับหน้าแรก" backEn="Back" icon={c.icon} iconColor="#fff" th={c.th} en={c.en}
        sub={`${tr("แจ้งเหตุเวลา", "Started")} ${started}`}
        chips={[
          { label: tr("พิกัด", "Location"), icon: "pin", done: locState === "ok" },
          ...(c.camera ? [{ label: tr("รูปถ่าย", "Photos"), icon: "camera" as const, done: photos.length > 0 }] : []),
          { label: "LINE", icon: "send", done: shared || auto === "sent" },
          { label: callAgency ? `${tr("โทร", "Called")} ${c.lines[0].number}` : `${tr("ยังไม่โทร", "Not calling")} ${c.lines[0].number}`, icon: "phone", done: callAgency ? true : false },
        ]} />

      <SectionTitle n={1} th="โทรหน่วยงาน" en="Call for help" />
      {c.lines.slice(0, 2).map((l, i) => (
        <Pressable key={l.number} onPress={() => call(l.number)} accessibilityRole="button" accessibilityLabel={`${tr("โทร", "Call")} ${l.number}`}
          style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: 16, backgroundColor: i ? t.surface : t.red, borderWidth: i ? 2 : 0, borderColor: t.red, borderRadius: 22, paddingVertical: 16, paddingHorizontal: 18, marginTop: i ? 10 : 0, opacity: pressed ? 0.88 : 1, ...(i ? {} : { shadowColor: t.red, shadowOpacity: 0.4, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 6 }) })}>
          <T size={40} weight={700} display thai={false} color={i ? t.red : "#fff"} style={{ lineHeight: 46 }}>{l.number}</T>
          <Bi th={l.th} en={l.en} size={15} weight={600} color={i ? t.ink : "#fff"} enColor={i ? t.muted : "rgba(255,255,255,0.85)"} enSize={12.5} style={{ flex: 1 }} />
          <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: i ? t.redTint : "rgba(255,255,255,0.18)", alignItems: "center", justifyContent: "center" }}>
            <Icon name="phone" size={26} color={i ? t.red : "#fff"} />
          </View>
        </Pressable>
      ))}

      <SectionTitle n={2} th="ตำแหน่ง" en="Location" />
      <Card>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 10 }}>
          <View style={{ flex: 1 }}>
            <Bi th="ติดตามพิกัดต่อเนื่อง" en="Live GPS tracking" size={15} weight={600} enSize={12} />
            <T size={12} weight={400} color={t.muted}>{tracking ? tr("อัปเดตตำแหน่งอัตโนมัติขณะเปิดหน้านี้", "Keeps updating while this screen is open") : tr("ใช้พิกัดครั้งเดียว", "Uses one location fix")}</T>
          </View>
          <Switch value={tracking} onValueChange={setTracking} trackColor={{ true: t.green, false: t.line }} thumbColor="#fff" accessibilityLabel={tr("ติดตามพิกัดต่อเนื่อง", "Live GPS tracking")} />
        </View>
        {locState === "wait" ? <Status>{tr("กำลังหาพิกัด GPS...", "Getting GPS location...")}</Status>
          : locState === "ok" && fix ? <Status kind="ok">{tracking && liveAt ? tr("กำลังติดตามพิกัด", "Tracking live") : tr("ได้พิกัดแล้ว", "Location found")}{fix.accuracy ? ` (±${Math.round(fix.accuracy)} m)` : ""}{tracking && liveAt ? ` · ${tr("อัปเดต", "updated")} ${new Date(liveAt).toLocaleTimeString(msgLang === "en" ? "en-GB" : "th-TH")} · ${fixes} ${tr("ครั้ง", "fixes")}` : ""}{fix.address ? `\n${fix.address}` : ""}</Status>
          : <Status kind="warn">{tr("หาพิกัดไม่ได้ — เปิด GPS/อนุญาตตำแหน่งในตั้งค่า หรือพิมพ์จุดสังเกตด้านล่าง", "No GPS — turn on location in Settings, or type a landmark below")}</Status>}
        {locState === "ok" && fix ? (
          <Pressable onPress={() => open(`https://www.google.com/maps/search/?api=1&query=${fix.lat},${fix.lng}`)} accessibilityRole="link" accessibilityLabel={tr("เปิดแผนที่", "Open map")}
            style={{ height: 110, borderRadius: 14, marginTop: 10, overflow: "hidden", backgroundColor: "#E6EBFB", alignItems: "center", justifyContent: "center" }}>
            {[[-20, 38, 440, 13, "-7deg"], [-20, 80, 440, 9, "4deg"], [90, -20, 12, 160, "12deg"], [250, -20, 9, 160, "-6deg"]].map(([x, y, w, h, r], k) => (
              <View key={k} style={{ position: "absolute", left: x as number, top: y as number, width: w as number, height: h as number, borderRadius: 4, backgroundColor: "rgba(255,255,255,0.85)", transform: [{ rotate: r as string }] }} />
            ))}
            <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: t.red, alignItems: "center", justifyContent: "center" }}><Icon name="pin" size={22} color="#fff" /></View>
            <View style={{ position: "absolute", right: 10, bottom: 8, backgroundColor: "rgba(255,255,255,0.88)", borderRadius: 999, paddingHorizontal: 9, paddingVertical: 2 }}>
              <T size={12} weight={600} color={t.brand}>{tr("เปิดแผนที่", "Open map")}</T>
            </View>
          </Pressable>
        ) : null}
        {locState === "fail" ? <Button th="ลองหาพิกัดอีกครั้ง" en="Try again" icon="refresh" small onPress={() => { setLocState("wait"); getFix().then((f) => { setFix(f); setLocState(f ? "ok" : "fail"); }); }} style={{ marginTop: 10, alignSelf: "flex-start" }} /> : null}
        <Field th="จุดสังเกต" en="Landmark" value={place} onChangeText={setPlace} placeholder={tt("เช่น หน้าเซเว่น ซอย 5", "e.g. near 7-Eleven, Soi 5")} />
        <Field th="รายละเอียดเพิ่ม (ไม่บังคับ)" en="More details (optional)" value={note} onChangeText={setNote} placeholder={tt("เช่น คนร้าย 2 คน ใส่เสื้อดำ", "e.g. 2 people, black shirts")} />
      </Card>

      {c.camera ? (
        <>
          <SectionTitle n={3} th="รูปถ่ายหลักฐาน" en="Photos" />
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
            {photos.map((p) => <Image key={p.uri} source={{ uri: p.uri }} style={{ width: 100, height: 100, borderRadius: 16 }} />)}
            <Pressable onPress={takePhoto} accessibilityRole="button" accessibilityLabel={tr("ถ่ายรูป", "Take photo")}
              style={{ width: 100, height: 100, borderRadius: 16, borderWidth: 1.5, borderStyle: "dashed", borderColor: t.line, backgroundColor: t.surface, alignItems: "center", justifyContent: "center", gap: 2 }}>
              <Icon name={photos.length ? "plus" : "camera"} size={24} color={t.brand} />
              <T size={13} weight={600} color={t.brand}>{tr(photos.length ? "ถ่ายเพิ่ม" : "ถ่ายรูป", photos.length ? "Add" : "Camera")}</T>
            </Pressable>
          </View>
          <T size={13} weight={400} color={t.muted} style={{ marginTop: 8 }}>
            {tr("ถ้าอันตราย ข้ามขั้นนี้ได้เลย · SMS จะแนบรูปให้ ส่วน LINE ต้องแนบรูปเองในแชต", "Skip if unsafe · SMS attaches photos; in LINE attach them in the chat")}
          </T>
        </>
      ) : null}

      <SectionTitle n={c.camera ? 4 : 3} th="แจ้งผู้ติดต่อ" en="Notify contacts" />
      <Card style={{ gap: 10 }}>
        {ALERT_SERVER ? (
          auto === "sent" ? <Status kind="ok">{tr(`ส่งเข้า LINE อัตโนมัติแล้ว (${autoCount} คน)`, `Sent to LINE automatically (${autoCount})`)}</Status>
            : auto === "fail" ? <Status kind="warn">{tr("ส่ง LINE อัตโนมัติไม่สำเร็จ — ใช้ปุ่มด้านล่างแทน", "Auto LINE failed — use the buttons below")}</Status>
              : <Status>{tr("กำลังส่ง LINE อัตโนมัติ...", "Sending to LINE...")}</Status>
        ) : null}
        <View style={{ backgroundColor: t.paper, borderRadius: 14, padding: 13 }}>
          <T size={14.5} weight={400} selectable>{msg}</T>
        </View>
        {tracking && fix && fixes > 1 ? (
          <Button th="ส่งพิกัดล่าสุดทาง LINE" en="Send latest location via LINE" icon="pin"
            onPress={() => open(lineShareUrl((msgLang === "en" ? "📍 Latest location " : "📍 ตำแหน่งล่าสุด ") + new Date().toLocaleTimeString(msgLang === "en" ? "en-GB" : "th-TH", { hour: "2-digit", minute: "2-digit" }) + `\nhttps://maps.google.com/?q=${fix.lat.toFixed(6)},${fix.lng.toFixed(6)}\n— Help24`))} />
        ) : null}
        <Button th="ส่งทาง LINE (เลือกแชตแล้วกดส่ง)" en="Send via LINE (pick a chat, tap send)" variant="line" icon="send" onPress={() => { setShared(true); open(lineShareUrl(msg)); }} />
        {phonesOf(contacts).length ? <Button th={`SMS ถึงผู้ติดต่อทั้งหมด (${phonesOf(contacts).length})`} en={`SMS all contacts (${phonesOf(contacts).length})`} icon="message" onPress={sendSms} /> : null}
        <Button th={copied ? "คัดลอกแล้ว" : "คัดลอกข้อความ"} en={copied ? "Copied" : "Copy message"} icon={copied ? "check" : "copy"} onPress={copyMsg} />
        {contacts.length ? contacts.map((x) => (
          <View key={x.id} style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: t.line }}>
            <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: t.sun, alignItems: "center", justifyContent: "center" }}>
              <T size={17} weight={700} display color={t.brand}>{initial(x.name)}</T>
            </View>
            <View style={{ flex: 1 }}>
              <T size={15.5} weight={600}>{x.name}{x.relation ? `  ·  ${x.relation}` : ""}</T>
              {x.phone ? <T size={13.5} weight={400} color={t.muted} thai={false}>{x.phone}</T> : null}
            </View>
            {x.lineId ? <RoundButton icon="message" bg={t.line_green} color="#fff" label={`LINE ${x.name}`} onPress={() => open(lineChatUrl(x.lineId))} /> : null}
            {x.phone ? <RoundButton icon="phone" bg={t.sunTint} color={t.brand} label={`${tr("โทร", "Call")} ${x.name}`} onPress={() => call(x.phone)} /> : null}
          </View>
        )) : (
          <Pressable onPress={onContacts} style={{ flexDirection: "row", alignItems: "center", gap: 10, backgroundColor: t.amberTint, borderRadius: 14, padding: 12 }}>
            <Icon name="warn" size={20} color={t.amber} />
            <Bi th="เพิ่มผู้ติดต่อฉุกเฉินเพื่อส่งได้เร็วขึ้น" en="Add emergency contacts for faster alerts" size={14.5} weight={600} enSize={12} color={t.amber} enColor={t.amber} style={{ flex: 1 }} />
          </Pressable>
        )}
      </Card>

      <SectionTitle th="ทำทันที" en="Do now" />
      <Card accent={t.green}>
        {c.doNow.map((d, i) => (
          <View key={i} style={{ flexDirection: "row", gap: 12, paddingVertical: 9, borderTopWidth: i ? 1 : 0, borderTopColor: t.line }}>
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: t.green, alignItems: "center", justifyContent: "center", marginTop: 2 }}>
              <T size={14} weight={700} display thai={false} color="#fff">{i + 1}</T>
            </View>
            <Bi th={d.th} en={d.en} size={15.5} weight={500} style={{ flex: 1 }} />
          </View>
        ))}
      </Card>
      <View style={{ gap: 10, marginTop: 12 }}>
        <Button th="หาหน่วยงานใกล้ที่สุด" en="Find the nearest help" icon="pin" onPress={() => onNearby(c.nearbyKind)} />
        <Button th="ดูคู่มือฉบับเต็ม" en="Full guide" icon="book" onPress={() => onGuide(c.id)} />
      </View>
    </ScrollView>
  );
}
