/**
 * Statement 01 — one big centred line whose last phrase keeps changing: "Say
 * goodbye to" and then, in turn, each of the chores the product removes. A
 * short line of support and a call to action sit underneath, over a faint
 * pastel glow.
 *
 * Built on the WordRotator effect: the slot is as wide as the longest phrase,
 * so the heading never reflows, and it holds still under reduced motion. Edit
 * PHRASES for your own list. Placeholder copy for a made-up product, Tempo.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";

import { WordRotator } from "@/components/effects/word-rotator";
import { Button } from "@/components/ui/button";

const PHRASES = [
  "status meetings",
  "missed handoffs",
  "spreadsheet plans",
  "Friday surprises",
  "endless pings",
];

export function Statement01() {
  return (
    <section class="relative isolate overflow-hidden bg-background py-28">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-72 w-[80%] max-w-4xl -translate-1/2 rounded-full bg-gradient-to-r from-[oklch(0.82_0.1_300/0.3)] via-[oklch(0.85_0.1_350/0.25)] to-[oklch(0.87_0.1_60/0.3)] blur-3xl"
      />
      <div class="mx-auto max-w-4xl px-6 text-center">
        <h2 class="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
          Say goodbye to
          <br />
          <WordRotator
            words={PHRASES}
            align="center"
            class="font-serif font-normal text-brand italic"
          />
        </h2>
        <p class="mx-auto mt-6 max-w-lg text-base text-pretty text-muted-foreground sm:text-lg">
          Tempo keeps the plan, the people and the progress in one place, so the busywork
          around the work quietly disappears.
        </p>
        <Button
          size="lg"
          class="mt-10 h-12 rounded-full px-6 text-base"
          asChild={(p) => <a href="#start" {...p()} />}
        >
          Try Tempo free
          <ArrowRight />
        </Button>
      </div>
    </section>
  );
}
