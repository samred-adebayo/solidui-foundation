/**
 * GrainGradient — soft, overlapping colour fields with film grain on top, for
 * a warm, photographic surface where you'd otherwise need a photo: behind a
 * quote, under frosted chips, as a hero image.
 *
 * Fills its positioned parent. `colors` are the light pools, placed at
 * `spots` (x/y in %), over the `base` colour. The grain is SVG noise blended
 * over the colour, so it costs no image download. Static, so nothing to
 * reduce for motion.
 *
 *   <div class="relative h-96 overflow-hidden rounded-3xl">
 *     <GrainGradient colors={["#f4b183", "#c96f4a", "#7d8a52"]} base="#3b2a20" />
 *   </div>
 */
import { type JSX, createUniqueId, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

export type GrainGradientProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Colours of the light pools, brightest first. */
  colors?: string[];
  /** Where each pool sits, as [x%, y%]. Defaults spread them out. */
  spots?: Array<[number, number]>;
  /** The colour under everything. */
  base?: string;
  /** Grain strength, 0–1. */
  grain?: number;
};

const SPOTS: Array<[number, number]> = [
  [25, 20],
  [80, 35],
  [45, 85],
  [90, 90],
];

export function GrainGradient(props: GrainGradientProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "style",
    "colors",
    "spots",
    "base",
    "grain",
  ]);
  const id = createUniqueId();
  const background = () => {
    const colors = local.colors ?? [
      "oklch(0.85 0.1 70)",
      "oklch(0.65 0.14 40)",
      "oklch(0.6 0.08 120)",
    ];
    const spots = local.spots ?? SPOTS;
    return [
      ...colors.map((color, i) => {
        const [x, y] = spots[i % spots.length]!;
        return `radial-gradient(at ${x}% ${y}%, ${color} 0, transparent 60%)`;
      }),
      local.base ?? "oklch(0.35 0.05 50)",
    ].join(", ");
  };

  return (
    <div
      aria-hidden="true"
      data-slot="grain-gradient"
      class={cn("pointer-events-none absolute inset-0 overflow-hidden", local.class)}
      style={{
        background: background(),
        ...(typeof local.style === "object" ? local.style : {}),
      }}
      {...rest}
    >
      <svg
        class="absolute inset-0 size-full mix-blend-overlay"
        style={{ opacity: local.grain ?? 0.55 }}
      >
        <filter id={`grain-${id}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${id})`} />
      </svg>
    </div>
  );
}
