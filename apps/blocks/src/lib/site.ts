/**
 * Values shared by the app and scripts/build-registry.ts. No trailing slashes.
 *
 * SITE_URL is a placeholder until the site has a real home; change it here and
 * the install commands and the registry's dependency URLs follow.
 */
export const SITE_URL = "https://solidui-blocks.pages.dev";
export const SITE_NAME = "SolidUI Blocks";

/** Where this site serves its registry items: `<REGISTRY_URL>/<name>.json`. */
export const REGISTRY_URL = `${SITE_URL}/r`;

/** Where Solid Arc serves its items, which blocks and effects build on. */
export const ARC_REGISTRY_URL = "https://solid-arc.brimble.app/r";

/** Where Solid EvilCharts serves its items, for blocks that embed a chart. */
export const CHARTS_REGISTRY_URL = "https://solid-evilcharts.pages.dev/r";
