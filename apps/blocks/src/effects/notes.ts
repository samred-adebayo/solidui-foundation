/**
 * What an effect is for and how it behaves, beyond its one-line description:
 * where it goes, what colours it, what it does for reduced motion and screen
 * readers. One entry per effect, keyed by the catalog name.
 *
 * Each fact here is one the effect's own source states or does. When an
 * effect changes, change its entry with it. Text between backticks is shown
 * as code.
 */
export type EffectNotes = {
  /** What to reach for it for. */
  use: string;
  /** Short labelled facts, most useful first. */
  facts: { label: string; text: string }[];
};

export const NOTES: Record<string, EffectNotes> = {
  "pattern-background": {
    use: "A quiet texture behind a hero or an empty stretch of page, so a flat section has some depth without competing with what sits on it.",
    facts: [
      {
        label: "Placement",
        text: "Put it inside a `relative` parent. It fills the parent and ignores the pointer.",
      },
      {
        label: "Colour",
        text: "Drawn in the current text colour, so a text utility sets it: `text-foreground/10` follows the theme with no extra tokens.",
      },
      { label: "Motion", text: "None." },
    ],
  },
  spotlight: {
    use: "A hero or feature section that should answer the visitor: the glow follows the cursor anywhere over the section, including over the content above it.",
    facts: [
      {
        label: "Placement",
        text: "Fills its `relative` parent and listens for pointer movement on that parent.",
      },
      { label: "Colour", text: "The brand colour." },
      {
        label: "Touch and reduced motion",
        text: "The glow stays at `rest`. It also waits there until the pointer first arrives, so the section never looks unlit.",
      },
    ],
  },
  marquee: {
    use: "Logo clouds and rows of testimonials: more items than fit across, none more important than the rest.",
    facts: [
      {
        label: "Copies",
        text: "The children render `repeat` times, side by side, so the row never shows a gap. A short row on a wide screen needs more copies than a long one.",
      },
      {
        label: "Screen readers",
        text: "Every copy but the first is hidden, so the list is read once.",
      },
      {
        label: "Reduced motion",
        text: "The motion stops entirely and the row becomes a still strip with faded edges.",
      },
    ],
  },
  "fluid-gradient": {
    use: "A soft, moving wash of colour behind a hero or a closing call to action.",
    facts: [
      {
        label: "Colour",
        text: "`colors` takes any CSS colours, tokens included: `var(--brand)`.",
      },
      {
        label: "Motion",
        text: "Each field drifts on its own loop and offset, so the movement never repeats in step.",
      },
      { label: "Reduced motion", text: "The fields hold still." },
    ],
  },
  "dither-background": {
    use: "A retro, printed-halftone texture behind a hero: soft interfering waves, or a landscape of ridges under a low sun.",
    facts: [
      {
        label: "Colour",
        text: 'Drawn in the element\'s text colour, so `class="text-brand/60"` sets it.',
      },
      {
        label: "Cost",
        text: "A canvas at `cell` px per dot, cheap enough to redraw every frame. It stops drawing while it is off screen.",
      },
      { label: "Reduced motion", text: "One still frame." },
    ],
  },
  "window-frame": {
    use: "Framing a product in a hero or feature section with live components in place of a screenshot, so it stays sharp, follows the theme and still works when clicked.",
    facts: [
      {
        label: "What it draws",
        text: "A title bar with window controls and an optional address, over a content area. What goes in the content area is yours.",
      },
      { label: "Motion", text: "None." },
    ],
  },
  ruler: {
    use: "A measured, technical edge on a section or a figure.",
    facts: [
      {
        label: "Placement",
        text: "Position it along an edge of a `relative` parent: `inset-x-0 top-0`, or `inset-y-0 left-0` when vertical.",
      },
      { label: "Colour", text: "The current text colour." },
      {
        label: "Cost",
        text: "CSS gradients only, so it stretches to any length for nothing.",
      },
    ],
  },
  "guide-rails": {
    use: "Blueprint framing for a whole page. Wrap each section in it and the rails run unbroken down the page, with a divider marking where each section starts. This site is framed with it.",
    facts: [
      {
        label: "Width",
        text: "The rails sit on the inner container, `max-w-6xl` unless `innerClass` says otherwise, so content built to that width lines up with them.",
      },
      {
        label: "Screen readers",
        text: "Decorative borders only. Nothing is announced.",
      },
      { label: "Motion", text: "None." },
    ],
  },
  "text-reveal": {
    use: "A headline or a statement that should arrive as the visitor scrolls to it.",
    facts: [
      {
        label: "Without JavaScript",
        text: "The words are plain visible text in the HTML, hidden only once the script has found them below the fold. Text already on screen at load shows at once, so a hero does not flicker.",
      },
      { label: "Reduced motion", text: "Everything is simply visible." },
      {
        label: "Screen readers",
        text: 'With `by="letter"` they get the plain text once, not single letters.',
      },
    ],
  },
  "terminal-session": {
    use: "Showing a command-line tool at work: an install, a test run, a deploy.",
    facts: [
      {
        label: "Layout",
        text: "Every line keeps its space from the start, so nothing below it moves while it plays.",
      },
      { label: "Start", text: "Playback begins when it scrolls into view." },
      {
        label: "Without JavaScript",
        text: "The whole transcript is plain text.",
      },
      { label: "Reduced motion", text: "It shows the finished session." },
    ],
  },
  "orbit-diagram": {
    use: "Small diagrams beside how-it-works steps: `sequence` for things happening in turn, `orbit` for coordinating, `focus` for reviewing.",
    facts: [
      { label: "Colour", text: "The current text colour." },
      {
        label: "Screen readers",
        text: "Hidden, as decoration. The step's own text carries the meaning.",
      },
      { label: "Reduced motion", text: "Still." },
    ],
  },
  "gradient-ring": {
    use: "Drawing the eye to one thing. Wrap a screenshot, an app mock or a card in it.",
    facts: [
      {
        label: "Content",
        text: "The ring is masked to the border, so what is inside keeps its own background and radius.",
      },
      {
        label: "Colour",
        text: "`colors` takes any CSS colours, tokens included. The default is a pastel set that reads in both themes.",
      },
      { label: "Reduced motion", text: "The rotation stops." },
    ],
  },
  "word-rotator": {
    use: "A heading that has several true endings. Put it inside the heading, where the changing phrase goes.",
    facts: [
      {
        label: "Layout",
        text: "Every phrase shares one grid cell, so the slot is as wide as the longest phrase and the line never jumps.",
      },
      {
        label: "Screen readers",
        text: "They get the whole list once, as plain text, not a stream of changes.",
      },
      {
        label: "Reduced motion",
        text: "The first phrase stays. It is also what the server renders.",
      },
    ],
  },
  "shimmer-text": {
    use: "Working and loading states: a line such as “Writing product copy…” while something runs.",
    facts: [
      {
        label: "Colour",
        text: "The sweep is built from the text's own colour, so `text-muted-foreground` and the like work as they are.",
      },
      { label: "Reduced motion", text: "Plain text, holding still." },
    ],
  },
  "grain-gradient": {
    use: "A warm, photographic surface where you would otherwise need a photo: behind a quote, under frosted chips, as a hero image.",
    facts: [
      {
        label: "Placement",
        text: "Fills its positioned parent, so give the parent `relative`.",
      },
      {
        label: "Colour",
        text: "`colors` are pools of light placed at `spots` (x and y in %), over the `base` colour.",
      },
      {
        label: "Cost",
        text: "The grain is SVG noise blended over the colour, so there is no image to download.",
      },
      { label: "Motion", text: "None." },
    ],
  },
  "surface-button": {
    use: "The primary action on a landing page, with `surfaceButtonOutline` for the secondary one beside it.",
    facts: [
      {
        label: "How to apply",
        text: "They are class strings, not components, so they go on any button or link: `<Button class={surfaceButton}>`. Shape and size stay with the button.",
      },
      {
        label: "Colour",
        text: "The primary takes `--brand` and `--brand-foreground`, the outline `--background` and `--foreground`. Both follow the theme and dark mode.",
      },
      { label: "Motion", text: "A press that shrinks it slightly." },
    ],
  },
};
