/**
 * PatternBackground — a dot or grid pattern behind a section's content.
 *
 * Drawn with `currentColor`, so its colour is a text utility on the element:
 * `class="text-foreground/10"` follows the theme with no extra tokens. Place it
 * inside a `relative` parent; it fills the parent and ignores the pointer.
 *
 *   <section class="relative">
 *     <PatternBackground variant="grid" size={48} class="text-foreground/10" />
 *     …
 *   </section>
 */
import { type JSX, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

export type PatternBackgroundProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Dots at each intersection, or the grid lines themselves. */
  variant?: "dots" | "grid";
  /** Distance between dots or lines, in px. */
  size?: number;
  /** Where the pattern fades out: an ellipse from the centre, from the top down, or not at all. */
  fade?: "radial" | "top" | "none";
};

const MASKS = {
  radial: "radial-gradient(ellipse 60% 55% at 50% 40%, black 30%, transparent 100%)",
  top: "linear-gradient(to bottom, black 20%, transparent 90%)",
  none: "none",
} as const;

export function PatternBackground(props: PatternBackgroundProps) {
  const [local, rest] = splitProps(props, ["class", "variant", "size", "fade", "style"]);

  const image = () =>
    (local.variant ?? "dots") === "dots"
      ? "radial-gradient(currentColor 1px, transparent 1px)"
      : "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)";
  const size = () => `${local.size ?? 24}px ${local.size ?? 24}px`;
  const mask = () => MASKS[local.fade ?? "radial"];

  return (
    <div
      aria-hidden="true"
      data-slot="pattern-background"
      class={cn("pointer-events-none absolute inset-0 text-foreground/15", local.class)}
      style={{
        "background-image": image(),
        "background-size": size(),
        "mask-image": mask(),
        "-webkit-mask-image": mask(),
        ...(typeof local.style === "object" ? local.style : {}),
      }}
      {...rest}
    />
  );
}
