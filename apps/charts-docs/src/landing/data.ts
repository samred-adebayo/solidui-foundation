/**
 * The numbers behind the home page: one made-up shop, a year of it, cut eight
 * ways so each chart type has something it is the right chart for.
 */
import type { ChartConfig } from "@solidui/charts/lib/chart-tokens";
import type { SankeyData } from "@solidui/charts/sankey-chart";

/** One colour for both themes: the dashboard sits on its own dark ground. */
const both = (...colors: string[]) => ({ light: colors, dark: colors });

/** The dashboard's palette, tuned for the dark blue stage. */
export const INK = {
  sky: "oklch(0.82 0.11 230)",
  mint: "oklch(0.84 0.12 175)",
  amber: "oklch(0.86 0.14 85)",
  coral: "oklch(0.76 0.15 20)",
  violet: "oklch(0.78 0.12 295)",
  fog: "oklch(0.72 0.05 255)",
};

export const MONTHS = [
  {
    month: "Jan",
    plans: 18,
    orders: 12,
    visitors: 310,
    lastYear: 240,
    signups: 42,
    returning: 35,
  },
  {
    month: "Feb",
    plans: 21,
    orders: 15,
    visitors: 355,
    lastYear: 262,
    signups: 51,
    returning: 40,
  },
  {
    month: "Mar",
    plans: 24,
    orders: 13,
    visitors: 340,
    lastYear: 281,
    signups: 48,
    returning: 44,
  },
  {
    month: "Apr",
    plans: 27,
    orders: 19,
    visitors: 420,
    lastYear: 300,
    signups: 66,
    returning: 52,
  },
  {
    month: "May",
    plans: 31,
    orders: 17,
    visitors: 465,
    lastYear: 318,
    signups: 71,
    returning: 58,
  },
  {
    month: "Jun",
    plans: 34,
    orders: 22,
    visitors: 440,
    lastYear: 345,
    signups: 64,
    returning: 60,
  },
  {
    month: "Jul",
    plans: 38,
    orders: 20,
    visitors: 510,
    lastYear: 352,
    signups: 83,
    returning: 71,
  },
  {
    month: "Aug",
    plans: 41,
    orders: 26,
    visitors: 560,
    lastYear: 371,
    signups: 92,
    returning: 78,
  },
  {
    month: "Sep",
    plans: 45,
    orders: 24,
    visitors: 535,
    lastYear: 398,
    signups: 88,
    returning: 80,
  },
  {
    month: "Oct",
    plans: 49,
    orders: 31,
    visitors: 610,
    lastYear: 420,
    signups: 104,
    returning: 92,
  },
  {
    month: "Nov",
    plans: 54,
    orders: 38,
    visitors: 690,
    lastYear: 452,
    signups: 121,
    returning: 101,
  },
  {
    month: "Dec",
    plans: 58,
    orders: 44,
    visitors: 740,
    lastYear: 470,
    signups: 133,
    returning: 112,
  },
];

export const REVENUE_CONFIG: ChartConfig = {
  plans: { label: "Plans", colors: both(INK.sky) },
  orders: { label: "One-off orders", colors: both(INK.mint) },
};

export const VISITOR_CONFIG: ChartConfig = {
  visitors: { label: "This year", colors: both(INK.amber) },
  lastYear: { label: "Last year", colors: both(INK.fog) },
};

export const SIGNUP_CONFIG: ChartConfig = {
  signups: { label: "New", colors: both(INK.violet) },
  returning: { label: "Returning", colors: both(INK.amber) },
};

export const CHANNELS = [
  { channel: "Search", orders: 412 },
  { channel: "Email", orders: 318 },
  { channel: "Social", orders: 264 },
  { channel: "Direct", orders: 221 },
  { channel: "Partners", orders: 137 },
];

export const CHANNEL_CONFIG: ChartConfig = {
  orders: { label: "Orders", colors: both(INK.mint) },
};

export const GOALS = [
  { region: "north", done: 86 },
  { region: "south", done: 64 },
  { region: "west", done: 47 },
];

export const GOAL_CONFIG: ChartConfig = {
  north: { label: "North", colors: both(INK.sky) },
  south: { label: "South", colors: both(INK.mint) },
  west: { label: "West", colors: both(INK.coral) },
};

export const DEVICES = [
  { device: "phone", sessions: 5480 },
  { device: "laptop", sessions: 3120 },
  { device: "tablet", sessions: 940 },
  { device: "other", sessions: 310 },
];

export const DEVICE_CONFIG: ChartConfig = {
  phone: { label: "Phone", colors: both(INK.sky) },
  laptop: { label: "Laptop", colors: both(INK.violet) },
  tablet: { label: "Tablet", colors: both(INK.amber) },
  other: { label: "Other", colors: both(INK.fog) },
};

export const REVIEWS = [
  { quality: "Delivery", thisYear: 88, lastYear: 71 },
  { quality: "Price", thisYear: 64, lastYear: 69 },
  { quality: "Support", thisYear: 91, lastYear: 62 },
  { quality: "Range", thisYear: 73, lastYear: 58 },
  { quality: "Returns", thisYear: 79, lastYear: 75 },
  { quality: "Checkout", thisYear: 85, lastYear: 66 },
];

export const REVIEW_CONFIG: ChartConfig = {
  thisYear: { label: "This year", colors: both(INK.coral) },
  lastYear: { label: "Last year", colors: both(INK.fog) },
};

export const JOURNEY: SankeyData = {
  nodes: [
    { name: "search" },
    { name: "email" },
    { name: "social" },
    { name: "product" },
    { name: "basket" },
    { name: "bought" },
    { name: "left" },
  ],
  links: [
    { source: 0, target: 3, value: 240 },
    { source: 1, target: 3, value: 150 },
    { source: 2, target: 3, value: 110 },
    { source: 3, target: 4, value: 290 },
    { source: 3, target: 6, value: 210 },
    { source: 4, target: 5, value: 205 },
    { source: 4, target: 6, value: 85 },
  ],
};

export const JOURNEY_CONFIG: ChartConfig = {
  search: { label: "Search", colors: both(INK.sky) },
  email: { label: "Email", colors: both(INK.mint) },
  social: { label: "Social", colors: both(INK.violet) },
  product: { label: "Product page", colors: both(INK.amber) },
  basket: { label: "Basket", colors: both(INK.amber) },
  bought: { label: "Bought", colors: both(INK.mint) },
  left: { label: "Left", colors: both(INK.coral) },
};

/** Sample rows for the sections further down, which sit on the page's own ground. */
export const WEEK = [
  { day: "Mon", visits: 320, sales: 140 },
  { day: "Tue", visits: 410, sales: 190 },
  { day: "Wed", visits: 380, sales: 170 },
  { day: "Thu", visits: 520, sales: 260 },
  { day: "Fri", visits: 610, sales: 330 },
  { day: "Sat", visits: 480, sales: 290 },
  { day: "Sun", visits: 360, sales: 180 },
];

/** Series colours that follow the page's theme. */
export const WEEK_CONFIG: ChartConfig = {
  visits: {
    label: "Visits",
    colors: { light: ["oklch(0.5 0.134 242.749)"], dark: ["oklch(0.7 0.13 240)"] },
  },
  sales: {
    label: "Sales",
    colors: { light: ["oklch(0.62 0.17 35)"], dark: ["oklch(0.76 0.14 45)"] },
  },
};

export const SHARES = [
  { part: "a", share: 38 },
  { part: "b", share: 27 },
  { part: "c", share: 21 },
  { part: "d", share: 14 },
];

export const SHARE_CONFIG: ChartConfig = {
  a: {
    label: "A",
    colors: { light: ["oklch(0.5 0.134 242.749)"], dark: ["oklch(0.7 0.13 240)"] },
  },
  b: {
    label: "B",
    colors: { light: ["oklch(0.62 0.17 35)"], dark: ["oklch(0.76 0.14 45)"] },
  },
  c: {
    label: "C",
    colors: { light: ["oklch(0.6 0.118 184.704)"], dark: ["oklch(0.76 0.12 180)"] },
  },
  d: {
    label: "D",
    colors: { light: ["oklch(0.72 0.14 85)"], dark: ["oklch(0.82 0.14 85)"] },
  },
};
