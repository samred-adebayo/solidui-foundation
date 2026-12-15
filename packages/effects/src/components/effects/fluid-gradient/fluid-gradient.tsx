/**
 * FluidGradient — a few large, heavily blurred colour fields drifting slowly
 * behind a section, so the background reads as one soft, moving wash.
 *
 * Colours are any CSS colours, tokens included (`var(--brand)`). Each field
 * drifts on its own loop and offset, so the motion never visibly repeats in
 * sync. Under reduced motion the fields hold still. Keyframes live in
 * fluid-gradient.css.
 */
import { For, type JSX, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

import "./fluid-gradient.css";

export type FluidGradientProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** One field per colour. Three or four reads best. */
  colors?: string[];
  /** Blur radius, in px. Lower shows the shapes; higher melts them together. */
  blur?: number;
  /** Seconds for one drift loop. */
  duration?: number;
};

/** Where each field starts, and how big it is, as % of the parent. */
const FIELDS = [
  { x: 10, y: 0, size: 55 },
  { x: 55, y: 10, size: 50 },
  { x: 30, y: 45, size: 60 },
  { x: 70, y: 50, size: 45 },
];

export function FluidGradient(props: FluidGradientProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "colors",
    "blur",
    "duration",
    "style",
  ]);
  const colors = () =>
    local.colors ?? [
      "var(--brand)",
      "color-mix(in oklch, var(--brand) 40%, var(--background))",
      "oklch(0.75 0.14 200)",
    ];

  return (
    <div
      aria-hidden="true"
      data-slot="fluid-gradient"
      class={cn("pointer-events-none absolute inset-0 overflow-hidden", local.class)}
      style={{
        "--fluid-blur": `${local.blur ?? 90}px`,
        "--fluid-duration": `${local.duration ?? 24}s`,
        ...(typeof local.style === "object" ? local.style : {}),
      }}
      {...rest}
    >
      <For each={colors()}>
        {(color, i) => {
          const field = () => FIELDS[i() % FIELDS.length]!;
          return (
            <div
              class="fluid-gradient-field"
              style={{
                background: color,
                left: `${field().x}%`,
                top: `${field().y}%`,
                width: `${field().size}%`,
                "animation-delay": `${i() * -6}s`,
                "animation-direction": i() % 2 ? "alternate-reverse" : "alternate",
              }}
            />
          );
        }}
      </For>
    </div>
  );
}
