/**
 * Quote 01 — one client quote, large and in serif, set over a warm grain
 * gradient like a photograph, with the person in a frosted chip and three
 * frosted outcome chips along the bottom.
 *
 * The panel keeps white text in both themes. Placeholder quote, people and
 * outcomes for a made-up firm, Northfield.
 */
import { For } from "solid-js";

import { GrainGradient } from "@/components/effects/grain-gradient";

const OUTCOMES = [
  "Series B closed in 9 weeks",
  "2.4× step-up in valuation",
  "Founders kept the board",
];

export function Quote01() {
  return (
    <section class="bg-background px-3 py-12 sm:px-6">
      <figure class="relative isolate mx-auto flex min-h-[32rem] max-w-7xl flex-col justify-between gap-12 overflow-hidden rounded-[2rem] p-6 text-white sm:p-12">
        <GrainGradient
          class="-z-10"
          colors={["oklch(0.78 0.1 110)", "oklch(0.6 0.1 150)", "oklch(0.72 0.12 60)"]}
          spots={[
            [85, 15],
            [15, 80],
            [60, 100],
          ]}
          base="oklch(0.3 0.05 130)"
        />
        <blockquote class="max-w-4xl font-serif text-3xl leading-tight text-balance sm:text-5xl">
          “They told us not to take the bigger cheque. Two years on, it's the best
          decision we made, and we'd never have seen it alone.”
        </blockquote>
        <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <figcaption class="flex items-center gap-3 self-start rounded-full border border-white/25 bg-white/15 py-1.5 pr-5 pl-1.5 backdrop-blur-md">
            <span class="flex size-10 items-center justify-center rounded-full bg-white/85 text-sm font-semibold text-black">
              MO
            </span>
            <span>
              <span class="block text-sm font-medium">Marta Oliveira</span>
              <span class="block text-xs text-white/75">
                Co-founder and CEO, Fieldnote
              </span>
            </span>
          </figcaption>
          <ul class="flex flex-wrap gap-2">
            <For each={OUTCOMES}>
              {(outcome) => (
                <li class="rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-sm backdrop-blur-md">
                  {outcome}
                </li>
              )}
            </For>
          </ul>
        </div>
      </figure>
    </section>
  );
}
