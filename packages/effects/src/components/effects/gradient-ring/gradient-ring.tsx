/**
 * GradientRing — a frame with a slowly turning multi-colour border and a soft
 * glow of the same colours behind it. Wrap a screenshot, an app mock or a
 * card in it.
 *
 * The ring is a conic gradient masked to the border, so the content keeps its
 * own background and radius. Colours come from `colors` (any CSS colours,
 * tokens included); the default is a pastel set that reads in both themes.
 * The rotation stops with reduced motion. Styles in gradient-ring.css.
 */
import { type JSX, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

import "./gradient-ring.css";

export type GradientRingProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Colours around the ring, in order. */
  colors?: string[];
  /** Border width in pixels. */
  width?: number;
  /** Seconds per full turn. */
  duration?: number;
  /** Show the blurred glow behind the frame. */
  glow?: boolean;
};

const PASTELS = [
  "oklch(0.78 0.12 300)",
  "oklch(0.8 0.11 350)",
  "oklch(0.86 0.1 60)",
  "oklch(0.82 0.1 170)",
  "oklch(0.78 0.11 240)",
];

export function GradientRing(props: GradientRingProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "style",
    "children",
    "colors",
    "width",
    "duration",
    "glow",
  ]);
  const colors = () => {
    const list = local.colors ?? PASTELS;
    return [...list, list[0]].join(", ");
  };

  return (
    <div
      data-slot="gradient-ring"
      class={cn("gradient-ring relative isolate rounded-2xl", local.class)}
      style={{
        "--ring-colors": colors(),
        "--ring-width": `${local.width ?? 2}px`,
        "--ring-duration": `${local.duration ?? 8}s`,
        ...(typeof local.style === "object" ? local.style : {}),
      }}
      {...rest}
    >
      {local.glow !== false && <div aria-hidden="true" class="gradient-ring-glow" />}
      <div aria-hidden="true" class="gradient-ring-border" />
      {local.children}
    </div>
  );
}
