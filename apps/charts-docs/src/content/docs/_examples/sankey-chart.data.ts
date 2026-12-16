import type { ChartConfig, SankeyData } from "@solidui/charts/sankey-chart";

/**
 * Where visitors come from and where they end up. A link's `source` and
 * `target` are positions in `nodes`.
 */
export const FUNNEL: SankeyData = {
  nodes: [
    { name: "direct" },
    { name: "search" },
    { name: "social" },
    { name: "landing" },
    { name: "pricing" },
    { name: "signup" },
    { name: "churn" },
  ],
  links: [
    { source: 0, target: 3, value: 120 },
    { source: 1, target: 3, value: 200 },
    { source: 2, target: 3, value: 80 },
    { source: 3, target: 4, value: 260 },
    { source: 3, target: 6, value: 140 },
    { source: 4, target: 5, value: 180 },
    { source: 4, target: 6, value: 80 },
  ],
};

/**
 * The same funnel, except everyone who leaves does so from the landing page.
 * Churn then has no link holding it to the last column.
 */
export const EARLY_CHURN: SankeyData = {
  nodes: FUNNEL.nodes,
  links: [
    { source: 0, target: 3, value: 120 },
    { source: 1, target: 3, value: 200 },
    { source: 2, target: 3, value: 80 },
    { source: 3, target: 4, value: 260 },
    { source: 3, target: 6, value: 140 },
    { source: 4, target: 5, value: 260 },
  ],
};

/** Keyed by node name. */
export const FUNNEL_CONFIG: ChartConfig = {
  direct: { label: "Direct", colors: { light: ["#047857"], dark: ["#10b981"] } },
  search: { label: "Search", colors: { light: ["#0369a1"], dark: ["#38bdf8"] } },
  social: { label: "Social", colors: { light: ["#7c3aed"], dark: ["#a78bfa"] } },
  landing: { label: "Landing", colors: { light: ["#a16207"], dark: ["#fbbf24"] } },
  pricing: { label: "Pricing", colors: { light: ["#0f766e"], dark: ["#2dd4bf"] } },
  signup: { label: "Signup", colors: { light: ["#15803d"], dark: ["#4ade80"] } },
  churn: { label: "Churn", colors: { light: ["#be123c"], dark: ["#f43f5e"] } },
};
