/**
 * Testimonials 02 — one quote, given the whole section: a large pull quote
 * with its key phrase highlighted, the person behind it, and the result it
 * describes as a single number beside it.
 *
 * For a case-study moment on a landing page, where one strong quote does more
 * than a wall of short ones. Placeholder person, company and figures.
 */
import Quote from "lucide-solid/icons/quote";

import { PatternBackground } from "@/components/effects/pattern-background";

export function Testimonials02() {
  return (
    <section class="relative isolate overflow-hidden bg-background py-24 sm:py-32">
      <PatternBackground
        variant="dots"
        size={22}
        fade="radial"
        class="text-foreground/10"
      />

      <div class="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1fr_auto]">
        <figure>
          <Quote class="size-10 text-brand/40" aria-hidden="true" />
          <blockquote class="mt-6 text-2xl leading-snug font-medium tracking-tight text-balance text-foreground sm:text-4xl sm:leading-tight">
            “We used to spend the first week of every quarter rebuilding dashboards.{" "}
            <mark class="rounded-md bg-brand/12 px-1 text-brand">
              Now the numbers are just there
            </mark>
            , and that week goes to the product.”
          </blockquote>
          <figcaption class="mt-10 flex items-center gap-4">
            <span class="grid size-12 place-items-center rounded-full bg-muted text-sm font-semibold text-muted-foreground">
              ER
            </span>
            <span>
              <span class="block text-base font-semibold text-foreground">
                Elena Rossi
              </span>
              <span class="block text-sm text-muted-foreground">
                VP Product, Tessellate
              </span>
            </span>
          </figcaption>
        </figure>

        <div class="rounded-2xl border border-border bg-background/80 p-8 backdrop-blur lg:w-72">
          <p class="text-6xl font-semibold tracking-tight text-foreground tabular-nums">
            3<span class="text-brand">×</span>
          </p>
          <p class="mt-3 text-sm text-muted-foreground">
            faster from question to answer, measured across 40 product teams at
            Tessellate.
          </p>
          <a
            href="#case-study"
            class="mt-6 inline-block text-sm font-medium text-foreground underline underline-offset-4"
          >
            Read the case study
          </a>
        </div>
      </div>
    </section>
  );
}
