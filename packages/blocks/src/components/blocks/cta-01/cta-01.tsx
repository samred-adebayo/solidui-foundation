/**
 * CTA 01 — a closing call to action: a brand-coloured panel with a faded grid,
 * one headline, one line of support, and two buttons.
 *
 * The panel uses brand / brand-foreground, so it stays readable in both
 * themes (dark mode lightens the brand and darkens its foreground). The
 * buttons invert those two colours to sit on the panel. Placeholder copy.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";

import { PatternBackground } from "@/components/effects/pattern-background";
import { Button } from "@/components/ui/button";

export function Cta01() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-6xl px-6">
        <div class="relative isolate overflow-hidden rounded-3xl bg-brand px-6 py-16 text-center text-brand-foreground sm:px-16 sm:py-20">
          <PatternBackground
            variant="grid"
            size={40}
            fade="radial"
            class="text-brand-foreground/15"
          />
          <div
            aria-hidden="true"
            class="pointer-events-none absolute -top-24 left-1/2 h-64 w-[60%] -translate-x-1/2 rounded-full bg-brand-foreground/15 blur-3xl"
          />

          <div class="relative mx-auto max-w-2xl">
            <h2 class="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
              Start building in minutes, not sprints
            </h2>
            <p class="mt-5 text-base text-pretty opacity-80 sm:text-lg">
              Create a project, connect your app, and have it in front of users by the end
              of the day. Free until your team grows.
            </p>
            <div class="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                class="h-11 bg-brand-foreground px-5 text-base text-brand hover:bg-brand-foreground/90"
                asChild={(p) => <a href="#start" {...p()} />}
              >
                Get started free
                <ArrowRight />
              </Button>
              <Button
                variant="ghost"
                size="lg"
                class="h-11 border border-brand-foreground/30 px-5 text-base text-brand-foreground hover:bg-brand-foreground/10 hover:text-brand-foreground"
                asChild={(p) => <a href="#demo" {...p()} />}
              >
                Book a demo
              </Button>
            </div>
            <p class="mt-6 text-xs opacity-70">
              No credit card required · Cancel anytime
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
