/**
 * Hero 03 — centred copy above a hub diagram: sources on the left flow through
 * a central hub to destinations on the right, along animated dashed paths.
 *
 * The diagram is one SVG with a fixed viewBox, so it scales as a unit at every
 * width. Text inside it uses the page font and token colours. The flow
 * animation is CSS (hero-03.css) and stops under reduced motion. Placeholder
 * copy for a made-up product; change the labels in SOURCES and DESTINATIONS.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import { For } from "solid-js";

import { PatternBackground } from "@/components/effects/pattern-background";
import { Button } from "@/components/ui/button";

import "./hero-03.css";

const SOURCES = ["Database", "Payments", "Webhooks"];
const DESTINATIONS = ["Warehouse", "Alerts", "Dashboards"];
const ROWS = [80, 200, 320];

/** A node: a rounded box with a centred label. */
function Node(props: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect
        x={props.x - 80}
        y={props.y - 22}
        width="160"
        height="44"
        rx="10"
        class="fill-background stroke-border"
        stroke-width="1"
      />
      <text
        x={props.x}
        y={props.y + 5}
        text-anchor="middle"
        class="fill-foreground text-[14px] font-medium"
      >
        {props.label}
      </text>
    </g>
  );
}

export function Hero03() {
  return (
    <section class="relative isolate overflow-hidden bg-background">
      <PatternBackground variant="dots" size={20} fade="top" class="text-foreground/15" />

      <div class="relative mx-auto flex max-w-6xl flex-col items-center px-6 pt-24 pb-16 text-center sm:pt-32">
        <p class="text-sm font-medium text-brand">Conduit</p>
        <h1 class="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-6xl sm:leading-[1.05]">
          Every source in. Every tool out. One pipeline.
        </h1>
        <p class="mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
          Connect the systems you already run, and Conduit keeps every downstream tool in
          sync, with retries, ordering and replay handled for you.
        </p>
        <div class="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button
            variant="default"
            size="lg"
            class="h-11 px-5 text-base"
            asChild={(p) => <a href="#connect" {...p()} />}
          >
            Connect a source
            <ArrowRight />
          </Button>
          <Button
            variant="outline"
            size="lg"
            class="h-11 px-5 text-base"
            asChild={(p) => <a href="#integrations" {...p()} />}
          >
            Browse integrations
          </Button>
        </div>

        <svg
          viewBox="0 0 1000 400"
          class="mt-16 w-full max-w-5xl"
          role="img"
          aria-label={`${SOURCES.join(", ")} flow through Conduit to ${DESTINATIONS.join(", ")}`}
        >
          <For each={ROWS}>
            {(y, i) => (
              <>
                <path
                  d={`M200 ${y} C 320 ${y}, 320 200, 420 200`}
                  class="hero-03-flow stroke-brand/50"
                  style={{ "animation-delay": `${i() * -0.4}s` }}
                />
                <path
                  d={`M580 200 C 680 200, 680 ${y}, 800 ${y}`}
                  class="hero-03-flow stroke-brand/50"
                  style={{ "animation-delay": `${i() * -0.4 - 0.2}s` }}
                />
              </>
            )}
          </For>

          <For each={SOURCES}>
            {(label, i) => <Node x={120} y={ROWS[i()]!} label={label} />}
          </For>
          <For each={DESTINATIONS}>
            {(label, i) => <Node x={880} y={ROWS[i()]!} label={label} />}
          </For>

          <rect x="420" y="150" width="160" height="100" rx="20" class="fill-brand" />
          <rect
            x="412"
            y="142"
            width="176"
            height="116"
            rx="26"
            class="hero-03-halo fill-none stroke-brand/30"
            stroke-width="2"
          />
          <text
            x="500"
            y="207"
            text-anchor="middle"
            class="fill-brand-foreground text-[20px] font-semibold"
          >
            Conduit
          </text>
        </svg>
      </div>
    </section>
  );
}
