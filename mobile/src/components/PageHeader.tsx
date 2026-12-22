import React from "react";
import { Pressable, View } from "react-native";
import { useStore } from "../store";
import { useTheme } from "../theme";
import { Icon, IconName } from "./Icon";
import { Bi, T } from "./Text";

/** Colour that continues the app header into the top of a screen (Figma: "Header" block, rounded bottom 32). */
export type Tone = "sun" | "red" | string;

export function toneColors(tone: Tone, t: ReturnType<typeof useTheme>) {
  if (tone === "red") return { bg: t.red, ink: "#FFFFFF", sub: "rgba(255,255,255,0.85)", chip: "rgba(255,255,255,0.2)", backBg: "rgba(255,255,255,0.18)", iconBg: "rgba(255,255,255,0.18)" };
  if (tone === "sun") return { bg: t.sun, ink: t.onSun, sub: "#3A4675", chip: "rgba(255,255,255,0.6)", backBg: "rgba(255,255,255,0.7)", iconBg: "rgba(255,255,255,0.65)" };
  return { bg: tone, ink: "#1E2A5E", sub: "#3A4675", chip: "rgba(255,255,255,0.6)", backBg: "rgba(255,255,255,0.7)", iconBg: "rgba(255,255,255,0.65)" };
}

type Chip = { label: string; icon: IconName; done?: boolean };

export function PageHeader({
  tone = "sun", th, en, sub, onBack, backTh, backEn, icon, iconColor, big, chips,
}: {
  tone?: Tone; th: string; en: string; sub?: string; onBack?: () => void; backTh?: string; backEn?: string;
  icon?: string; iconColor?: string; big?: boolean; chips?: Chip[];
}) {
  const t = useTheme();
  const { lang } = useStore();
  const c = toneColors(tone, t);
  return (
    <View style={{ backgroundColor: c.bg, marginHorizontal: -16, marginTop: -16, marginBottom: 18, paddingHorizontal: 20, paddingTop: 4, paddingBottom: 24, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
      {onBack ? (
        <Pressable onPress={onBack} accessibilityRole="button" style={{ flexDirection: "row", alignItems: "center", gap: 10, alignSelf: "flex-start", marginBottom: 12 }}>
          <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c.backBg, alignItems: "center", justifyContent: "center" }}>
            <Icon name="back" size={22} color={c.ink} />
          </View>
          <T size={13.5} weight={600} color={c.ink} style={{ opacity: 0.9 }}>{lang === "en" ? backEn : backTh}</T>
        </Pressable>
      ) : null}
      <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
        {icon ? (
          <View style={{ width: 62, height: 62, borderRadius: 19, backgroundColor: c.iconBg, alignItems: "center", justifyContent: "center" }}>
            <Icon d={icon} size={36} color={iconColor ?? c.ink} />
          </View>
        ) : null}
        <View style={{ flex: 1 }}>
          <Bi th={th} en={en} size={big ? 30 : 23} weight={700} display color={c.ink} enColor={c.sub} enSize={13.5} />
          {sub ? <T size={12.5} weight={400} color={c.sub}>{sub}</T> : null}
        </View>
      </View>
      {chips?.length ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 14 }}>
          {chips.map((ch) => (
            <View key={ch.label} style={{ flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: c.chip, borderRadius: 999, paddingVertical: 4, paddingLeft: 9, paddingRight: 11, opacity: ch.done === false ? 0.6 : 1 }}>
              <Icon name={ch.done ? "check" : ch.icon} size={14} color={c.ink} />
              <T size={12.5} weight={600} color={c.ink}>{ch.label}</T>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

/** Figma "Section" title: Thai heading with the English label beside it. */
export function SectionTitle({ n, th, en }: { n?: number; th: string; en: string }) {
  const t = useTheme();
  const { lang } = useStore();
  return (
    <View style={{ flexDirection: "row", alignItems: "baseline", flexWrap: "wrap", gap: 8, marginTop: 22, marginBottom: 10 }}>
      <T size={18} weight={700} display thai={lang !== "en"}>{(n ? `${n}. ` : "") + (lang === "en" ? en : th)}</T>
      {lang === "both" ? <T size={12.5} weight={400} thai={false} color={t.muted}>{en}</T> : null}
    </View>
  );
}

/** Round action button used in rows (LINE / call / copy). */
export function RoundButton({ icon, bg, color, onPress, label, size = 44 }: { icon: IconName; bg: string; color: string; onPress: () => void; label: string; size?: number }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label}
      style={({ pressed }) => ({ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: "center", justifyContent: "center", opacity: pressed ? 0.8 : 1 })}>
      <Icon name={icon} size={size > 40 ? 20 : 16} color={color} />
    </Pressable>
  );
}

/** Soft warm shadow from the Figma "Shadow/Card" effect style. */
export const cardShadow = { shadowColor: "#8C6B1A", shadowOpacity: 0.1, shadowRadius: 14, shadowOffset: { width: 0, height: 4 }, elevation: 2 } as const;
