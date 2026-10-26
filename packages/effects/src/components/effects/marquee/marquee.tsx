/**
 * Marquee — an endlessly scrolling row, for logo clouds and testimonials.
 *
 * The children render twice, side by side, and both copies slide left by their
 * own width plus the gap, so the second lands exactly where the first began.
 * The copy is `aria-hidden` so screen readers hear the list once. Motion stops
 * entirely under `prefers-reduced-motion`; the row then reads as a static,
 * edge-faded strip. Keyframes live in marquee.css, imported here so the
 * component carries its own styles wherever it is installed.
 */
import { type JSX, splitProps } from "solid-js";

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
};

export function Marquee(props: MarqueeProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "children",
    "duration",
    "gap",
    "reverse",
    "pauseOnHover",
    "style",
  ]);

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
      <div data-part="track" class="marquee-track">
        {local.children}
      </div>
      <div data-part="track" class="marquee-track" aria-hidden="true">
        {local.children}
      </div>
    </div>
  );
}
