import type { ChartConfig } from "@solidui/charts/composed-chart";

/** Revenue per month, beside the target and the forecast for it. */
export const MONTHLY_REVENUE = [
  { month: "January", revenue: 342, target: 400, forecast: 380 },
  { month: "February", revenue: 876, target: 700, forecast: 720 },
  { month: "March", revenue: 512, target: 550, forecast: 540 },
  { month: "April", revenue: 629, target: 600, forecast: 610 },
  { month: "May", revenue: 458, target: 500, forecast: 520 },
  { month: "June", revenue: 781, target: 720, forecast: 740 },
  { month: "July", revenue: 394, target: 450, forecast: 470 },
  { month: "August", revenue: 925, target: 800, forecast: 830 },
];

export const REVENUE_CONFIG: ChartConfig = {
  revenue: { label: "Revenue", colors: { light: ["#047857"], dark: ["#10b981"] } },
  target: { label: "Target", colors: { light: ["#be123c"], dark: ["#f43f5e"] } },
  forecast: { label: "Forecast", colors: { light: ["#7c3aed"], dark: ["#a78bfa"] } },
};
