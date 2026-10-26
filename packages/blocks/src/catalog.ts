/**
 * Every block, as data. The blocks site lists and groups them from this, and
 * scripts/build-registry.ts publishes them, so a new block is one entry here
 * plus its folder under src/components/blocks/.
 */
export type BlockCategory =
  | "hero"
  | "features"
  | "stats"
  | "social-proof"
  | "conversion"
  | "page-chrome";

export const CATEGORIES: Record<BlockCategory, { title: string; description: string }> = {
  hero: {
    title: "Hero Sections",
    description:
      "The first screen of a landing page: headline, supporting copy, calls to action.",
  },
  features: {
    title: "Feature Sections",
    description:
      "What the product does, shown with live components rather than described.",
  },
  stats: {
    title: "Stats",
    description: "Headline numbers, with the trend behind them.",
  },
  "social-proof": {
    title: "Social Proof",
    description: "Logos, testimonials and quotes from the people who already use it.",
  },
  conversion: {
    title: "Pricing & CTAs",
    description: "Plans, comparisons and the closing ask.",
  },
  "page-chrome": {
    title: "Navigation, Footers & FAQ",
    description:
      "The parts every page shares: the bar on top, the directory at the bottom, the answers in between.",
  },
};

export type BlockMeta = {
  name: string;
  title: string;
  description: string;
  category: BlockCategory;
};

export const BLOCKS: BlockMeta[] = [
  {
    name: "hero-01",
    title: "Hero with Spotlight and Logo Marquee",
    description:
      "Announcement pill, gradient headline and two calls to action over a faded grid, with a pointer spotlight and a scrolling logo row.",
    category: "hero",
  },
  {
    name: "hero-02",
    title: "Split Hero with Live Dashboard",
    description:
      "Copy on the left, a live analytics dashboard (KPI tiles and an area chart) in an app window on the right, over a drifting fluid gradient.",
    category: "hero",
  },
  {
    name: "hero-03",
    title: "Hero with Hub Diagram",
    description:
      "Centred copy above an SVG hub: sources flow through a central node to destinations along animated dashed paths.",
    category: "hero",
  },
  {
    name: "hero-04",
    title: "Hero with Framed Product and Logos",
    description:
      "A tilted app window holding a real product UI (sidebar, bar chart, transactions) that fades into a row of logos.",
    category: "hero",
  },
  {
    name: "hero-05",
    title: "Hero with Dither Field and Signup",
    description:
      "Left-aligned copy and an email signup over a full-bleed, slowly moving ordered-dither field in the brand colour.",
    category: "hero",
  },
  {
    name: "hero-06",
    title: "Hero with Rulers and Measured Stats",
    description:
      "A measured canvas with rulers and margin guides, and stat tiles that each sit on a scale with a marker at its value.",
    category: "hero",
  },
  {
    name: "hero-07",
    title: "Hero with Fluid Gradient and Week Planner",
    description:
      "Copy beside a live week planner (timed events, a now line, team availability) in an app window, over a drifting fluid gradient.",
    category: "hero",
  },
  {
    name: "features-01",
    title: "Bento Grid with Live Tiles",
    description:
      "Five tiles that show rather than tell: a live area chart, working controls, a typed snippet, stacked alerts and a 30-day uptime strip.",
    category: "features",
  },
  {
    name: "features-02",
    title: "Icon Grid",
    description:
      "Six features with icons in a hairline-divided grid, three across on large screens.",
    category: "features",
  },
  {
    name: "features-03",
    title: "Alternating Rows with Live Visuals",
    description:
      "Three rows alternating text and a live visual: a shared inbox, a response-time chart and an automation rule list.",
    category: "features",
  },
  {
    name: "stats-01",
    title: "Stats with Sparklines",
    description:
      "Four headline numbers with their change and a twelve-period sparkline each.",
    category: "stats",
  },
  {
    name: "logos-01",
    title: "Logo Cloud with Hover Reveal",
    description:
      "Eight wordmarks in a hairline grid; hovering or focusing one tints its mark and reveals a case-study link.",
    category: "social-proof",
  },
  {
    name: "testimonials-01",
    title: "Two-Row Testimonial Marquee",
    description:
      "Quote cards in two edge-faded rows scrolling in opposite directions, pausing on hover.",
    category: "social-proof",
  },
  {
    name: "testimonials-02",
    title: "Large Quote with Result",
    description:
      "One pull quote with its key phrase highlighted, the person behind it, and the result as a single number.",
    category: "social-proof",
  },
  {
    name: "pricing-01",
    title: "Pricing Tiers with Billing Toggle",
    description:
      "Three tiers whose prices switch in place between monthly and yearly, with the recommended tier set apart.",
    category: "conversion",
  },
  {
    name: "pricing-02",
    title: "Plan Comparison Table",
    description:
      "Plans across the top and grouped features down the side, with checks, dashes or values in each cell.",
    category: "conversion",
  },
  {
    name: "cta-01",
    title: "Brand CTA Banner",
    description:
      "A closing call to action in a brand-coloured panel with a faded grid and inverted buttons.",
    category: "conversion",
  },
  {
    name: "navbar-01",
    title: "Navbar with Dropdown and Mobile Sheet",
    description:
      "A sticky translucent bar with a Product dropdown and two calls to action, collapsing into a slide-in sheet on small screens.",
    category: "page-chrome",
  },
  {
    name: "footer-01",
    title: "Footer Link Directory",
    description:
      "Brand and newsletter signup beside four link columns, over a bottom bar with a live status line and socials.",
    category: "page-chrome",
  },
  {
    name: "faq-01",
    title: "FAQ with Accordion",
    description:
      "A short intro and contact button beside the questions in an accordion, first answer open.",
    category: "page-chrome",
  },
];

export type PageMeta = {
  name: string;
  title: string;
  description: string;
  /** The blocks the page is assembled from, top to bottom. */
  blocks: string[];
};

/** Complete pages assembled from blocks. Each lives in src/components/pages/<name>/. */
export const PAGES: PageMeta[] = [
  {
    name: "saas-01",
    title: "SaaS Landing Page",
    description:
      "A complete landing page for a backend product: navbar, hero, features, testimonials, pricing, FAQ, closing CTA and footer.",
    blocks: [
      "navbar-01",
      "hero-01",
      "features-02",
      "testimonials-01",
      "pricing-01",
      "faq-01",
      "cta-01",
      "footer-01",
    ],
  },
];
