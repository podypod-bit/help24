import React from "react";
import { Text, TextProps, TextStyle, View, ViewStyle } from "react-native";
import { useStore } from "../store";
import { F, useTheme } from "../theme";

/**
 * Thai text is drawn 12% larger than the size you pass, so it stays clearly
 * readable next to the smaller English line. Change this one number to scale all Thai text.
 */
export const FONT_SCALE = 1.12;

type Weight = 400 | 500 | 600 | 700;

type TProps = TextProps & {
  size?: number;
  weight?: Weight;
  display?: boolean; // heavier Prompt cut for headings and numbers
  color?: string;
  align?: TextStyle["textAlign"];
  thai?: boolean; // apply FONT_SCALE
};

export function T({ size = 16, weight = 500, display, color, align, thai = true, style, ...rest }: TProps) {
  const theme = useTheme();
  const fam = display ? F.display[(weight < 500 ? 500 : weight) as 500 | 600 | 700] : F.body[weight];
  const fs = Math.round(size * (thai ? FONT_SCALE : 1) * 10) / 10;
  return (
    <Text
      allowFontScaling
      maxFontSizeMultiplier={1.4}
      {...rest}
      style={[{ fontFamily: fam, fontSize: fs, lineHeight: Math.round(fs * (display ? 1.4 : 1.55)), color: color ?? theme.ink, textAlign: align }, style]}
    />
  );
}

type BiProps = {
  th: string;
  en: string;
  size?: number;
  weight?: Weight;
  display?: boolean;
  color?: string;
  enColor?: string;
  enSize?: number;
  align?: TextStyle["textAlign"];
  style?: ViewStyle;
  numberOfLines?: number;
};

/** Thai on top (large), English below (small, muted). Follows the language mode. */
export function Bi({ th, en, size = 16, weight = 600, display, color, enColor, enSize = 13, align, style, numberOfLines }: BiProps) {
  const { lang } = useStore();
  const theme = useTheme();
  if (lang === "th") return <T size={size} weight={weight} display={display} color={color} align={align} style={style} numberOfLines={numberOfLines}>{th}</T>;
  if (lang === "en")
    return <T size={size} weight={weight} display={display} color={color} align={align} style={style} thai={false} numberOfLines={numberOfLines}>{en}</T>;
  return (
    <View style={style}>
      <T size={size} weight={weight} display={display} color={color} align={align} numberOfLines={numberOfLines}>{th}</T>
      <T size={enSize} weight={400} thai={false} color={enColor ?? theme.muted} align={align} numberOfLines={numberOfLines}>{en}</T>
    </View>
  );
}

/** First letter for an avatar; skips Thai leading vowels (เ แ โ ใ ไ) so "แม่" shows "ม". */
export const initial = (name: string) => (name.replace(/^[เแโใไ]+/, "").trim()[0] || "?").toUpperCase();
