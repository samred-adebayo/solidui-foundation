/**
 * OrbitDiagram — small outlined-circle diagrams for "how it works" steps, in
 * the current text colour, with slow, quiet motion.
 *
 *   sequence  circles growing left to right, each pulsing in turn (spawn, scale)
 *   orbit     satellites circling a filled centre (coordinate, orchestrate)
 *   focus     a row of small circles leading to one large ringed circle (review, audit)
 *
 * Pure SVG and CSS (orbit-diagram.css); still under reduced motion. Decorative,
 * so it is hidden from assistive tech; the step's own text carries the meaning.
 */
import { For, type JSX, Match, Switch, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

import "./orbit-diagram.css";

export type OrbitDiagramProps = JSX.SvgSVGAttributes<SVGSVGElement> & {
  variant: "sequence" | "orbit" | "focus";
};

export function OrbitDiagram(props: OrbitDiagramProps) {
  const [local, rest] = splitProps(props, ["class", "variant"]);

  return (
    <svg
      viewBox="0 0 240 120"
      fill="none"
      stroke="currentColor"
      stroke-width="1"
      aria-hidden="true"
      data-slot="orbit-diagram"
      class={cn("orbit-diagram w-full text-foreground/40", local.class)}
      {...rest}
    >
      <Switch>
        <Match when={local.variant === "sequence"}>
          <For each={[6, 12, 20, 30]}>
            {(r, i) => (
              <circle
                class="orbit-pulse"
                style={{ "animation-delay": `${i() * 0.5}s` }}
                cx={[22, 58, 106, 176][i()]}
                cy="60"
                r={r}
                fill={i() === 0 ? "currentColor" : "none"}
              />
            )}
          </For>
        </Match>
        <Match when={local.variant === "orbit"}>
          <circle cx="120" cy="60" r="40" stroke-dasharray="2 4" />
          <circle cx="120" cy="60" r="12" fill="currentColor" />
          <g class="orbit-spin">
            <For each={[0, 60, 120, 180, 240, 300]}>
              {(angle) => (
                <circle
                  cx={120 + 40 * Math.cos((angle * Math.PI) / 180)}
                  cy={60 + 40 * Math.sin((angle * Math.PI) / 180)}
                  r="9"
                  class="fill-background"
                />
              )}
            </For>
          </g>
        </Match>
        <Match when={local.variant === "focus"}>
          <For each={[0, 1, 2, 3]}>
            {(i) => <circle cx={28 + i * 22} cy="60" r="8" />}
          </For>
          <circle class="orbit-ring" cx="178" cy="60" r="36" />
          <circle cx="178" cy="60" r="26" fill="currentColor" />
          <circle cx="226" cy="60" r="8" />
        </Match>
      </Switch>
    </svg>
  );
}
