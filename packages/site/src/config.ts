/**
 * What the three SolidUI sites have in common: the family name, where the
 * source lives, and where each site and its registry is served.
 *
 * This is the one place an address is written down. Headers, footers, links
 * between the sites, install commands, canonical tags, the sitemap and the
 * three registry build scripts all read it from here. To move a site, change
 * its entry in DEPLOYED_URL, then regenerate the committed registry files
 * (`vp run charts-docs#registry:build`, and `homepage` in
 * packages/ui/registry.json, which the Components build checks). The READMEs
 * and the deploy workflow's project names are text and need the same edit.
 *
 * No trailing slashes anywhere.
 */
export const FAMILY_NAME = "SolidUI";

export const FAMILY_TAGLINE =
  "Components, charts, effects and page sections for SolidJS. Copy the source into your app and own it.";

export const GITHUB_URL = "https://github.com/samred-adebayo/solidui-foundation";

export type SectionId = "components" | "charts" | "blocks";

/** Where each site is deployed: a Cloudflare Pages project of the same name. */
export const DEPLOYED_URL: Record<SectionId, string> = {
  components: "https://solidui-components.pages.dev",
  charts: "https://solidui-charts.pages.dev",
  blocks: "https://solidui-blocks.pages.dev",
};

/** Each site's dev server port: `server.port` in its vite.config.ts. */
export const DEV_PORT: Record<SectionId, number> = {
  components: 9500,
  charts: 9501,
  blocks: 9502,
};

/**
 * Set one of these to build a site, or the links to it, for another address:
 * a preview deploy, or a local server standing in for the deployed site. Both
 * the Vite build and the plain node scripts beside it read them.
 */
const OVERRIDE: Record<SectionId, string> = {
  components: "VITE_COMPONENTS_URL",
  charts: "VITE_CHARTS_URL",
  blocks: "VITE_BLOCKS_URL",
};

export type Section = {
  /** The name in the header. */
  label: string;
  /** One line on what the site holds, for the footer and cross-site links. */
  summary: string;
  /** Where the site is served. */
  url: string;
};

type Env = Record<string, string | boolean | undefined>;

// `import.meta.env` is Vite's: the apps, their dev servers and the tests. The
// registry and SEO scripts import this file from plain node, where there is
// only `process.env`; in a browser there is no `process` at all.
const viteEnv: Env = (import.meta as { env?: Env }).env ?? {};
const nodeEnv: Env = (globalThis as { process?: { env?: Env } }).process?.env ?? {};

/**
 * A site's address: its override when one is set, the dev server while
 * developing (and under test), otherwise where it is deployed.
 */
function origin(id: SectionId): string {
  const set = viteEnv[OVERRIDE[id]] ?? nodeEnv[OVERRIDE[id]];
  if (typeof set === "string" && set !== "") return set.replace(/\/+$/, "");
  return viteEnv.DEV ? `http://localhost:${DEV_PORT[id]}` : DEPLOYED_URL[id];
}

export const SECTIONS: Record<SectionId, Section> = {
  components: {
    label: "Components",
    summary: "Accessible components on Ark UI and Tailwind v4.",
    url: origin("components"),
  },
  charts: {
    label: "Charts",
    summary: "Eight chart types on Apache ECharts.",
    url: origin("charts"),
  },
  blocks: {
    label: "Blocks",
    summary: "Page sections, full pages and effects.",
    url: origin("blocks"),
  },
};

/**
 * Where a site serves its shadcn registry: an item is
 * `<registryUrl>/<name>.json`, and `registry.json` is the index.
 */
export const registryUrl = (id: SectionId): string => `${SECTIONS[id].url}/r`;

/**
 * The same for the deployed site, whatever the environment says. The registry
 * files committed to the repository are written against this.
 */
export const deployedRegistryUrl = (id: SectionId): string => `${DEPLOYED_URL[id]}/r`;

/** The order the sections appear in, everywhere. */
export const SECTION_ORDER: SectionId[] = ["components", "charts", "blocks"];

/**
 * A link to `path` on a section's site: the bare path when it is the site the
 * link is on, a full URL from the other two.
 */
export function sectionHref(section: SectionId, path: string, from: SectionId): string {
  if (section === from) return path;
  return `${SECTIONS[section].url}${path === "/" ? "" : path}`;
}
