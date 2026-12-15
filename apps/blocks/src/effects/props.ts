/**
 * Each effect's own props, as the effect pages list them and draw controls
 * for them. Types, defaults and descriptions follow the effect's source.
 */
import { type PropDoc } from "./shared";

/**
 * The default of an optional prop that has none. The page prints "required"
 * for a prop without a default, which these are not.
 */
const NONE = "none";

export const patternProps: PropDoc[] = [
  {
    name: "variant",
    type: '"dots" | "grid"',
    default: '"dots"',
    description: "Dots at each intersection, or the grid lines themselves.",
    control: { kind: "select", options: ["dots", "grid"] },
  },
  {
    name: "size",
    type: "number",
    default: "24",
    description: "Distance between dots or lines, in px.",
    control: { kind: "range", min: 8, max: 64, step: 2, unit: "px" },
  },
  {
    name: "fade",
    type: '"radial" | "top" | "none"',
    default: '"radial"',
    description:
      "Where the pattern fades out: an ellipse from the centre, from the top down, or not at all.",
    control: { kind: "select", options: ["radial", "top", "none"] },
  },
];

export const spotlightProps: PropDoc[] = [
  {
    name: "size",
    type: "number",
    default: "520",
    description: "Radius of the glow, in px.",
    control: { kind: "range", min: 120, max: 800, step: 20, unit: "px" },
  },
  {
    name: "rest",
    type: "string",
    default: '"50% 0px"',
    description:
      "Resting position as CSS `x y`, used before the pointer moves and for touch.",
  },
  {
    name: "strength",
    type: "number",
    default: "16",
    description: "How much brand colour the glow carries, 0–100.",
    control: { kind: "range", min: 0, max: 100, step: 2, unit: "%" },
    initial: 28,
  },
];

export const marqueeProps: PropDoc[] = [
  {
    name: "duration",
    type: "number",
    default: "40",
    description: "Seconds for one full loop. Longer is calmer.",
    control: { kind: "range", min: 5, max: 80, step: 1, unit: "s" },
  },
  {
    name: "gap",
    type: "string",
    default: '"3rem"',
    description: "Space between items, and between the copies, as a CSS length.",
  },
  {
    name: "reverse",
    type: "boolean",
    default: "false",
    description: "Scroll right instead of left.",
    control: { kind: "toggle" },
  },
  {
    name: "pauseOnHover",
    type: "boolean",
    default: "true",
    description: "Pause while hovered, so an item can be read or clicked.",
    control: { kind: "toggle" },
  },
  {
    name: "repeat",
    type: "number",
    default: "4",
    description:
      "How many copies of the children to render, two at least. Raise it if a short row leaves a gap.",
    control: { kind: "range", min: 2, max: 8, step: 1 },
  },
];

export const fluidProps: PropDoc[] = [
  {
    name: "colors",
    type: "string[]",
    default:
      '["var(--brand)", "color-mix(in oklch, var(--brand) 40%, var(--background))", "oklch(0.75 0.14 200)"]',
    description: "One field per colour, any CSS colour. Three or four reads best.",
  },
  {
    name: "blur",
    type: "number",
    default: "90",
    description:
      "Blur radius, in px. Lower shows the shapes; higher melts them together.",
    control: { kind: "range", min: 20, max: 160, step: 5, unit: "px" },
  },
  {
    name: "duration",
    type: "number",
    default: "24",
    description: "Seconds for one drift loop.",
    control: { kind: "range", min: 4, max: 60, step: 1, unit: "s" },
  },
];

export const ditherProps: PropDoc[] = [
  {
    name: "field",
    type: '"waves" | "terrain"',
    default: '"waves"',
    description: "What is drawn: soft waves, or a landscape of ridges under a sun.",
    control: { kind: "select", options: ["waves", "terrain"] },
  },
  {
    name: "cell",
    type: "number",
    default: "4",
    description: "Size of one dither dot, in CSS px.",
    control: { kind: "range", min: 2, max: 12, step: 1, unit: "px" },
  },
  {
    name: "speed",
    type: "number",
    default: "1",
    description: "Animation speed multiplier. 0 holds a single frame.",
    control: { kind: "range", min: 0, max: 3, step: 0.25, unit: "×" },
  },
  {
    name: "focus",
    type: "number",
    default: "0.35",
    description:
      "Waves only: where the field is brightest, 0–1 from the top. It fades toward the other edge.",
    control: { kind: "range", min: 0, max: 1, step: 0.05 },
  },
  {
    name: "sun",
    type: "number",
    default: "0.7",
    description: "Terrain only: where the sun sits, 0–1 across.",
    control: { kind: "range", min: 0, max: 1, step: 0.05 },
  },
];

export const windowProps: PropDoc[] = [
  {
    name: "address",
    type: "string",
    default: NONE,
    description: "Shown in an address pill in the title bar. Left out, there is no pill.",
  },
  {
    name: "contentClass",
    type: "string",
    default: NONE,
    description: "Classes for the content area under the title bar.",
  },
];

export const rulerProps: PropDoc[] = [
  {
    name: "orientation",
    type: '"horizontal" | "vertical"',
    default: '"horizontal"',
    description: "Which way the scale runs: along a top or bottom edge, or down a side.",
    control: { kind: "select", options: ["horizontal", "vertical"] },
  },
  {
    name: "step",
    type: "number",
    default: "8",
    description: "Distance between minor ticks, in px.",
    control: { kind: "range", min: 4, max: 24, step: 1, unit: "px" },
  },
  {
    name: "major",
    type: "number",
    default: "10",
    description: "Every how many minor ticks a major one falls.",
    control: { kind: "range", min: 2, max: 20, step: 1 },
  },
];

export const railsProps: PropDoc[] = [
  {
    name: "top",
    type: "boolean",
    default: "true",
    description: "Draw the divider and nodes at the top edge.",
    control: { kind: "toggle" },
  },
  {
    name: "bottom",
    type: "boolean",
    default: "false",
    description:
      "Draw the divider and nodes at the bottom edge too, for the last section.",
    control: { kind: "toggle" },
    initial: true,
  },
  {
    name: "innerClass",
    type: "string",
    default: NONE,
    description:
      "Classes for the railed inner container; sets its width, `max-w-6xl` unless overridden.",
  },
];

export const revealProps: PropDoc[] = [
  {
    name: "text",
    type: "string | TextSegment[]",
    description:
      "The line to reveal: a string, or `{ text, class }` segments when part of it needs its own style.",
  },
  {
    name: "by",
    type: '"word" | "letter"',
    default: '"word"',
    description: "Reveal word by word, or letter by letter.",
    control: { kind: "select", options: ["word", "letter"] },
  },
  {
    name: "stagger",
    type: "number",
    default: "45",
    description:
      "Milliseconds between one word (or letter) and the next. By letter, the default is 25.",
    control: { kind: "range", min: 10, max: 200, step: 5, unit: "ms" },
  },
];

export const terminalProps: PropDoc[] = [
  {
    name: "lines",
    type: "TerminalLine[]",
    description:
      'The transcript, as `{ kind, text }`. Kinds: "cmd" is typed after the prompt, "out" is plain output, "ok" and "warn" are statuses, "dim" is muted.',
  },
  {
    name: "prompt",
    type: "string",
    default: '"$"',
    description: "Prompt shown before each command.",
  },
  {
    name: "typeSpeed",
    type: "number",
    default: "32",
    description: "Milliseconds per typed character.",
    control: { kind: "range", min: 8, max: 120, step: 4, unit: "ms" },
  },
  {
    name: "lineDelay",
    type: "number",
    default: "380",
    description: "Milliseconds between lines.",
    control: { kind: "range", min: 0, max: 1500, step: 20, unit: "ms" },
  },
  {
    name: "loop",
    type: "boolean",
    default: "false",
    description: "Start over after a pause once the session finishes.",
    control: { kind: "toggle" },
    initial: true,
  },
];

export const orbitProps: PropDoc[] = [
  {
    name: "variant",
    type: '"sequence" | "orbit" | "focus"',
    description:
      "Circles growing left to right, satellites circling a centre, or a row of small circles leading to a large ringed one.",
    control: { kind: "select", options: ["sequence", "orbit", "focus"] },
    initial: "orbit",
  },
];

export const ringProps: PropDoc[] = [
  {
    name: "colors",
    type: "string[]",
    default:
      '["oklch(0.78 0.12 300)", "oklch(0.8 0.11 350)", "oklch(0.86 0.1 60)", "oklch(0.82 0.1 170)", "oklch(0.78 0.11 240)"]',
    description: "Colours around the ring, in order. Any CSS colour.",
  },
  {
    name: "width",
    type: "number",
    default: "2",
    description: "Border width, in px.",
    control: { kind: "range", min: 1, max: 8, step: 1, unit: "px" },
  },
  {
    name: "duration",
    type: "number",
    default: "8",
    description: "Seconds per full turn.",
    control: { kind: "range", min: 2, max: 30, step: 1, unit: "s" },
  },
  {
    name: "glow",
    type: "boolean",
    default: "true",
    description: "Show the blurred glow behind the frame.",
    control: { kind: "toggle" },
  },
];

export const rotatorProps: PropDoc[] = [
  {
    name: "words",
    type: "string[]",
    description: "The phrases, in the order they appear. The first is shown at load.",
  },
  {
    name: "interval",
    type: "number",
    default: "2400",
    description: "Milliseconds each phrase stays.",
    control: { kind: "range", min: 800, max: 6000, step: 100, unit: "ms" },
  },
  {
    name: "align",
    type: '"start" | "center"',
    default: '"start"',
    description: "Align the phrases inside the slot, which is as wide as the longest.",
    control: { kind: "select", options: ["start", "center"] },
  },
];

export const shimmerProps: PropDoc[] = [
  {
    name: "duration",
    type: "number",
    default: "2",
    description: "Seconds per sweep.",
    control: { kind: "range", min: 0.5, max: 6, step: 0.25, unit: "s" },
  },
];

export const grainProps: PropDoc[] = [
  {
    name: "colors",
    type: "string[]",
    default: '["oklch(0.85 0.1 70)", "oklch(0.65 0.14 40)", "oklch(0.6 0.08 120)"]',
    description: "Colours of the light pools, brightest first.",
  },
  {
    name: "spots",
    type: "Array<[number, number]>",
    default: "[[25, 20], [80, 35], [45, 85], [90, 90]]",
    description: "Where each pool sits, as [x%, y%].",
  },
  {
    name: "base",
    type: "string",
    default: '"oklch(0.35 0.05 50)"',
    description: "The colour under everything.",
  },
  {
    name: "grain",
    type: "number",
    default: "0.55",
    description: "Grain strength, 0–1.",
    control: { kind: "range", min: 0, max: 1, step: 0.05 },
  },
];
