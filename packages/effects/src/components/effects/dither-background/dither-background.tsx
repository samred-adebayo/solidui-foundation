/**
 * DitherBackground — a slowly moving field rendered through a 4×4 ordered
 * (Bayer) dither, for a retro, printed-halftone texture.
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
};

/** Thresholds for a 4×4 Bayer matrix, normalised to 0–1. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(
  (v) => (v + 0.5) / 16,
);

export function DitherBackground(props: DitherBackgroundProps) {
  const [local, rest] = splitProps(props, ["class", "cell", "speed", "focus"]);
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
