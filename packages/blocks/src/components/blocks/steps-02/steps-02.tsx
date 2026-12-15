/**
 * Steps 02 — four steps arranged around the product: two cards on each side
 * of a centre emblem (slowly turning dashed rings around the agent), joined to
 * it by dashed lines. Mono step numbers, a heading revealed letter by letter.
 * On small screens the emblem sits on top and the steps stack below.
 *
 * Edit STEPS for your own four. Placeholder copy for a made-up product,
 * Errand.
 */
import Sparkles from "lucide-solid/icons/sparkles";
import { For } from "solid-js";

import { TextReveal } from "@/components/effects/text-reveal";

const STEPS = [
  {
    title: "Tell it",
    description:
      'Text, email or forward anything: "find me a dentist before 10 on a weekday".',
  },
  {
    title: "It plans",
    description:
      "Errand breaks the job down and checks your calendar, budget and preferences.",
  },
  {
    title: "You approve",
    description:
      "Anything that spends money or speaks for you waits for one tap from you.",
  },
  {
    title: "It's done",
    description: "Bookings, receipts and confirmations land in one tidy log.",
  },
];

function Step(props: { index: number }) {
  const step = () => STEPS[props.index]!;
  return (
    <div class="relative rounded-2xl border border-border bg-background p-6 shadow-xs">
      <p class="font-mono text-[11px] tracking-[0.2em] text-brand uppercase">
        Step 0{props.index + 1}
      </p>
      <h3 class="mt-3 text-xl font-semibold text-foreground">{step().title}</h3>
      <p class="mt-2 text-sm text-pretty text-muted-foreground">{step().description}</p>
    </div>
  );
}

function Emblem() {
  return (
    <div class="relative mx-auto flex size-60 items-center justify-center">
      <div class="absolute inset-0 animate-[spin_60s_linear_infinite] rounded-full border border-dashed border-brand/40 motion-reduce:animate-none">
        <span class="absolute top-1/2 -left-1.5 size-3 rounded-full bg-brand" />
      </div>
      <div class="absolute inset-8 animate-[spin_40s_linear_infinite_reverse] rounded-full border border-dashed border-border motion-reduce:animate-none">
        <span class="absolute -top-1 left-1/2 size-2 rounded-full bg-foreground/40" />
      </div>
      <div class="absolute inset-16 rounded-full bg-brand/10" />
      <span class="relative flex size-16 items-center justify-center rounded-2xl bg-brand text-brand-foreground shadow-lg">
        <Sparkles class="size-7" />
      </span>
    </div>
  );
}

export function Steps02() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-6xl px-6">
        <div class="mx-auto max-w-2xl text-center">
          <p class="font-mono text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
            [ How it works ]
          </p>
          <h2 class="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            <TextReveal by="letter" text="One message. Four steps. Zero hold music." />
          </h2>
        </div>

        <div class="relative mt-16 grid gap-6 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-10">
          {/* Dashed links from each card to the emblem, on large screens. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            class="pointer-events-none absolute inset-0 hidden size-full text-border lg:block"
          >
            <For
              each={[
                [20, 25],
                [20, 75],
                [80, 25],
                [80, 75],
              ]}
            >
              {([x, y]) => (
                <line
                  x1={x}
                  y1={y}
                  x2="50"
                  y2="50"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-dasharray="5 5"
                  vector-effect="non-scaling-stroke"
                />
              )}
            </For>
          </svg>
          <div class="flex flex-col gap-6 lg:order-1 lg:gap-16">
            <Step index={0} />
            <Step index={1} />
          </div>
          <div class="-order-1 lg:order-2">
            <Emblem />
          </div>
          <div class="flex flex-col gap-6 lg:order-3 lg:gap-16">
            <Step index={2} />
            <Step index={3} />
          </div>
        </div>
      </div>
    </section>
  );
}
