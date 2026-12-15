/**
 * What the three SolidUI sites have in common: the family name, where the
 * source lives, and where each site is served, so each can link to the others.
 *
 * Hosting is not settled. Until it is, a site's address comes from its env
 * variable when the build sets one, the dev server in development, and
 * otherwise the address that site's registry already uses. Change a fallback
 * here and every header, footer and cross-site link follows. No trailing
 * slashes.
 */
export const FAMILY_NAME = "SolidUI";

export const FAMILY_TAGLINE =
  "Components, charts, effects and page sections for SolidJS. Copy the source into your app and own it.";

export const GITHUB_URL = "https://github.com/samred-adebayo/solidui-foundation";

export type SectionId = "components" | "charts" | "blocks";

export type Section = {
  /** The name in the header. */
  label: string;
  /** One line on what the site holds, for the footer and cross-site links. */
  summary: string;
  /** Where the site is served. */
  url: string;
};

type Env = Record<string, string | boolean | undefined>;

// `import.meta.env` is Vite's. The charts SEO script imports this file from
// plain node, where it does not exist.
const env: Env = (import.meta as { env?: Env }).env ?? {};

function origin(variable: string, devPort: number, deployed: string): string {
  const set = env[variable];
  if (typeof set === "string" && set !== "") return set.replace(/\/$/, "");
  return env.DEV ? `http://localhost:${devPort}` : deployed;
}

export const SECTIONS: Record<SectionId, Section> = {
  components: {
    label: "Components",
    summary: "Accessible components on Ark UI and Tailwind v4.",
    url: origin("VITE_COMPONENTS_URL", 9500, "https://solid-arc.brimble.app"),
  },
  charts: {
    label: "Charts",
    summary: "Eight chart types on Apache ECharts.",
    url: origin("VITE_CHARTS_URL", 9501, "https://solid-evilcharts.pages.dev"),
  },
  blocks: {
    label: "Blocks",
    summary: "Page sections, full pages and effects.",
    url: origin("VITE_BLOCKS_URL", 9502, "https://solidui-blocks.pages.dev"),
  },
};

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
