/**
 * Hero 01 — announcement pill, gradient headline, two calls to action, and a
 * scrolling "trusted by" row, over a faded grid lit by a pointer spotlight.
 *
 * Everything is placeholder copy for a made-up product; replace the strings and
 * hrefs. Colours come from tokens (brand, foreground, muted-foreground, border),
 * so the section follows the theme.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import { For } from "solid-js";

import { Marquee } from "@/components/effects/marquee";
import { PatternBackground } from "@/components/effects/pattern-background";
import { Spotlight } from "@/components/effects/spotlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const LOGOS = [
  "Orbital",
  "Fernhill",
  "Saltbox",
  "Tidepool",
  "Brightwater",
  "Copperline",
  "Mosaic",
  "Ridgeway",
];

export function Hero01() {
  return (
    <section class="relative isolate overflow-hidden bg-background">
      <PatternBackground variant="grid" size={56} class="text-foreground/[0.07]" />
      <Spotlight size={600} strength={18} />

      <div class="relative mx-auto flex max-w-5xl flex-col items-center px-6 pt-24 pb-20 text-center sm:pt-32">
        <a
          href="#changelog"
          class="group inline-flex items-center gap-2 rounded-full border border-border bg-background/70 py-1 pr-3 pl-1 text-sm text-muted-foreground backdrop-blur transition-colors hover:text-foreground"
        >
          <Badge variant="brand" class="rounded-full">
            New
          </Badge>
          Usage-based billing is live
          <ArrowRight class="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>

        <h1 class="mt-7 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-6xl sm:leading-[1.05]">
          Ship the product,{" "}
          <span class="bg-linear-to-r from-brand to-foreground bg-clip-text text-transparent">
            not the plumbing
          </span>
        </h1>

        <p class="mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
          Relay runs auth, billing and background jobs for you, so your team spends the
          week on the parts customers actually notice.
        </p>

        <div class="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Button
            variant="brand"
            size="lg"
            class="h-11 px-5 text-base"
            asChild={(p) => <a href="#start" {...p()} />}
          >
            Start building
            <ArrowRight />
          </Button>
          <Button
            variant="outline"
            size="lg"
            class="h-11 px-5 text-base"
            asChild={(p) => <a href="#demo" {...p()} />}
          >
            Book a demo
          </Button>
        </div>

        <p class="mt-20 text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Trusted by teams at
        </p>
        <Marquee class="mt-6 w-full max-w-3xl" duration={32} gap="3.5rem">
          <For each={LOGOS}>
            {(name) => (
              <span class="text-lg font-semibold tracking-tight whitespace-nowrap text-muted-foreground/70">
                {name}
              </span>
            )}
          </For>
        </Marquee>
      </div>
    </section>
  );
}
