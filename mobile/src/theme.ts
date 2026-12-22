import { useColorScheme } from "react-native";

// Warm sunshine palette: golden yellow header, cream page, deep navy text and active states.
// Emergency red stays reserved for alert and call buttons.
const light = {
  paper: "#FFF6E3", surface: "#FFFFFF", ink: "#1E2A5E", ink2: "#3A4675", muted: "#666C85", line: "#F1DFBA",
  sun: "#FFC845", sunDeep: "#FFAE3B", sunTint: "#FFE9B0", onSun: "#1E2A5E",
  brand: "#22307A", brandTint: "#E6E9F8",
  red: "#E0313E", redDark: "#B01E2A", redTint: "#FDE5E3",
  navy: "#22307A", orange: "#EE8A1A", green: "#16875A", greenTint: "#E3F4EA",
  amber: "#8A4B00", amberTint: "#FFEFC9", blue: "#2347B8", line_green: "#06C755",
};
const dark: typeof light = {
  ...light,
  paper: "#111836", surface: "#1B2550", ink: "#FFF4DE", ink2: "#E4DCC8", muted: "#B3B6CB", line: "#2E3A6E",
  sun: "#FFC845", sunDeep: "#FFAE3B", sunTint: "#3A3423", onSun: "#1E2A5E",
  brand: "#FFC845", brandTint: "#3A3423",
  redTint: "#3E1820", greenTint: "#12302A", amberTint: "#3A2C12", amber: "#FFCB6B", green: "#5AD39C", blue: "#93B0FF",
};
export type Theme = typeof light;
export function useTheme(): Theme {
  return useColorScheme() === "dark" ? dark : light;
}

/** Font family names registered in App.tsx */
// One family, Prompt: loopless, rounded and wide. Headings and numbers use the heavier cuts.
export const F = {
  display: { 500: "Prompt_600SemiBold", 600: "Prompt_700Bold", 700: "Prompt_800ExtraBold" },
  body: { 400: "Prompt_400Regular", 500: "Prompt_500Medium", 600: "Prompt_600SemiBold", 700: "Prompt_700Bold" },
} as const;

export const RADIUS = { sm: 12, md: 16, lg: 20, xl: 26 };
