/**
 * Hero 14 — an editorial hero for an advisory firm: a large serif headline
 * with one italic word, a short pitch and two actions, then a wide warm
 * "photograph" (a grain gradient, nothing to license) with frosted fact chips
 * and a chat with an advisor laid over it.
 *
 * The chat shows the advisor typing for a moment before the reply lands, the
 * first time it scrolls into view (it renders complete on the server and
 * under reduced motion). Placeholder copy for a made-up firm, Northfield.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import { For, Show, createSignal, onCleanup, onMount } from "solid-js";

import { GrainGradient } from "@/components/effects/grain-gradient";
import { Button } from "@/components/ui/button";

const FACTS = ["£1.2bn raised by clients", "140 companies advised", "Since 2012"];

function Chat() {
  let el!: HTMLDivElement;
  const [replied, setReplied] = createSignal(true);

  onMount(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setReplied(false);
        timer = setTimeout(() => setReplied(true), 1800);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    onCleanup(() => {
      observer.disconnect();
      clearTimeout(timer);
    });
  });

  return (
    <div
      ref={el}
      class="w-full max-w-sm rounded-3xl border border-white/20 bg-black/25 p-4 text-left text-white shadow-2xl backdrop-blur-xl"
    >
      <div class="flex items-center gap-3">
        <span class="flex size-9 items-center justify-center rounded-full bg-brand text-xs font-semibold text-brand-foreground">
          PS
        </span>
        <div>
          <p class="text-sm font-medium">Priya Shah</p>
          <p class="text-xs text-white/70">Partner, your advisor</p>
        </div>
        <span class="ml-auto size-2 rounded-full bg-brand" />
      </div>
      <div class="mt-4 flex flex-col gap-2 text-sm" aria-live="polite">
        <p class="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-white/90 px-3.5 py-2 text-black">
          We have two term sheets. One is higher, the other gives us a better board.
          Thoughts?
        </p>
        <Show
          when={replied()}
          fallback={
            <span class="flex w-14 items-center gap-1 rounded-2xl rounded-bl-sm bg-black/25 px-3.5 py-3">
              <For each={[0, 150, 300]}>
                {(delay) => (
                  <span
                    class="size-1.5 animate-bounce rounded-full bg-white/80"
                    style={{ "animation-delay": `${delay}ms` }}
                  />
                )}
              </For>
              <span class="sr-only">Priya is typing</span>
            </span>
          }
        >
          <p class="max-w-[85%] animate-in rounded-2xl rounded-bl-sm bg-black/25 px-3.5 py-2 duration-500 fade-in slide-in-from-bottom-1">
            Let's model both across your next two rounds. The board matters more than the
            headline here. Comparison by 4pm.
          </p>
        </Show>
      </div>
    </div>
  );
}

export function Hero14() {
  return (
    <section class="bg-background pt-12 pb-24 sm:pt-20">
      <div class="mx-auto max-w-7xl px-6">
        <p class="text-sm text-muted-foreground">
          Independent advisory for founder-led companies
        </p>
        <h1 class="mt-5 max-w-5xl font-serif text-5xl leading-[1.02] tracking-tight text-balance text-foreground sm:text-7xl lg:text-8xl">
          Clear advice for the decisions that <em>shape</em> your company.
        </h1>
        <div class="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p class="max-w-md text-lg text-pretty text-muted-foreground">
            Fundraising, finance and the board, from partners who have sat on your side of
            the table. One team, from first round to exit.
          </p>
          <div class="flex flex-wrap items-center gap-5">
            <Button
              size="lg"
              class="h-12 rounded-full bg-brand px-6 text-base text-brand-foreground hover:bg-brand/85"
              asChild={(p) => <a href="#contact" {...p()} />}
            >
              Book an intro <ArrowRight />
            </Button>
            <a
              href="#services"
              class="text-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              What we do
            </a>
          </div>
        </div>
      </div>

      <div class="mx-auto mt-14 max-w-7xl px-3 sm:px-6">
        <div class="relative isolate flex min-h-[34rem] flex-col justify-between gap-10 overflow-hidden rounded-[2rem] p-5 sm:p-8 lg:flex-row lg:items-end">
          <GrainGradient
            class="-z-10"
            colors={[
              "oklch(0.88 0.09 75)",
              "oklch(0.68 0.15 40)",
              "oklch(0.55 0.09 125)",
              "oklch(0.45 0.08 30)",
            ]}
            spots={[
              [72, 18],
              [30, 45],
              [12, 95],
              [95, 95],
            ]}
            base="oklch(0.32 0.05 45)"
          />
          <ul class="flex flex-wrap gap-2 self-start">
            <For each={FACTS}>
              {(fact) => (
                <li class="rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-sm text-white backdrop-blur-md">
                  {fact}
                </li>
              )}
            </For>
          </ul>
          <Chat />
        </div>
      </div>
    </section>
  );
}
