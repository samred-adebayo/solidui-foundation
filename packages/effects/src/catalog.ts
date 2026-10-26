/**
 * Every effect, as data. Read by the blocks site (to list them) and by
 * packages/blocks/scripts/build-registry.ts (to publish them), so a new effect
 * is one entry here plus its folder.
 */
export type EffectMeta = {
  name: string;
  title: string;
  description: string;
};

export const EFFECTS: EffectMeta[] = [
  {
    name: "pattern-background",
    title: "Pattern Background",
    description:
      "A dot or grid pattern drawn in the current text colour, faded at the edges.",
  },
  {
    name: "spotlight",
    title: "Spotlight",
    description:
      "A soft glow in the brand colour that follows the pointer across its parent.",
  },
  {
    name: "marquee",
    title: "Marquee",
    description:
      "An endlessly scrolling row that pauses on hover and stops for reduced motion.",
  },
];
