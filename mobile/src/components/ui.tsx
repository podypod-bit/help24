import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, TextInput, TextInputProps, View, ViewStyle } from "react-native";
import { useStore } from "../store";
import { F, RADIUS, useTheme } from "../theme";
import { Icon, IconName } from "./Icon";
import { Bi, T } from "./Text";
import { PageHeader, SectionTitle, cardShadow } from "./PageHeader";

export function Card({ children, style, accent }: { children: React.ReactNode; style?: ViewStyle; accent?: string }) {
  const th = useTheme();
  return (
    <View
      style={[
        { backgroundColor: th.surface, borderColor: th.line, borderWidth: 1, borderRadius: 20, padding: 16, ...cardShadow },
        accent ? { borderLeftWidth: 5, borderLeftColor: accent } : null,
        style,
      ]}
    >
      {children}
    </View>
  );
}

/** Screen title: the yellow page header from the Figma design. */
export function Title({ th, en }: { th: string; en: string }) {
  return <PageHeader tone="sun" big th={th} en={en} />;
}

export function Section({ th, en }: { th: string; en: string }) {
  return <SectionTitle th={th} en={en} />;
}

type Variant = "red" | "dark" | "soft" | "line" | "sun";
export function Button({
  th, en, icon, variant = "soft", onPress, small, disabled, loading, style, accessibilityLabel,
}: {
  th: string; en: string; icon?: IconName; variant?: Variant; onPress?: () => void; small?: boolean;
  disabled?: boolean; loading?: boolean; style?: ViewStyle; accessibilityLabel?: string;
}) {
  const t = useTheme();
  const { lang } = useStore();
  const bg = { red: t.red, dark: t.ink, soft: t.surface, line: t.line_green, sun: t.sun }[variant];
  const fg = variant === "soft" ? t.ink : variant === "sun" ? t.brand : variant === "dark" ? t.surface : "#fff";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? (lang === "en" ? en : th)}
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.btn,
        small ? styles.btnSm : null,
        { backgroundColor: bg, opacity: disabled ? 0.5 : pressed ? 0.85 : 1 },
        variant === "soft" ? { borderWidth: 1.5, borderColor: t.line } : null,
        style,
      ]}
    >
      {loading ? <ActivityIndicator color={fg} /> : icon ? <Icon name={icon} size={small ? 20 : 24} color={fg} /> : null}
      {small || lang !== "both" ? (
        <T size={small ? 15 : 16.5} weight={600} color={fg} thai={lang !== "en"}>{lang === "en" ? en : th}</T>
      ) : (
        <View style={{ alignItems: "center" }}>
          <T size={16.5} weight={600} color={fg} align="center">{th}</T>
          <T size={12.5} weight={400} thai={false} color={fg} style={{ opacity: 0.85 }} align="center">{en}</T>
        </View>
      )}
    </Pressable>
  );
}

export function Field({ th, en, ...props }: TextInputProps & { th: string; en: string }) {
  const t = useTheme();
  const [focus, setFocus] = React.useState(false);
  return (
    <View style={{ marginTop: 12 }}>
      <Bi th={th} en={en} size={14.5} weight={600} enSize={12} style={{ marginBottom: 5 }} />
      <TextInput
        placeholderTextColor={t.muted}
        {...props}
        onFocus={(e) => { setFocus(true); props.onFocus?.(e); }}
        onBlur={(e) => { setFocus(false); props.onBlur?.(e); }}
        style={[
          { borderWidth: 1.5, borderColor: focus ? t.brand : t.line, borderRadius: 13, paddingHorizontal: 13, paddingVertical: 11, fontSize: 17, fontFamily: F.body[500], color: t.ink, backgroundColor: t.surface },
          props.style,
        ]}
      />
    </View>
  );
}

export function Status({ kind = "info", children }: { kind?: "ok" | "warn" | "info"; children: React.ReactNode }) {
  const t = useTheme();
  const bg = kind === "ok" ? t.greenTint : kind === "warn" ? t.amberTint : t.paper;
  const fg = kind === "ok" ? t.green : kind === "warn" ? t.amber : t.ink2;
  return (
    <View style={{ backgroundColor: bg, borderRadius: 13, padding: 12, flexDirection: "row", gap: 8, alignItems: "flex-start" }}>
      <Icon name={kind === "ok" ? "check" : kind === "warn" ? "warn" : "pin"} size={18} color={fg} />
      <T size={14.5} weight={500} color={fg} style={{ flex: 1 }}>{children}</T>
    </View>
  );
}

export const styles = StyleSheet.create({
  btn: { minHeight: 54, borderRadius: 15, paddingHorizontal: 16, paddingVertical: 10, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 },
  btnSm: { minHeight: 42, borderRadius: 12, paddingHorizontal: 13, paddingVertical: 6 },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
});
export { RADIUS };
