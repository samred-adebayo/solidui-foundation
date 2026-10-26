/**
 * Hero 11 — a personal-agent hero: a dusk sky over a dithered landscape whose
 * ridges drift slowly by, a mono eyebrow, a headline that appears letter by
 * letter, a waitlist form, and below it the agent's live activity feed.
 *
 * The feed plays a script: the running task finishes, the next one starts,
 * and the oldest scrolls off, on a loop. One item waits for approval;
 * Approve or Not now actually resolve it. The art panel is forced dark so the
 * sky reads the same in both themes. Placeholder copy for a made-up product,
 * Errand.
 */
import Check from "lucide-solid/icons/check";
import Hand from "lucide-solid/icons/hand";
import X from "lucide-solid/icons/x";
import { For, Match, Switch, createSignal, onCleanup, onMount } from "solid-js";

import { DitherBackground } from "@/components/effects/dither-background";
import { TextReveal } from "@/components/effects/text-reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

type Item = {
  id: number;
  status: "done" | "running" | "approval" | "declined";
  text: string;
  detail: string;
  time: string;
};

/** The script the feed loops through: each entry runs, then finishes as `result`. */
const SCRIPT = [
  {
    text: "Comparing flights to Lisbon",
    result: "Held TAP 07:40 on Fri for £96, free to cancel for 24h",
  },
  {
    text: "Finding a dentist slot before 10am",
    result: "Booked Dr. Amari, Thu 9:30, added to your calendar",
  },
  {
    text: "Disputing the double charge from Streamly",
    result: "Refund of £11.99 confirmed, lands in 3–5 days",
  },
  {
    text: "Ordering Mum's birthday flowers",
    result: "Peonies arrive Sat morning, card says what you wrote",
  },
];

const clock = (offset: number) => {
  const minutes = 9 * 60 + 12 + offset * 7;
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
};

function ActivityFeed() {
  let step = 1;
  let next = 10;
  const [items, setItems] = createSignal<Item[]>([
    {
      id: 1,
      status: "done",
      text: "Cancelled the unused gym membership",
      detail: "Saved £39 a month, confirmation in your inbox",
      time: clock(0),
    },
    {
      id: 2,
      status: "approval",
      text: "Renew car insurance with Lumen Mutual?",
      detail: "£412 a year, £68 less than your current quote",
      time: clock(1),
    },
    {
      id: 3,
      status: "running",
      text: SCRIPT[0]!.text,
      detail: "Working on it…",
      time: clock(2),
    },
  ]);

  const resolve = (id: number, approved: boolean) =>
    setItems((list) =>
      list.map((item) =>
        item.id === id
          ? {
              ...item,
              status: approved ? "done" : "declined",
              text: approved ? "Renewed car insurance with Lumen Mutual" : item.text,
              detail: approved
                ? "£412 a year, policy documents saved"
                : "Skipped. I'll ask again next month",
            }
          : item,
      ),
    );

  onMount(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const finished = SCRIPT[(step - 1) % SCRIPT.length]!;
      const upcoming = SCRIPT[step % SCRIPT.length]!;
      setItems((list) =>
        [
          ...list.map((item) =>
            item.status === "running"
              ? { ...item, status: "done" as const, detail: finished.result }
              : item,
          ),
          {
            id: next++,
            status: "running" as const,
            text: upcoming.text,
            detail: "Working on it…",
            time: clock(step + 2),
          },
        ].slice(-4),
      );
      step++;
    }, 4200);
    onCleanup(() => clearInterval(timer));
  });

  return (
    <div class="overflow-hidden rounded-2xl border border-border bg-background text-left shadow-2xl">
      <div class="flex items-center gap-3 border-b border-border px-5 py-3">
        <span class="relative flex size-2">
          <span class="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:animate-none" />
          <span class="relative inline-flex size-2 rounded-full bg-brand" />
        </span>
        <p class="text-sm font-medium text-foreground">Errand is working</p>
        <p class="ml-auto font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          Today
        </p>
      </div>
      <ul class="flex flex-col" aria-live="polite">
        <For each={items()}>
          {(item) => (
            <li class="flex animate-in gap-4 border-b border-border px-5 py-4 duration-500 fade-in slide-in-from-bottom-2 last:border-b-0">
              <span
                class={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full ${
                  item.status === "approval"
                    ? "bg-warning/15 text-warning"
                    : item.status === "declined"
                      ? "bg-muted text-muted-foreground"
                      : "bg-brand/12 text-brand"
                }`}
              >
                <Switch>
                  <Match when={item.status === "done"}>
                    <Check class="size-3.5" stroke-width={3} />
                  </Match>
                  <Match when={item.status === "running"}>
                    <Spinner class="size-3.5" />
                  </Match>
                  <Match when={item.status === "approval"}>
                    <Hand class="size-3.5" />
                  </Match>
                  <Match when={item.status === "declined"}>
                    <X class="size-3.5" />
                  </Match>
                </Switch>
              </span>
              <div class="min-w-0 flex-1">
                <p class="text-sm font-medium text-foreground">{item.text}</p>
                <p class="mt-0.5 text-sm text-muted-foreground">{item.detail}</p>
                {item.status === "approval" && (
                  <div class="mt-3 flex gap-2">
                    <Button
                      size="sm"
                      class="rounded-full"
                      onClick={() => resolve(item.id, true)}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      class="rounded-full"
                      onClick={() => resolve(item.id, false)}
                    >
                      Not now
                    </Button>
                  </div>
                )}
              </div>
              <span class="font-mono text-[11px] text-muted-foreground tabular-nums">
                {item.time}
              </span>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
}

export function Hero11() {
  return (
    <section class="bg-background px-3 pt-2 pb-24 sm:px-4">
      <div class="dark relative isolate overflow-hidden rounded-3xl bg-[linear-gradient(180deg,oklch(0.22_0.05_265)_0%,oklch(0.36_0.08_290)_42%,oklch(0.7_0.11_45)_100%)] px-6 pt-20 pb-72 text-center sm:pt-28 sm:pb-[26rem]">
        <DitherBackground
          field="terrain"
          cell={3}
          speed={0.6}
          sun={0.86}
          class="-z-10 text-[oklch(0.96_0.03_80/0.7)]"
        />
        <p class="font-mono text-[11px] tracking-[0.25em] text-white/70 uppercase">
          [ Personal agent · Early access ]
        </p>
        <h1 class="mx-auto mt-6 max-w-3xl text-5xl leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-7xl">
          <TextReveal
            by="letter"
            text={[
              { text: "Hand off the errands." },
              { text: "Keep your evenings.", class: "font-serif font-normal italic" },
            ]}
          />
        </h1>
        <p class="mx-auto mt-6 max-w-xl text-base text-pretty text-white/75 sm:text-lg">
          Errand books, cancels, compares, chases and renews for you. It asks before it
          spends a penny, and tells you when it's done.
        </p>
        <p class="mt-8 font-mono text-[11px] tracking-wider text-white/55">
          4,300 people ahead of you · invites go out weekly
        </p>
        <form
          id="waitlist-hero"
          class="mx-auto mt-4 flex max-w-md flex-col gap-2 sm:flex-row"
          onSubmit={(event) => event.preventDefault()}
        >
          <label for="hero-11-email" class="sr-only">
            Email address
          </label>
          <Input
            id="hero-11-email"
            type="email"
            required
            placeholder="you@email.com"
            class="h-11 rounded-full border-white/25 bg-black/30 px-5 text-white backdrop-blur-md placeholder:text-white/55"
          />
          <Button
            type="submit"
            class="h-11 rounded-full bg-white px-6 text-black hover:bg-white/90"
          >
            Join the waitlist
          </Button>
        </form>
      </div>

      <div class="relative mx-auto -mt-56 max-w-2xl px-3 sm:-mt-72">
        <ActivityFeed />
      </div>
    </section>
  );
}
