/**
 * Every block, as data. The blocks site lists and groups them from this, and
 * scripts/build-registry.ts publishes them, so a new block is one entry here
 * plus its folder under src/components/blocks/.
 */
export type BlockCategory = "hero";

export const CATEGORIES: Record<BlockCategory, { title: string; description: string }> = {
  hero: {
    title: "Hero Sections",
    description:
      "The first screen of a landing page: headline, supporting copy, calls to action.",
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
];
