/**
 * DitherBackground — a slowly moving field rendered through a 4×4 ordered
 * (Bayer) dither, for a retro, printed-halftone texture.
 *
 * Two fields: `waves` (the default), soft interfering sine waves; and
 * `terrain`, a landscape of layered ridgelines under a low sun, with the
 * nearer ridges denser and drifting faster, like a slow parallax pan.
 *
 * Drawn on a canvas at `cell` px per dot, in the element's text colour, so
 * `class="text-brand/60"` sets it. The field is a sum of slow sine waves, cheap
 * enough to redraw every frame at low resolution. It stops drawing while
 * off-screen, and under reduced motion it draws one still frame.
 */
import { type JSX, onCleanup, onMount, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

export type DitherBackgroundProps = JSX.CanvasHTMLAttributes<HTMLCanvasElement> & {
  /** Size of one dither dot, in CSS px. */
  cell?: number;
  /** Animation speed multiplier. 0 holds a single frame. */
  speed?: number;
  /** Where the field is brightest, 0–1 from the top. Fades toward the other edge. */
  focus?: number;
  /** What is drawn: soft waves, or a landscape of ridges under a sun. */
  field?: "waves" | "terrain";
  /** Terrain only: where the sun sits, 0–1 across. */
  sun?: number;
};

/** Thresholds for a 4×4 Bayer matrix, normalised to 0–1. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(
  (v) => (v + 0.5) / 16,
);

/** Ridge layers, back to front: base height (0–1 from the top), roughness, ink. */
const RIDGES = [
  { base: 0.57, amp: 0.07, freq: 2.1, drift: 0.01, ink: 0.3 },
  { base: 0.66, amp: 0.08, freq: 3.3, drift: 0.02, ink: 0.48 },
  { base: 0.76, amp: 0.07, freq: 4.7, drift: 0.035, ink: 0.68 },
  { base: 0.87, amp: 0.06, freq: 6.2, drift: 0.055, ink: 0.9 },
];

/** A smooth, non-repeating-looking height from summed sines. */
function ridge(x: number, freq: number, seed: number) {
  return (
    Math.sin(x * freq + seed) * 0.55 +
    Math.sin(x * freq * 2.3 + seed * 1.7) * 0.3 +
    Math.sin(x * freq * 5.1 + seed * 2.9) * 0.15
  );
}

/** Ink (0–1) at a point of the terrain field. */
function terrain(nx: number, ny: number, t: number, sun: number) {
  for (let k = RIDGES.length - 1; k >= 0; k--) {
    const r = RIDGES[k]!;
    const top = r.base - r.amp * ridge(nx + t * r.drift, r.freq, k * 3.1);
    if (ny >= top) {
      // A lighter rim just under each ridge line, then the layer's ink.
      const rim = Math.min(1, (ny - top) * 40);
      return r.ink * (0.55 + 0.45 * rim);
    }
  }
  // Sky: a low sun with a small halo, and a thin haze just above the hills.
  // The upper sky stays clear so text over it reads.
  const dx = (nx - sun) * 1.8;
  const dy = ny - 0.53;
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d < 0.05) return 0.9;
  const halo = Math.max(0, 0.16 - d) * 2.2;
  const haze = Math.max(0, ny - 0.5) * 1.4;
  return Math.min(0.8, halo + haze);
}

export function DitherBackground(props: DitherBackgroundProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "cell",
    "speed",
    "focus",
    "field",
    "sun",
  ]);
  let canvas!: HTMLCanvasElement;

  onMount(() => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const still =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches || local.speed === 0;
    const cell = () => local.cell ?? 4;
    let cols = 0;
    let rows = 0;
    let visible = true;
    let frame = 0;

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      cols = Math.max(1, Math.ceil(box.width / cell()));
      rows = Math.max(1, Math.ceil(box.height / cell()));
      canvas.width = cols;
      canvas.height = rows;
    };

    const draw = (time: number) => {
      const t = (time / 1000) * (local.speed ?? 1);
      const focus = local.focus ?? 0.35;
      ctx.clearRect(0, 0, cols, rows);
      ctx.fillStyle = getComputedStyle(canvas).color;
      if (local.field === "terrain") {
        const sun = local.sun ?? 0.7;
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const value = terrain(x / cols, y / rows, t, sun);
            if (value > BAYER[(y % 4) * 4 + (x % 4)]!) ctx.fillRect(x, y, 1, 1);
          }
        }
        return;
      }
      for (let y = 0; y < rows; y++) {
        const ny = y / rows;
        // Brightest at `focus`, falling off toward the far edge.
        const falloff = Math.max(0, 1 - Math.abs(ny - focus) * 1.6);
        for (let x = 0; x < cols; x++) {
          const nx = x / cols;
          const wave =
            Math.sin(nx * 6.0 + t * 0.6) * 0.5 +
            Math.sin((nx + ny) * 4.0 - t * 0.4) * 0.35 +
            Math.sin(ny * 9.0 + Math.cos(nx * 3.0 + t * 0.3) * 2.0) * 0.25;
          const value = (wave * 0.5 + 0.5) * falloff;
          if (value > BAYER[(y % 4) * 4 + (x % 4)]!) ctx.fillRect(x, y, 1, 1);
        }
      }
    };

    const loop = (time: number) => {
      if (visible) draw(time);
      frame = requestAnimationFrame(loop);
    };

    resize();
    const sizer = new ResizeObserver(() => {
      resize();
      if (still) draw(0);
    });
    sizer.observe(canvas);

    const seen = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    seen.observe(canvas);

    if (still) draw(0);
    else frame = requestAnimationFrame(loop);

    onCleanup(() => {
      cancelAnimationFrame(frame);
      sizer.disconnect();
      seen.disconnect();
    });
  });

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      data-slot="dither-background"
      class={cn(
        "pointer-events-none absolute inset-0 size-full text-brand/50 [image-rendering:pixelated]",
        local.class,
      )}
      {...rest}
    />
  );
}
