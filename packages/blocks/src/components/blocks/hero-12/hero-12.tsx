/**
 * Hero 12 — an AI builder hero: a two-tone headline, a prompt box with
 * example chips, and below it a store building itself between a coral and a
 * mint side panel.
 *
 * The build is a loop of four stages. Each stage fills in part of the store
 * (layout, product photos, copy and prices, checkout) while a status pill
 * shimmers "working…" and then ticks off. Pressing Build my store, or picking
 * an example, starts it again. Under reduced motion the finished store is
 * shown. The product "photos" are drawn shapes, nothing to license.
 * Placeholder copy for a made-up product, Storefront AI.
 */
import Check from "lucide-solid/icons/check";
import Sparkles from "lucide-solid/icons/sparkles";
import { For, type JSX, Show, createSignal, onCleanup, onMount } from "solid-js";

import { ShimmerText } from "@/components/effects/shimmer-text";
import { surfaceButton } from "@/components/effects/surface-button";
import { WindowFrame } from "@/components/effects/window-frame";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";

const EXAMPLES = [
  {
    label: "Ceramics",
    prompt: "A shop for small-batch ceramics. Earthy and calm, ships across the EU.",
  },
  {
    label: "Coffee",
    prompt: "Single-origin coffee subscriptions with tasting notes for every bag.",
  },
  {
    label: "Plants",
    prompt: "Rare houseplants with care guides, local delivery in London.",
  },
];

const STAGES = [
  { working: "Designing your layout", done: "Layout ready" },
  { working: "Generating product photos", done: "12 photos generated" },
  { working: "Writing product copy", done: "Copy in your voice" },
  { working: "Connecting payments", done: "Checkout is live" },
];

const PRODUCTS = [
  { name: "Speckled mug", price: "€28", hue: 40, shape: "mug" },
  { name: "Tall vase", price: "€64", hue: 160, shape: "vase" },
  { name: "Breakfast bowl", price: "€32", hue: 20, shape: "bowl" },
  { name: "Pour-over set", price: "€58", hue: 230, shape: "vase" },
] as const;

const SHAPES: Record<string, string> = {
  mug: "M30 34h34v30a10 10 0 0 1-10 10H40a10 10 0 0 1-10-10Zm34 8h6a8 8 0 0 1 0 16h-6",
  vase: "M42 22h16v8c0 6 10 10 10 24 0 12-8 22-18 22S32 66 32 54c0-14 10-18 10-24Z",
  bowl: "M24 44h52c0 16-12 28-26 28S24 60 24 44Z",
};

function ProductPhoto(props: { hue: number; shape: string }) {
  return (
    <svg viewBox="0 0 100 100" class="aspect-square w-full rounded-lg" aria-hidden="true">
      <rect width="100" height="100" fill={`oklch(0.9 0.05 ${props.hue})`} />
      <ellipse cx="50" cy="80" rx="26" ry="5" fill={`oklch(0.8 0.05 ${props.hue})`} />
      <path
        d={SHAPES[props.shape]}
        fill={
          props.shape === "mug"
            ? `oklch(0.65 0.09 ${props.hue})`
            : `oklch(0.62 0.1 ${props.hue})`
        }
        stroke={`oklch(0.5 0.08 ${props.hue})`}
        stroke-width="2.5"
        stroke-linejoin="round"
      />
    </svg>
  );
}

/** Content once the store has reached `stage`, a skeleton before. */
function Reveal(props: { when: boolean; fallback: JSX.Element; children: JSX.Element }) {
  return (
    <Show when={props.when} fallback={props.fallback}>
      <div class="animate-in duration-500 fade-in">{props.children}</div>
    </Show>
  );
}

function Store(props: { stage: number }) {
  return (
    <div class="bg-background p-4 text-left sm:p-6">
      <div class="flex items-center gap-4">
        <Reveal when={props.stage >= 1} fallback={<Skeleton class="h-5 w-24" />}>
          <p class="font-serif text-lg text-foreground italic">Clay &amp; Kiln</p>
        </Reveal>
        <div class="ml-auto flex items-center gap-4">
          <Reveal when={props.stage >= 3} fallback={<Skeleton class="h-3 w-32" />}>
            <p class="hidden gap-4 text-xs text-muted-foreground sm:flex">
              <span>Shop</span>
              <span>Journal</span>
              <span>About</span>
            </p>
          </Reveal>
          <Reveal
            when={props.stage >= 4}
            fallback={<Skeleton class="h-7 w-16 rounded-full" />}
          >
            <span class="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">
              Cart · 0
            </span>
          </Reveal>
        </div>
      </div>

      <Reveal
        when={props.stage >= 1}
        fallback={<Skeleton class="mt-5 h-36 w-full rounded-xl sm:h-44" />}
      >
        <div class="mt-5 flex h-36 flex-col justify-end rounded-xl bg-[linear-gradient(120deg,oklch(0.88_0.06_50),oklch(0.9_0.05_90),oklch(0.88_0.05_160))] p-5 sm:h-44">
          <Show
            when={props.stage >= 3}
            fallback={
              <div class="flex flex-col gap-2">
                <Skeleton class="h-6 w-56 bg-black/10" />
                <Skeleton class="h-3 w-40 bg-black/10" />
              </div>
            }
          >
            <p class="animate-in font-serif text-2xl text-[oklch(0.3_0.04_50)] duration-500 fade-in sm:text-3xl">
              Made slowly, by hand.
            </p>
            <p class="mt-1 text-xs text-[oklch(0.35_0.04_50)]">
              Stoneware for everyday rituals, fired in small batches.
            </p>
          </Show>
        </div>
      </Reveal>

      <div class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <For each={PRODUCTS}>
          {(product) => (
            <div>
              <Reveal
                when={props.stage >= 2}
                fallback={<Skeleton class="aspect-square w-full rounded-lg" />}
              >
                <ProductPhoto hue={product.hue} shape={product.shape} />
              </Reveal>
              <div class="mt-2">
                <Reveal
                  when={props.stage >= 3}
                  fallback={
                    <div class="flex flex-col gap-1.5">
                      <Skeleton class="h-3 w-3/4" />
                      <Skeleton class="h-3 w-1/3" />
                    </div>
                  }
                >
                  <p class="text-xs font-medium text-foreground">{product.name}</p>
                  <p class="text-xs text-muted-foreground">{product.price}</p>
                </Reveal>
              </div>
            </div>
          )}
        </For>
      </div>
    </div>
  );
}

function StatusPill(props: { index: number; stage: number; class?: string }) {
  const state = () =>
    props.stage > props.index
      ? "done"
      : props.stage === props.index
        ? "working"
        : "waiting";
  return (
    <div
      class={`flex items-center gap-2 rounded-full border border-border bg-background/95 py-1.5 pr-4 pl-1.5 text-sm shadow-lg backdrop-blur transition-opacity duration-500 ${state() === "waiting" ? "opacity-0" : "opacity-100"} ${props.class ?? ""}`}
    >
      <span
        class={`flex size-6 items-center justify-center rounded-full ${state() === "done" ? "bg-success/15 text-success" : "bg-brand/15 text-brand"}`}
      >
        {state() === "done" ? (
          <Check class="size-3.5" stroke-width={3} />
        ) : (
          <Spinner class="size-3.5" />
        )}
      </span>
      {state() === "done" ? (
        <span class="text-foreground">{STAGES[props.index]!.done}</span>
      ) : (
        <ShimmerText class="text-muted-foreground">
          {STAGES[props.index]!.working}…
        </ShimmerText>
      )}
    </div>
  );
}

export function Hero12() {
  const [prompt, setPrompt] = createSignal(EXAMPLES[0]!.prompt);
  // 0–3: that stage is working; 4: the store is finished.
  const [stage, setStage] = createSignal(0);
  let timer: ReturnType<typeof setTimeout> | undefined;
  let still = false;
  let textarea!: HTMLTextAreaElement;

  const run = () => {
    clearTimeout(timer);
    if (still) return setStage(4);
    setStage(0);
    const tick = () => {
      timer = setTimeout(
        () => {
          if (stage() < 4) {
            setStage(stage() + 1);
            tick();
          } else run();
        },
        stage() < 4 ? 1700 : 4500,
      );
    };
    tick();
  };

  onMount(() => {
    // A server-rendered textarea ignores its `value` attribute; set the field.
    textarea.value = prompt();
    still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    run();
    onCleanup(() => clearTimeout(timer));
  });

  return (
    <section class="overflow-hidden bg-background pt-16 pb-24 sm:pt-24">
      <div class="mx-auto max-w-6xl px-6 text-center">
        <a
          href="#changelog"
          class="inline-flex items-center gap-2 rounded-full bg-muted py-1 pr-3 pl-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <span class="rounded-full bg-background px-2 py-0.5 text-xs font-medium text-foreground shadow-xs">
            New
          </span>
          Stores now build in under a minute
        </a>
        <h1 class="mx-auto mt-8 max-w-4xl text-5xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-7xl">
          <span class="text-foreground">Describe your store.</span>{" "}
          <span class="text-muted-foreground/70">We'll build the rest.</span>
        </h1>
        <p class="mx-auto mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
          One sentence in, a working shop out: products, photos, copy and checkout, ready
          for your first order today.
        </p>

        <form
          class="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-background p-3 text-left shadow-lg"
          onSubmit={(event) => {
            event.preventDefault();
            run();
          }}
        >
          <label for="hero-12-prompt" class="sr-only">
            Describe your store
          </label>
          <textarea
            ref={textarea}
            id="hero-12-prompt"
            rows={2}
            value={prompt()}
            onInput={(event) => setPrompt(event.currentTarget.value)}
            class="w-full resize-none bg-transparent px-2 py-1 text-base text-foreground outline-none placeholder:text-muted-foreground"
            placeholder="What do you sell, and who is it for?"
          />
          <div class="mt-2 flex flex-wrap items-center gap-2">
            <For each={EXAMPLES}>
              {(example) => (
                <button
                  type="button"
                  onClick={() => {
                    setPrompt(example.prompt);
                    run();
                  }}
                  class="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {example.label}
                </button>
              )}
            </For>
            <Button type="submit" class={`ml-auto rounded-[10px] ${surfaceButton}`}>
              <Sparkles /> Build my store
            </Button>
          </div>
        </form>
      </div>

      <div class="relative mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        {/* Coral and mint side panels behind the window. */}
        <div
          aria-hidden="true"
          class="absolute inset-y-8 left-0 hidden w-1/3 rounded-3xl bg-[oklch(0.8_0.11_30/0.45)] md:block"
        />
        <div
          aria-hidden="true"
          class="absolute inset-y-8 right-0 hidden w-1/3 rounded-3xl bg-[oklch(0.85_0.09_165/0.5)] md:block"
        />

        <div class="relative mx-auto max-w-3xl">
          <WindowFrame address="clayandkiln.store" class="shadow-2xl">
            <Store stage={stage()} />
          </WindowFrame>

          {/* Status pills: around the window on large screens, one above it on small. */}
          <div
            class="pointer-events-none absolute inset-0 hidden lg:block"
            aria-hidden="true"
          >
            <StatusPill index={0} stage={stage()} class="absolute top-16 -left-36" />
            <StatusPill index={1} stage={stage()} class="absolute top-44 -right-40" />
            <StatusPill index={2} stage={stage()} class="absolute bottom-28 -left-40" />
            <StatusPill index={3} stage={stage()} class="absolute -right-32 bottom-12" />
          </div>
          <div
            class="absolute -top-5 left-1/2 -translate-x-1/2 lg:hidden"
            aria-live="polite"
          >
            <StatusPill
              index={Math.min(stage(), 3)}
              stage={stage()}
              class="whitespace-nowrap"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
