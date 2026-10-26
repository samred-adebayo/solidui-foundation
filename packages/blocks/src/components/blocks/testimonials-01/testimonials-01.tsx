/**
 * Testimonials 01 — quote cards in two scrolling rows that move in opposite
 * directions, edge-faded, pausing on hover so a card can be read.
 *
 * Built on the Marquee effect, so motion stops under reduced motion and screen
 * readers hear each row once. Split your quotes across ROW_ONE and ROW_TWO;
 * names, roles and quotes are placeholders.
 */
import { For } from "solid-js";

import { Marquee } from "@/components/effects/marquee";

type Quote = { quote: string; name: string; role: string };

const ROW_ONE: Quote[] = [
  {
    quote: "We replaced three internal tools in a week. Nobody has asked for them back.",
    name: "Priya Raman",
    role: "Head of Platform, Halyard",
  },
  {
    quote: "Onboarding went from a two-day checklist to one afternoon.",
    name: "Marcus Lee",
    role: "Engineering Manager, Quillbase",
  },
  {
    quote: "The docs answer the question I was about to ask, every time.",
    name: "Sofia Alvarez",
    role: "Staff Engineer, Orbitly",
  },
  {
    quote: "Our on-call pages dropped by half in the first month.",
    name: "Daniel Okafor",
    role: "SRE Lead, Tessellate",
  },
];

const ROW_TWO: Quote[] = [
  {
    quote: "It is the rare tool the whole team opens without being reminded to.",
    name: "Hannah Becker",
    role: "Product Lead, Brightmoss",
  },
  {
    quote: "Support replied in minutes, with a fix, on a Sunday.",
    name: "Kenji Watanabe",
    role: "CTO, Northwall",
  },
  {
    quote: "We shipped our biggest launch of the year without a single rollback.",
    name: "Amara Nwosu",
    role: "VP Engineering, Cobalt Labs",
  },
  {
    quote: "Finally, pricing that our finance team can actually forecast.",
    name: "Lucas Moreau",
    role: "COO, Fieldnote",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");

function Card(props: Quote) {
  return (
    <figure class="flex w-80 shrink-0 flex-col justify-between gap-5 rounded-2xl border border-border bg-muted/30 p-6">
      <blockquote class="text-sm leading-relaxed text-pretty text-foreground">
        “{props.quote}”
      </blockquote>
      <figcaption class="flex items-center gap-3">
        <span class="grid size-9 place-items-center rounded-full bg-brand/12 text-xs font-semibold text-brand">
          {initials(props.name)}
        </span>
        <span>
          <span class="block text-sm font-medium text-foreground">{props.name}</span>
          <span class="block text-xs text-muted-foreground">{props.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimonials01() {
  return (
    <section class="overflow-hidden bg-background py-24">
      <div class="mx-auto max-w-2xl px-6 text-center">
        <p class="text-sm font-medium text-brand">Loved by builders</p>
        <h2 class="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
          Teams switch for the speed. They stay for the calm.
        </h2>
      </div>

      <div class="mt-14 flex flex-col gap-4">
        <Marquee duration={60} gap="1rem">
          <For each={ROW_ONE}>{(q) => <Card {...q} />}</For>
        </Marquee>
        <Marquee duration={60} gap="1rem" reverse>
          <For each={ROW_TWO}>{(q) => <Card {...q} />}</For>
        </Marquee>
      </div>
    </section>
  );
}
