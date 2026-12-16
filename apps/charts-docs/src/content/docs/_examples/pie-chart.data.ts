import type { ChartConfig } from "@solidui/charts/pie-chart";

/** Visitors per browser: one sector per row. */
export const BROWSERS = [
  { browser: "chrome", visitors: 275 },
  { browser: "safari", visitors: 200 },
  { browser: "firefox", visitors: 187 },
  { browser: "edge", visitors: 173 },
  { browser: "other", visitors: 90 },
];

/** Keyed by sector name, the value each row holds at `browser`. */
export const BROWSER_CONFIG: ChartConfig = {
  chrome: { label: "Chrome", colors: { light: ["#047857"], dark: ["#10b981"] } },
  safari: { label: "Safari", colors: { light: ["#be123c"], dark: ["#f43f5e"] } },
  firefox: { label: "Firefox", colors: { light: ["#7c3aed"], dark: ["#a78bfa"] } },
  edge: { label: "Edge", colors: { light: ["#0369a1"], dark: ["#38bdf8"] } },
  other: { label: "Other", colors: { light: ["#a16207"], dark: ["#fbbf24"] } },
};
