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
  {
    name: "navbar-02",
    title: "Railed Navbar",
    description:
      "A quiet bar between dashed guide rails: logo, four links, sign-in and one accent call to action, with a mobile sheet.",
    category: "page-chrome",
  },
  {
    name: "hero-08",
    title: "Blueprint Hero with API Workbench",
    description:
      "Guide rails, a headline that turns serif for its second line, and a live API workbench: endpoints, request, response and a latency sparkline.",
    category: "hero",
  },
  {
    name: "logos-02",
    title: "Railed Logo Row",
    description:
      "A label beside six wordmarks, each in its own type treatment, between guide rails.",
    category: "social-proof",
  },
  {
    name: "features-04",
    title: "Railed Feature Grid with Live Illustrations",
    description:
      "A word-by-word heading reveal, then six features in a dashed 3×2 grid, each with a small live illustration.",
    category: "features",
  },
  {
    name: "testimonials-03",
    title: "Quote with Results",
    description:
      "One quote with its key phrase in serif beside three stacked results, divided by dashed lines.",
    category: "social-proof",
  },
  {
    name: "announcement-01",
    title: "Announcement Bar",
    description:
      "A thin inverted bar above the navbar for one piece of news, in spaced mono capitals.",
    category: "page-chrome",
  },
  {
    name: "navbar-03",
    title: "Minimal Developer Navbar",
    description:
      "A square-cornered bar with a prompt mark, centred links and one tactile brand-coloured call to action, with a mobile sheet.",
    category: "page-chrome",
  },
  {
    name: "hero-09",
    title: "Terminal Hero with Agent Fleet",
    description:
      "A centred serif headline over two deep brand-tinted panels: a terminal that plays an agent session, and a live fleet of agents.",
    category: "hero",
  },
  {
    name: "ticker-01",
    title: "Capability Ticker",
    description: "Capabilities in spaced mono capitals scrolling between two rules.",
    category: "features",
  },
  {
    name: "features-05",
    title: "Sticky Intro with Terminal Cards",
    description:
      "A sticky serif intro beside a stack of capability cards, each with a small terminal showing it.",
    category: "features",
  },
  {
    name: "steps-01",
    title: "How It Works with Orbit Diagrams",
    description:
      "An always-dark section of three numbered steps, each above an animated outlined-circle diagram.",
    category: "features",
  },
  {
    name: "cta-02",
    title: "Install Command CTA",
    description:
      "A deep brand-tinted panel with a serif headline and a copyable one-line install command.",
    category: "conversion",
  },
  {
    name: "navbar-04",
    title: "Floating Pill Navbar",
    description:
      "A rounded, frosted bar floating just below the top edge, with centred links, sign-in and a call to action.",
    category: "page-chrome",
  },
  {
    name: "hero-10",
    title: "Soft Hero with Gradient-Ring App",
    description:
      "Pastel glows at the edges, a gradient headline, a rating line, and a live task app framed in a turning gradient ring.",
    category: "hero",
  },
  {
    name: "logos-03",
    title: "Logo Marquee",
    description:
      "One line of customer wordmarks drifting sideways under a centred label.",
    category: "social-proof",
  },
  {
    name: "features-06",
    title: "Split Rows with Timeline and Workload",
    description:
      "Two alternating rows of copy and checklist beside a product view: a project timeline and a team workload grid.",
    category: "features",
  },
  {
    name: "statement-01",
    title: "Rotating Statement",
    description:
      'A big "Say goodbye to…" line whose last phrase keeps changing, with a call to action.',
    category: "conversion",
  },
  {
    name: "navbar-05",
    title: "Mono Link Navbar",
    description:
      "A light bar with bracketed, spaced mono links, a round mark and a rounded call to action, with a mobile sheet.",
    category: "page-chrome",
  },
  {
    name: "hero-11",
    title: "Dithered Landscape Hero with Agent Feed",
    description:
      "A dusk sky over a drifting dithered landscape, a letter-by-letter headline, a waitlist form and a live agent activity feed with an approval.",
    category: "hero",
  },
  {
    name: "steps-02",
    title: "Four Steps Around an Emblem",
    description:
      "Four step cards around a centre emblem of slowly turning dashed rings, joined by dashed lines.",
    category: "features",
  },
  {
    name: "carousel-01",
    title: "Tinted Use-Case Carousel",
    description:
      "Softly tinted cards that scroll and snap sideways, with previous and next buttons, each showing a request and its result.",
    category: "features",
  },
  {
    name: "cta-03",
    title: "Dithered Landscape Waitlist CTA",
    description:
      "A closing dusk panel over a dithered landscape with a short headline and an email form.",
    category: "conversion",
  },
  {
    name: "navbar-06",
    title: "Minimal White Navbar",
    description:
      "A plain white bar with quiet links, a text log-in and a tactile brand-coloured CTA; a hairline appears once the page scrolls.",
    category: "page-chrome",
  },
  {
    name: "hero-12",
    title: "AI Builder Hero with Live Build",
    description:
      "A two-tone headline and prompt box above a store that builds itself between coral and mint panels, with shimmering status pills.",
    category: "hero",
  },
  {
    name: "features-07",
    title: "Pastel Bento",
    description:
      "Five softly tinted tiles of mixed widths, each with a small working piece of product: photos, tone switcher, currencies, stock and search.",
    category: "features",
  },
  {
    name: "cta-04",
    title: "Split-Panel CTA",
    description:
      "A two-tone closing headline between a coral panel of incoming orders and a mint panel of the week's sales.",
    category: "conversion",
  },
  {
    name: "navbar-07",
    title: "Capsule Links Navbar",
    description:
      "Links grouped in one muted capsule like tab chips, between the logo and a rounded call to action, with a mobile sheet.",
    category: "page-chrome",
  },
  {
    name: "hero-13",
    title: "Gradient Panel Hero with Flow Builder",
    description:
      "A split headline over a big multi-colour gradient panel holding a working agent flow builder: flow tabs, selectable nodes, an inspector and live connectors.",
    category: "hero",
  },
  {
    name: "services-01",
    title: "Numbered Service Cards",
    description:
      "Four numbered service cards with an icon, description and deliverable tags, lifting into the brand colour on hover.",
    category: "features",
  },
  {
    name: "stats-02",
    title: "Big Numbers Row",
    description:
      "Very large numbers over short labels, split by hairlines, counting up once when scrolled into view.",
    category: "stats",
  },
  {
    name: "navbar-08",
    title: "Editorial Navbar",
    description:
      "A serif wordmark, plain links and one brand-coloured pill, with a mobile sheet of serif links.",
    category: "page-chrome",
  },
  {
    name: "hero-14",
    title: "Editorial Hero with Advisor Chat",
    description:
      "A large serif headline over a warm grain-gradient panel with frosted fact chips and an advisor chat that types its reply.",
    category: "hero",
  },
  {
    name: "services-02",
    title: "Numbered Service Rows",
    description:
      "Services as rows split by rules: number, serif title, description and a round arrow, tinting on hover.",
    category: "features",
  },
  {
    name: "quote-01",
    title: "Quote over Grain Gradient",
    description:
      "One large serif client quote over a warm grain gradient, with frosted chips for the person and the outcomes.",
    category: "social-proof",
  },
  {
    name: "cta-05",
    title: "Contact CTA with Intro Slots",
    description:
      "A serif closing headline with contact details, beside a grain panel with selectable intro slots and a request that confirms.",
    category: "conversion",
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
  {
    name: "keystone-01",
    title: "Blueprint Landing Page",
    description:
      "A light, blueprint-style page for an API workbench: dashed guide rails down the page, serif headline accents and a live product UI.",
    blocks: [
      "navbar-02",
      "hero-08",
      "logos-02",
      "features-04",
      "testimonials-03",
      "pricing-01",
      "faq-01",
      "cta-01",
      "footer-01",
    ],
  },
  {
    name: "shellwork-01",
    title: "Developer Tool Landing Page",
    description:
      "A page for a CLI agent runtime: serif headlines, mono details, deep brand panels with a live terminal, and an always-dark how-it-works.",
    blocks: [
      "announcement-01",
      "navbar-03",
      "hero-09",
      "ticker-01",
      "logos-01",
      "features-05",
      "steps-01",
      "faq-01",
      "cta-02",
      "footer-01",
    ],
  },
  {
    name: "tempo-01",
    title: "Soft SaaS Landing Page",
    description:
      "A warm, pastel page for a project tracker: a floating pill navbar, edge glows, a live app in a gradient ring, a timeline and a rotating statement.",
    blocks: [
      "navbar-04",
      "hero-10",
      "logos-03",
      "features-06",
      "statement-01",
      "testimonials-01",
      "pricing-01",
      "faq-01",
      "cta-01",
      "footer-01",
    ],
  },
  {
    name: "errand-01",
    title: "Personal Agent Landing Page",
    description:
      "A page for a personal AI agent: dithered landscape art, mono details, letter-by-letter headlines, a live activity feed, steps around an emblem and a tinted carousel.",
    blocks: [
      "navbar-05",
      "hero-11",
      "steps-02",
      "carousel-01",
      "faq-01",
      "cta-03",
      "footer-01",
    ],
  },
  {
    name: "storefront-01",
    title: "AI Commerce Builder Landing Page",
    description:
      "A minimal white page for an AI store builder: two-tone headlines, a store building itself between coral and mint panels, and a pastel bento.",
    blocks: [
      "navbar-06",
      "hero-12",
      "features-07",
      "testimonials-02",
      "pricing-01",
      "faq-01",
      "cta-04",
      "footer-01",
    ],
  },
  {
    name: "lattice-01",
    title: "AI Studio Landing Page",
    description:
      "A page for an AI agency: a big multi-colour gradient panel holding a working flow builder, capsule navigation, service cards and a row of big numbers.",
    blocks: [
      "navbar-07",
      "hero-13",
      "logos-01",
      "services-01",
      "stats-02",
      "testimonials-01",
      "faq-01",
      "cta-01",
      "footer-01",
    ],
  },
  {
    name: "northfield-01",
    title: "Editorial Advisory Landing Page",
    description:
      "An editorial page for an advisory firm: serif headlines, warm grain-gradient panels in place of photos, frosted chips, an advisor chat and a lime accent.",
    blocks: ["navbar-08", "hero-14", "services-02", "quote-01", "cta-05", "footer-01"],
  },
];
