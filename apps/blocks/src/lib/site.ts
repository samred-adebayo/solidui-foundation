/**
 * Values shared by the app and scripts/build-registry.ts. No trailing slashes.
 *
 * The addresses come from the family's shared config
 * (packages/site/src/config.ts): change one there and the install commands and
 * the registry's dependency URLs follow.
 */
import { SECTIONS, registryUrl } from "@solidui/site/config";

export const SITE_URL = SECTIONS.blocks.url;
export const SITE_NAME = "SolidUI Blocks";

/** Where this site serves its registry items: `<REGISTRY_URL>/<name>.json`. */
export const REGISTRY_URL = registryUrl("blocks");

/** Where the Components site serves its items, which blocks and effects build on. */
export const ARC_REGISTRY_URL = registryUrl("components");

/** Where the Charts site serves its items, for blocks that embed a chart. */
export const CHARTS_REGISTRY_URL = registryUrl("charts");
