/**
 * ShimmerText — text with a soft highlight sweeping across it, for "working
 * on it" states: <ShimmerText>Writing product copy…</ShimmerText>.
 *
 * The sweep is a moving gradient clipped to the glyphs, built from the text's
 * own colour, so `class="text-muted-foreground"` and friends just work. It
 * holds still (plain text) under reduced motion. Styles in shimmer-text.css.
 */
import { type JSX, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

import "./shimmer-text.css";

export type ShimmerTextProps = JSX.HTMLAttributes<HTMLSpanElement> & {
  /** Seconds per sweep. */
  duration?: number;
};

export function ShimmerText(props: ShimmerTextProps) {
  const [local, rest] = splitProps(props, ["class", "style", "duration"]);
  return (
    <span
      data-slot="shimmer-text"
      class={cn("shimmer-text", local.class)}
      style={{
        "--shimmer-duration": `${local.duration ?? 2}s`,
        ...(typeof local.style === "object" ? local.style : {}),
      }}
      {...rest}
    />
  );
}
