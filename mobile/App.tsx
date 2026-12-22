import {
  Prompt_400Regular, Prompt_500Medium, Prompt_600SemiBold, Prompt_700Bold, Prompt_800ExtraBold,
} from "@expo-google-fonts/prompt";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useCallback, useEffect, useState } from "react";
import { BackHandler, Pressable, View } from "react-native";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon, IconName } from "./src/components/Icon";
import { Bi, T } from "./src/components/Text";
import { QUICK_CALLS } from "./src/data/home";
import type { NearbyKindId } from "./src/data/types";
import { call } from "./src/lib/alert";
import { AlertScreen, Countdown } from "./src/screens/AlertScreen";
import { ContactsScreen } from "./src/screens/ContactsScreen";
import { GuideDetail, GuideScreen } from "./src/screens/GuideScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { NearbyScreen } from "./src/screens/NearbyScreen";
import { StoreProvider, useStore } from "./src/store";
import { toneColors } from "./src/components/PageHeader";
import { CATEGORIES } from "./src/data/categories";
import { useTheme } from "./src/theme";

SplashScreen.preventAutoHideAsync().catch(() => {});

type Tab = "home" | "near" | "guide" | "contacts";
const TABS: { id: Tab; icon: IconName; th: string; en: string }[] = [
  { id: "home", icon: "alert", th: "แจ้งเหตุ", en: "Alert" },
  { id: "near", icon: "pin", th: "ใกล้ฉัน", en: "Nearby" },
  { id: "guide", icon: "book", th: "คู่มือ", en: "Guide" },
  { id: "contacts", icon: "users", th: "ผู้ติดต่อ", en: "Contacts" },
];

function Shell() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const { lang, cycleLang, ready } = useStore();
  const [tab, setTab] = useState<Tab>("home");
  const [pending, setPending] = useState<string | null>(null); // countdown before alert
  const [alertId, setAlertId] = useState<string | null>(null);
  const [alertCall, setAlertCall] = useState(false);
  const [guideId, setGuideId] = useState<string | null>(null);
  const [nearKind, setNearKind] = useState<NearbyKindId | null>(null);

  const goTab = useCallback((x: Tab) => { setTab(x); setAlertId(null); setGuideId(null); }, []);
  const openNearby = useCallback((k: NearbyKindId | null) => { setNearKind(k); goTab("near"); }, [goTab]);

  // Android back button closes the open detail first
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      if (alertId) { setAlertId(null); return true; }
      if (guideId) { setGuideId(null); return true; }
      if (tab !== "home") { setTab("home"); return true; }
      return false;
    });
    return () => sub.remove();
  }, [alertId, guideId, tab]);

  if (!ready) return null;
  const tone = alertId ? "red" : tab === "guide" && guideId ? (CATEGORIES.find((c) => c.id === guideId)?.tint ?? "sun") : "sun";
  const tc = toneColors(tone, t);

  let body: React.ReactNode;
  if (alertId) body = <AlertScreen key={alertId} id={alertId} callAgency={alertCall} onBack={() => setAlertId(null)} onGuide={(id) => { setAlertId(null); setGuideId(id); setTab("guide"); }} onNearby={openNearby} onContacts={() => goTab("contacts")} />;
  else if (tab === "guide" && guideId) body = <GuideDetail id={guideId} onBack={() => setGuideId(null)} onAlert={setPending} onNearby={openNearby} />;
  else if (tab === "home") body = <HomeScreen onAlert={setPending} onGuide={(id) => { setGuideId(id); setTab("guide"); }} onContacts={() => goTab("contacts")} />;
  else if (tab === "near") body = <NearbyScreen initialKind={nearKind} />;
  else if (tab === "guide") body = <GuideScreen onOpen={setGuideId} />;
  else body = <ContactsScreen />;

  return (
    <View style={{ flex: 1, backgroundColor: t.paper }}>
      <StatusBar style={alertId ? "light" : "dark"} />
      {/* Header */}
      <View style={{ paddingTop: insets.top + 8, paddingBottom: 12, paddingHorizontal: 16, backgroundColor: tc.bg, borderBottomWidth: 0, flexDirection: "row", alignItems: "center", gap: 11 }}>
        <View style={{ width: 44, height: 44, borderRadius: 13, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center" }}>
          <Icon name="plus" size={27} color={t.red} strokeWidth={3.2} />
        </View>
        <View style={{ flex: 1 }}>
          <T size={22} weight={700} display thai={false} color={tc.ink} style={{ lineHeight: 26 }}>Help24</T>
          <T size={12.5} weight={500} color={tc.ink} numberOfLines={1} style={{ opacity: 0.8 }}>
            {lang === "en" ? "24-hour emergency help" : lang === "th" ? "ช่วยเหลือฉุกเฉิน 24 ชั่วโมง" : "ช่วยเหลือฉุกเฉิน 24 ชม."}
          </T>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Language" onPress={cycleLang} style={{ backgroundColor: "rgba(255,255,255,0.7)", borderRadius: 999, paddingHorizontal: 13, paddingVertical: 6 }}>
          <T size={14} weight={600} thai={false} color={t.onSun}>{lang === "both" ? "ไทย + EN" : lang === "en" ? "EN" : "ไทย"}</T>
        </Pressable>
      </View>

      <View style={{ flex: 1 }}>{body}</View>

      {/* Dock: hotlines always one tap away + tabs */}
      <View style={{ backgroundColor: t.surface, paddingBottom: insets.bottom, borderTopLeftRadius: 26, borderTopRightRadius: 26, marginTop: -26, shadowColor: "#1E2A5E", shadowOpacity: 0.08, shadowRadius: 16, shadowOffset: { width: 0, height: -4 }, elevation: 12 }}>
        <View style={{ flexDirection: "row", gap: 8, paddingHorizontal: 14, paddingTop: 12, paddingBottom: 4 }}>
          {QUICK_CALLS.map((q) => (
            <Pressable key={q.number} accessibilityRole="button" accessibilityLabel={`${q.en} ${q.number}`} onPress={() => call(q.number)}
              style={({ pressed }) => ({ flex: 1, backgroundColor: q.color, borderRadius: 16, alignItems: "center", paddingVertical: 6, opacity: pressed ? 0.85 : 1 })}>
              <T size={24} weight={700} display thai={false} color="#fff" style={{ lineHeight: 28 }}>{q.number}</T>
              <T size={11.5} weight={600} thai={false} color="#fff">{lang === "en" ? q.en : lang === "th" ? q.th : `${q.th} · ${q.en}`}</T>
            </Pressable>
          ))}
        </View>
        <View style={{ flexDirection: "row" }}>
          {TABS.map((x) => {
            const on = (alertId ? "home" : tab) === x.id;
            const c = on ? t.brand : t.muted;
            return (
              <Pressable key={x.id} accessibilityRole="tab" accessibilityState={{ selected: on }} onPress={() => goTab(x.id)} style={{ flex: 1, alignItems: "center", paddingTop: 6, paddingBottom: 8 }}>
                <View style={{ width: 58, height: 34, borderRadius: 999, alignItems: "center", justifyContent: "center", backgroundColor: on ? t.sunTint : "transparent" }}>
                  <Icon name={x.icon} size={26} color={c} />
                </View>
                <Bi th={x.th} en={x.en} size={12.5} weight={600} enSize={10} color={c} enColor={c} align="center" />
              </Pressable>
            );
          })}
        </View>
      </View>

      {pending ? <Countdown id={pending} onCancel={() => setPending(null)} onGo={(withCall) => { setAlertCall(withCall); setAlertId(pending); setPending(null); }} /> : null}
    </View>
  );
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Prompt_400Regular, Prompt_500Medium, Prompt_600SemiBold, Prompt_700Bold, Prompt_800ExtraBold,
  });
  // Never stay blank: open with the system font if the fonts fail or take too long
  const [timedOut, setTimedOut] = useState(false);
  useEffect(() => { const t = setTimeout(() => setTimedOut(true), 4000); return () => clearTimeout(t); }, []);
  const loaded = fontsLoaded || !!fontError || timedOut;
  useEffect(() => { if (loaded) SplashScreen.hideAsync().catch(() => {}); }, [loaded]);
  if (!loaded) return null;
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
