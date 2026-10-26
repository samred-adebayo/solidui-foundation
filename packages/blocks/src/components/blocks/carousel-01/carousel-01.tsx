/**
 * Carousel 01 — a row of softly tinted use-case cards that scrolls sideways
 * and snaps card by card, with previous / next buttons that disable at the
 * ends. Each card has a mono category, a title, the request as a message
 * bubble, and what came back.
 *
 * Plain CSS scroll snapping, so it also swipes on touch and scrolls with a
 * trackpad. Edit CARDS for your own; the tints read in both themes.
 * Placeholder copy for a made-up product, Errand.
 */
import ArrowLeft from "lucide-solid/icons/arrow-left";
import ArrowRight from "lucide-solid/icons/arrow-right";
import Check from "lucide-solid/icons/check";
import { For, createSignal, onMount } from "solid-js";

import { Button } from "@/components/ui/button";

const TINTS = {
  lilac: "bg-[oklch(0.8_0.08_300/0.22)]",
  peach: "bg-[oklch(0.82_0.09_55/0.25)]",
  mint: "bg-[oklch(0.82_0.08_165/0.25)]",
  sky: "bg-[oklch(0.8_0.07_235/0.25)]",
  sand: "bg-[oklch(0.84_0.06_85/0.3)]",
} as const;

const CARDS: Array<{
  category: string;
  title: string;
  request: string;
  outcome: string;
  tint: keyof typeof TINTS;
}> = [
  {
    category: "Admin",
    title: "Cancel what you forgot you pay for",
    request: "Find subscriptions I haven't used in 3 months and cancel them.",
    outcome: "4 cancelled, £61 a month saved",
    tint: "lilac",
  },
  {
    category: "Travel",
    title: "Trips planned around your calendar",
    request: "Weekend in Lisbon next month, under £400, window seat.",
    outcome: "Flights held and a hotel shortlist of 3",
    tint: "peach",
  },
  {
    category: "Health",
    title: "Appointments without the phone queue",
    request: "Dentist check-up, weekday, before 10am.",
    outcome: "Booked Thu 9:30, reminder set",
    tint: "mint",
  },
  {
    category: "Money",
    title: "Refunds chased until they land",
    request: "Streamly charged me twice in May. Sort it.",
    outcome: "£11.99 refunded in 4 days",
    tint: "sky",
  },
  {
    category: "Home",
    title: "Bills switched when the deal ends",
    request: "Tell me when the broadband deal ends and find a better one.",
    outcome: "Switched, same speed, £14 a month less",
    tint: "sand",
  },
  {
    category: "Family",
    title: "Birthdays that never sneak up",
    request: "Flowers for Mum every year, the week of her birthday.",
    outcome: "Scheduled, with a card in your words",
    tint: "lilac",
  },
];

export function Carousel01() {
  let track!: HTMLDivElement;
  const [atStart, setAtStart] = createSignal(true);
  const [atEnd, setAtEnd] = createSignal(false);

  const update = () => {
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
  };
  const page = (direction: 1 | -1) => {
    const card = track.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 16 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  onMount(update);

  return (
    <section class="overflow-hidden bg-background py-24">
      <div class="mx-auto max-w-6xl px-6">
        <div class="flex flex-wrap items-end gap-6">
          <div class="max-w-xl">
            <p class="font-mono text-[11px] tracking-[0.25em] text-muted-foreground uppercase">
              [ Use cases ]
            </p>
            <h2 class="mt-4 text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
              What people hand off first
            </h2>
          </div>
          <div class="ml-auto flex gap-2">
            <Button
              variant="outline"
              size="icon"
              class="rounded-full"
              aria-label="Previous"
              disabled={atStart()}
              onClick={() => page(-1)}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              class="rounded-full"
              aria-label="Next"
              disabled={atEnd()}
              onClick={() => page(1)}
            >
              <ArrowRight />
            </Button>
          </div>
        </div>

        <div
          ref={track}
          onScroll={update}
          class="mt-10 -mr-6 flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto pr-6 pb-2"
        >
          <For each={CARDS}>
            {(card) => (
              <article
                class={`flex w-[82%] shrink-0 snap-start flex-col rounded-3xl p-6 sm:w-80 ${TINTS[card.tint]}`}
              >
                <p class="font-mono text-[11px] tracking-[0.2em] text-foreground/60 uppercase">
                  {card.category}
                </p>
                <h3 class="mt-3 text-xl font-semibold text-balance text-foreground">
                  {card.title}
                </h3>
                <p class="mt-8 rounded-2xl rounded-bl-sm bg-background/80 p-4 font-mono text-xs leading-relaxed text-foreground">
                  {card.request}
                </p>
                <p class="mt-auto flex items-center gap-2 pt-6 text-sm font-medium text-foreground">
                  <span class="flex size-5 items-center justify-center rounded-full bg-foreground text-background">
                    <Check class="size-3" stroke-width={3} />
                  </span>
                  {card.outcome}
                </p>
              </article>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
