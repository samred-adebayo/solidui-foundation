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
  {
    name: "fluid-gradient",
    title: "Fluid Gradient",
    description: "Large, blurred colour fields drifting slowly behind a section.",
  },
  {
    name: "dither-background",
    title: "Dither Background",
    description:
      "A moving field (soft waves, or a landscape of drifting ridges) rendered through a 4×4 ordered dither, in the current text colour.",
  },
  {
    name: "window-frame",
    title: "Window Frame",
    description: "App-window chrome for framing live UI instead of a screenshot.",
  },
  {
    name: "ruler",
    title: "Ruler",
    description: "A measuring scale of minor and major ticks along one edge.",
  },
  {
    name: "guide-rails",
    title: "Guide Rails",
    description:
      "Blueprint framing: dashed rails at the content edges and a divider with nodes where it crosses them.",
  },
  {
    name: "text-reveal",
    title: "Text Reveal",
    description:
      "Words or letters fade and sharpen into place, one after another, when scrolled into view.",
  },
  {
    name: "terminal-session",
    title: "Terminal Session",
    description:
      "A terminal transcript that plays itself: commands type out, output lines appear in turn, optionally looping.",
  },
  {
    name: "orbit-diagram",
    title: "Orbit Diagram",
    description:
      "Outlined-circle diagrams (sequence, orbit, focus) with slow motion, for how-it-works steps.",
  },
  {
    name: "gradient-ring",
    title: "Gradient Ring",
    description:
      "A frame with a slowly turning multi-colour border and a soft matching glow behind it.",
  },
  {
    name: "word-rotator",
    title: "Word Rotator",
    description:
      "A phrase that rolls over to the next in its list every few seconds, without the line jumping.",
  },
  {
    name: "shimmer-text",
    title: "Shimmer Text",
    description:
      "Text with a soft highlight sweeping across it, for working and loading states.",
  },
  {
    name: "grain-gradient",
    title: "Grain Gradient",
    description:
      "Soft, overlapping colour pools with film grain, a warm photographic surface without a photo.",
  },
  {
    name: "surface-button",
    title: "Surface Button",
    description:
      "A tactile button look with a gentle press: a brand-coloured primary (soft gradient, darker edge, top highlight, tinted shadow) and a matching page-coloured outline secondary.",
  },
];
