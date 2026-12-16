import type { ChartConfig } from "@solidui/charts/bar-chart";

/** Visits per month, split by device. */
export const MONTHLY = [
  { month: "January", desktop: 342, mobile: 245, tablet: 120 },
  { month: "February", desktop: 876, mobile: 654, tablet: 210 },
  { month: "March", desktop: 512, mobile: 387, tablet: 160 },
  { month: "April", desktop: 629, mobile: 521, tablet: 190 },
  { month: "May", desktop: 458, mobile: 412, tablet: 140 },
  { month: "June", desktop: 781, mobile: 598, tablet: 230 },
  { month: "July", desktop: 394, mobile: 312, tablet: 130 },
  { month: "August", desktop: 925, mobile: 743, tablet: 260 },
];

export const DEVICE_CONFIG: ChartConfig = {
  desktop: { label: "Desktop", colors: { light: ["#047857"], dark: ["#10b981"] } },
  mobile: { label: "Mobile", colors: { light: ["#be123c"], dark: ["#f43f5e"] } },
  tablet: { label: "Tablet", colors: { light: ["#7c3aed"], dark: ["#a78bfa"] } },
};
