/**
 * Testimonials 03 — one quote with its numbers, between guide rails: the quote
 * (its key phrase set in the serif) and the person on the left, three results
 * stacked on the right, separated by dashed lines.
 *
 * Placeholder person, company and figures for a made-up product, Keystone.
 */
import { For } from "solid-js";

import { GuideRails } from "@/components/effects/guide-rails";

const STATS = [
  { value: "−63%", label: "contract bugs reaching production" },
  { value: "11 min", label: "from schema to a working mock" },
  { value: "4.1M", label: "requests tested every day" },
];

export function Testimonials03() {
  return (
    <section class="bg-background">
      <GuideRails>
        <div class="grid lg:grid-cols-[1.5fr_1fr]">
          <figure class="px-6 py-16 lg:border-r lg:border-dashed lg:border-border lg:py-20">
            <blockquote class="text-2xl leading-snug font-medium tracking-tight text-balance text-foreground sm:text-3xl">
              “We used to find out an endpoint changed when the mobile app crashed.{" "}
              <span class="font-serif font-normal text-brand italic">
                Now the contract tells us first,
              </span>{" "}
              and the fix ships before anyone files a ticket.”
            </blockquote>
            <figcaption class="mt-8 flex items-center gap-3">
              <span class="grid size-10 place-items-center rounded-full bg-brand/12 text-sm font-semibold text-brand">
                NO
              </span>
              <span>
                <span class="block text-sm font-semibold text-foreground">
                  Nadia Osei
                </span>
                <span class="block text-sm text-muted-foreground">
                  Platform lead, Tidewater
                </span>
              </span>
            </figcaption>
          </figure>
          <dl class="grid border-t border-dashed border-border lg:border-t-0">
            <For each={STATS}>
              {(stat) => (
                <div class="border-b border-dashed border-border px-6 py-6 last:border-b-0">
                  <dt class="text-sm text-muted-foreground">{stat.label}</dt>
                  <dd class="mt-1 text-4xl font-semibold tracking-tight text-foreground tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              )}
            </For>
          </dl>
        </div>
      </GuideRails>
    </section>
  );
}
