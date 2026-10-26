/**
 * Services 02 — services as a numbered list of rows rather than cards: a
 * number, a serif title, a line of description and a round arrow, split by
 * rules. Hovering (or focusing) a row tints it with the brand colour and
 * fills the arrow.
 *
 * Edit SERVICES for your own. Placeholder copy for a made-up firm,
 * Northfield.
 */
import ArrowUpRight from "lucide-solid/icons/arrow-up-right";
import { For } from "solid-js";

const SERVICES = [
  {
    title: "Fundraising strategy",
    description: "When to raise, how much, from whom, and what to give up for it.",
  },
  {
    title: "Financial planning",
    description:
      "A model your board trusts and your team can actually run the company on.",
  },
  {
    title: "Board and governance",
    description: "Board packs, investor updates and the hard conversations in between.",
  },
  {
    title: "Mergers and acquisitions",
    description: "Buy-side and sell-side, from first approach to signed papers.",
  },
  {
    title: "Interim CFO",
    description: "A senior finance lead for the months before you hire your own.",
  },
];

export function Services02() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-7xl px-6">
        <div class="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <p class="text-sm text-muted-foreground">What we do</p>
          <h2 class="font-serif text-4xl leading-tight tracking-tight text-balance text-foreground sm:text-6xl">
            Five ways we work <em>alongside</em> founders
          </h2>
        </div>

        <ul class="mt-14 border-b border-border">
          <For each={SERVICES}>
            {(service, i) => (
              <li class="border-t border-border">
                <a
                  href="#contact"
                  class="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 gap-y-2 rounded-2xl px-2 py-6 transition-colors outline-none hover:bg-brand/15 focus-visible:bg-brand/15 sm:px-4 lg:grid-cols-[3rem_1fr_1.2fr_auto] lg:gap-x-8"
                >
                  <span class="font-mono text-xs text-muted-foreground">0{i() + 1}</span>
                  <span class="font-serif text-2xl text-foreground sm:text-3xl">
                    {service.title}
                  </span>
                  <span class="col-start-2 text-sm text-pretty text-muted-foreground lg:col-start-3 lg:row-start-1">
                    {service.description}
                  </span>
                  <span class="col-start-3 row-span-2 row-start-1 flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground group-focus-visible:bg-brand group-focus-visible:text-brand-foreground lg:col-start-4 lg:row-span-1">
                    <ArrowUpRight class="size-4" />
                  </span>
                </a>
              </li>
            )}
          </For>
        </ul>
      </div>
    </section>
  );
}
