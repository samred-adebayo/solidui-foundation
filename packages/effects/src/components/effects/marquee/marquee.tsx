/**
 * Marquee — an endlessly scrolling row, for logo clouds and testimonials.
 *
 * The children render `repeat` times, side by side, and every copy slides left
 * by its own width plus the gap, so each lands exactly where the one before it
 * began. Two copies are enough only when one copy is wider than the viewport;
 * a short row on a wide screen needs more, or a gap opens at the trailing edge
 * (most visibly when reversed), hence the default of four. All copies but the
 * first are `aria-hidden` so screen readers hear the list once. Motion stops
 * entirely under `prefers-reduced-motion`; the row then reads as a static,
 * edge-faded strip. Keyframes live in marquee.css, imported here so the
 * component carries its own styles wherever it is installed.
 */
import { Index, type JSX, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

import "./marquee.css";

export type MarqueeProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Seconds for one full loop. Longer is calmer. */
  duration?: number;
  /** Space between items, and between the two copies, as a CSS length. */
  gap?: string;
  /** Scroll right instead of left. */
  reverse?: boolean;
  /** Pause while hovered, so an item can be read or clicked. */
  pauseOnHover?: boolean;
  /** How many copies of the children to render. Raise it if a short row leaves a gap. */
  repeat?: number;
};

export function Marquee(props: MarqueeProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "children",
    "duration",
    "gap",
    "reverse",
    "pauseOnHover",
    "repeat",
    "style",
  ]);
  const copies = () => Array.from({ length: Math.max(2, local.repeat ?? 4) });

  return (
    <div
      data-slot="marquee"
      data-reverse={local.reverse ? "" : undefined}
      data-pause-on-hover={local.pauseOnHover === false ? undefined : ""}
      class={cn("marquee flex overflow-hidden", local.class)}
      style={{
        "--marquee-duration": `${local.duration ?? 40}s`,
        "--marquee-gap": local.gap ?? "3rem",
        ...(typeof local.style === "object" ? local.style : {}),
      }}
      {...rest}
    >
      <Index each={copies()}>
        {(_, i) => (
          <div
            data-part="track"
            class="marquee-track"
            aria-hidden={i > 0 ? "true" : undefined}
          >
            {local.children}
          </div>
        )}
      </Index>
    </div>
  );
}
