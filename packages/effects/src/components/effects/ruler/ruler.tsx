/**
 * Ruler — a measuring scale along one edge: minor ticks every `step` px and a
 * taller tick every `major` steps, in the current text colour.
 *
 * Pure CSS gradients, so it costs nothing to render and stretches to any
 * length. Place it along the edge of a `relative` parent:
 *
 *   <Ruler class="inset-x-0 top-0" />
 *   <Ruler orientation="vertical" class="inset-y-0 left-0" />
 */
import { type JSX, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

export type RulerProps = JSX.HTMLAttributes<HTMLDivElement> & {
  orientation?: "horizontal" | "vertical";
  /** Distance between minor ticks, in px. */
  step?: number;
  /** Every how many minor ticks a major one falls. */
  major?: number;
};

export function Ruler(props: RulerProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "orientation",
    "step",
    "major",
    "style",
  ]);
  const vertical = () => local.orientation === "vertical";
  const step = () => local.step ?? 8;
  const majorEvery = () => step() * (local.major ?? 10);

  const ticks = () => {
    const dir = vertical() ? "to bottom" : "to right";
    return [
      `repeating-linear-gradient(${dir}, currentColor 0 1px, transparent 1px ${majorEvery()}px)`,
      `repeating-linear-gradient(${dir}, currentColor 0 1px, transparent 1px ${step()}px)`,
    ].join(", ");
  };

  return (
    <div
      aria-hidden="true"
      data-slot="ruler"
      data-orientation={vertical() ? "vertical" : "horizontal"}
      class={cn(
        "pointer-events-none absolute text-foreground/25",
        vertical() ? "w-3" : "h-3",
        local.class,
      )}
      style={{
        "background-image": ticks(),
        // Major ticks full depth, minor ticks 40% of it.
        "background-size": vertical() ? "100% 100%, 40% 100%" : "100% 100%, 100% 40%",
        "background-repeat": "no-repeat",
        "background-position": vertical() ? "left, left" : "top, top",
        ...(typeof local.style === "object" ? local.style : {}),
      }}
      {...rest}
    />
  );
}
