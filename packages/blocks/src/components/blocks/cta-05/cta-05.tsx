/**
 * CTA 05 — a closing invitation with real next steps: a serif headline, a
 * line of support and the firm's contact details on one side; on the other,
 * a warm grain panel with a frosted card of open intro slots. Pick a slot and
 * request it, and the card confirms.
 *
 * The slots and request are local state only; wire the request to your
 * calendar or form handler. Placeholder details for a made-up firm,
 * Northfield.
 */
import Check from "lucide-solid/icons/check";
import { For, Show, createSignal } from "solid-js";

import { GrainGradient } from "@/components/effects/grain-gradient";
import { Button } from "@/components/ui/button";

const SLOTS = ["Tue 10:00", "Tue 15:30", "Wed 09:00", "Thu 11:30", "Fri 14:00"];

const CONTACT = [
  ["Email", "hello@northfield.example"],
  ["Phone", "+44 20 0000 0000"],
  ["Offices", "London · Lisbon · New York"],
];

export function Cta05() {
  const [slot, setSlot] = createSignal(SLOTS[0]!);
  const [requested, setRequested] = createSignal(false);

  return (
    <section class="bg-background py-24">
      <div class="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 class="font-serif text-5xl leading-[1.05] tracking-tight text-balance text-foreground sm:text-7xl">
            Let's talk about <em>what's next</em>.
          </h2>
          <p class="mt-6 max-w-md text-lg text-pretty text-muted-foreground">
            A free 30-minute intro with a partner. No deck needed, just the decision on
            your mind.
          </p>
          <dl class="mt-10 grid gap-4 sm:grid-cols-3">
            <For each={CONTACT}>
              {([label, value]) => (
                <div class="border-t border-border pt-3">
                  <dt class="text-xs text-muted-foreground">{label}</dt>
                  <dd class="mt-1 text-sm text-foreground">{value}</dd>
                </div>
              )}
            </For>
          </dl>
        </div>

        <div class="relative isolate flex min-h-[26rem] items-center justify-center overflow-hidden rounded-[2rem] p-6">
          <GrainGradient
            class="-z-10"
            colors={["oklch(0.86 0.1 80)", "oklch(0.65 0.13 35)", "oklch(0.55 0.08 120)"]}
            spots={[
              [20, 15],
              [85, 60],
              [30, 100],
            ]}
            base="oklch(0.33 0.05 40)"
          />
          <div class="w-full max-w-sm rounded-3xl border border-white/20 bg-black/25 p-5 text-white shadow-2xl backdrop-blur-xl">
            <Show
              when={!requested()}
              fallback={
                <div
                  class="flex flex-col items-center py-8 text-center"
                  aria-live="polite"
                >
                  <span class="flex size-12 items-center justify-center rounded-full bg-brand text-brand-foreground">
                    <Check class="size-5" stroke-width={3} />
                  </span>
                  <p class="mt-4 font-serif text-2xl">Requested for {slot()}</p>
                  <p class="mt-1 text-sm text-white/75">
                    We'll confirm by email within the hour.
                  </p>
                  <button
                    type="button"
                    class="mt-4 text-xs text-white/75 underline underline-offset-4 hover:text-white"
                    onClick={() => setRequested(false)}
                  >
                    Pick another time
                  </button>
                </div>
              }
            >
              <p class="text-sm font-medium">Next intro slots</p>
              <p class="text-xs text-white/70">30 minutes · video or in person</p>
              <div
                class="mt-4 flex flex-wrap gap-2"
                role="radiogroup"
                aria-label="Intro slot"
              >
                <For each={SLOTS}>
                  {(item) => (
                    <button
                      type="button"
                      role="radio"
                      aria-checked={slot() === item}
                      onClick={() => setSlot(item)}
                      class={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${slot() === item ? "border-white bg-white text-black" : "border-white/30 hover:bg-white/15"}`}
                    >
                      {item}
                    </button>
                  )}
                </For>
              </div>
              <Button
                class="mt-6 w-full rounded-full bg-brand text-brand-foreground hover:bg-brand/85"
                onClick={() => setRequested(true)}
              >
                Request {slot()}
              </Button>
            </Show>
          </div>
        </div>
      </div>
    </section>
  );
}
