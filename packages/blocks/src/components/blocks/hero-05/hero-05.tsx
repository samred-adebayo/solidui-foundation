/**
 * Hero 05 — a full-bleed dithered field behind left-aligned copy and an email
 * signup. The dither moves slowly and sits in the brand colour; the copy keeps
 * its own background so it stays readable over any frame of it.
 *
 * Placeholder copy for a made-up product. The form only prevents its default
 * submit; wire it to your signup endpoint.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";

import { DitherBackground } from "@/components/effects/dither-background";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Hero05() {
  return (
    <section class="relative isolate overflow-hidden bg-background">
      <DitherBackground cell={4} focus={0.25} class="text-brand/45" />
      <div class="pointer-events-none absolute inset-0 bg-linear-to-r from-background via-background/85 to-transparent" />

      <div class="relative mx-auto max-w-7xl px-6 py-28 sm:py-40">
        <div class="max-w-xl">
          <p class="font-mono text-xs tracking-widest text-brand uppercase">
            Beacon analytics
          </p>
          <h1 class="mt-5 text-5xl font-semibold tracking-tight text-balance text-foreground sm:text-7xl sm:leading-[0.98]">
            Signals, not noise.
          </h1>
          <p class="mt-6 text-base text-pretty text-muted-foreground sm:text-lg">
            Beacon watches every event your product sends and tells you the three that
            changed this week, and why.
          </p>

          <form
            class="mt-10 flex max-w-md flex-col gap-2 sm:flex-row"
            onSubmit={(event) => event.preventDefault()}
          >
            <label for="hero-05-email" class="sr-only">
              Work email
            </label>
            <Input
              id="hero-05-email"
              type="email"
              required
              placeholder="you@company.com"
              class="h-11 bg-background/90 text-base"
            />
            <Button
              type="submit"
              variant="brand"
              size="lg"
              class="h-11 shrink-0 px-5 text-base"
            >
              Join the beta
              <ArrowRight />
            </Button>
          </form>
          <p class="mt-3 text-xs text-muted-foreground">
            Free while in beta. No card required.
          </p>
        </div>
      </div>
    </section>
  );
}
