import type {
  OnceUIDataStyleConfig,
  OnceUIStyleConfig,
} from "@once-ui-system/core";

export const style: OnceUIStyleConfig = {
  theme: "light",
  defaultTheme: "light",
  neutral: "mint",
  brand: "custom",
  brandSeed: "#6B1D4A", // piel de berenjena
  accent: "orange",
  solid: "color",
  solidStyle: "flat",
  border: "playful",
  surface: "filled",
  transition: "all",
  scaling: "100",
  pageBackground: "#F3F7EA",
  surfaceBackground: "#FFFFFF",
};

export const dataStyle: OnceUIDataStyleConfig = {
  variant: "flat",
  mode: "categorical",
  height: 24,
  axis: { stroke: "var(--neutral-alpha-weak)" },
  tick: {
    fill: "var(--neutral-on-background-weak)",
    fontSize: 12,
    line: false,
  },
};
