/**
 * Features 07 — a pastel bento: a two-tone heading over five softly tinted
 * tiles of different widths, each holding a small working piece of the
 * product rather than an icon.
 *
 *   - Photos: one phone snap turned into three styled product shots
 *   - Copy: switch the tone and the product description rewrites itself
 *   - Checkout: switch currency and the price follows
 *   - Inventory: stock levels with a low-stock flag
 *   - Search: how the product shows up in results
 *
 * Built from Arc's SegmentGroup; the tints read in both themes. Placeholder
 * copy for a made-up product, Storefront AI.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import { For, type JSX, createSignal } from "solid-js";

import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";

const TINTS = {
  coral: "bg-[oklch(0.82_0.09_30/0.25)]",
  lilac: "bg-[oklch(0.8_0.08_300/0.22)]",
  mint: "bg-[oklch(0.84_0.08_165/0.28)]",
  sand: "bg-[oklch(0.86_0.06_85/0.32)]",
  sky: "bg-[oklch(0.82_0.07_235/0.25)]",
} as const;

function Vase(props: { bg: string; class?: string }) {
  return (
    <svg viewBox="0 0 100 100" class={props.class} aria-hidden="true">
      <rect width="100" height="100" rx="10" fill={props.bg} />
      <ellipse cx="50" cy="82" rx="22" ry="4" fill="oklch(0 0 0 / 0.12)" />
      <path
        d="M42 22h16v8c0 6 10 10 10 24 0 12-8 22-18 22S32 66 32 54c0-14 10-18 10-24Z"
        fill="oklch(0.62 0.1 160)"
        stroke="oklch(0.48 0.08 160)"
        stroke-width="2.5"
      />
    </svg>
  );
}

function Photos() {
  return (
    <div class="flex items-center gap-3">
      <div class="relative">
        <Vase bg="oklch(0.78 0.01 90)" class="size-20 opacity-80 grayscale-[40%]" />
        <span class="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-background px-2 text-[10px] whitespace-nowrap text-muted-foreground shadow-xs">
          your photo
        </span>
      </div>
      <ArrowRight class="size-4 shrink-0 text-muted-foreground" />
      <div class="grid min-w-0 flex-1 grid-cols-3 gap-2">
        <Vase bg="oklch(0.92 0.04 60)" class="w-full shadow-sm" />
        <Vase bg="oklch(0.9 0.04 200)" class="w-full shadow-sm" />
        <Vase bg="oklch(0.88 0.05 330)" class="w-full shadow-sm" />
      </div>
    </div>
  );
}

const TONES: Record<string, string> = {
  warm: "Thrown by hand in our Lisbon studio, this vase holds a single stem or a whole armful from the market.",
  playful:
    "Tall, a little wobbly in the best way, and very good at making supermarket tulips look expensive.",
  minimal: "Stoneware vase. 24 cm. Matte sage glaze. Watertight. Made to order.",
};

function Copy() {
  const [tone, setTone] = createSignal("warm");
  return (
    <div class="rounded-xl bg-background p-4 shadow-xs">
      <SegmentGroup
        value={tone()}
        onValueChange={(details) => setTone(details.value ?? "warm")}
      >
        <SegmentGroupItem value="warm">Warm</SegmentGroupItem>
        <SegmentGroupItem value="playful">Playful</SegmentGroupItem>
        <SegmentGroupItem value="minimal">Minimal</SegmentGroupItem>
      </SegmentGroup>
      <p class="mt-3 min-h-16 text-sm text-pretty text-foreground">{TONES[tone()]}</p>
    </div>
  );
}

const PRICES: Record<string, string> = { EUR: "€64.00", GBP: "£55.00", USD: "$69.00" };

function Checkout() {
  const [currency, setCurrency] = createSignal("EUR");
  return (
    <div class="rounded-xl bg-background p-4 shadow-xs">
      <div class="flex gap-1" role="group" aria-label="Currency">
        <For each={Object.keys(PRICES)}>
          {(code) => (
            <button
              type="button"
              aria-pressed={currency() === code}
              onClick={() => setCurrency(code)}
              class={`rounded-full px-2.5 py-0.5 text-xs transition-colors ${currency() === code ? "bg-foreground text-background" : "text-muted-foreground hover:bg-muted"}`}
            >
              {code}
            </button>
          )}
        </For>
      </div>
      <p class="mt-3 text-2xl font-semibold text-foreground tabular-nums">
        {PRICES[currency()]}
      </p>
      <p class="text-xs text-muted-foreground">Tall vase · taxes included</p>
    </div>
  );
}

const STOCK = [
  { name: "Speckled mug", count: 42 },
  { name: "Tall vase", count: 3 },
  { name: "Breakfast bowl", count: 18 },
];

function Inventory() {
  return (
    <ul class="flex flex-col gap-1.5">
      <For each={STOCK}>
        {(item) => (
          <li class="flex items-center gap-2 rounded-lg bg-background px-3 py-2 text-sm shadow-xs">
            <span class="text-foreground">{item.name}</span>
            {item.count < 5 && (
              <span class="rounded-full bg-warning/15 px-1.5 text-[10px] font-medium text-warning">
                Low
              </span>
            )}
            <span class="ml-auto text-muted-foreground tabular-nums">{item.count}</span>
          </li>
        )}
      </For>
    </ul>
  );
}

function Search() {
  return (
    <div class="rounded-xl bg-background p-4 shadow-xs">
      <p class="truncate text-[11px] text-muted-foreground">
        clayandkiln.store › shop › vases
      </p>
      <p class="mt-1 truncate text-sm font-medium text-[oklch(0.5_0.15_260)] dark:text-[oklch(0.78_0.1_260)]">
        Tall Sage Vase, Handmade Stoneware | Clay &amp; Kiln
      </p>
      <p class="mt-1 line-clamp-2 text-xs text-muted-foreground">
        Thrown by hand in Lisbon. Matte sage glaze, 24 cm, ships across the EU in 2–4
        days.
      </p>
    </div>
  );
}

const TILES: Array<{
  title: string;
  description: string;
  tint: keyof typeof TINTS;
  span: string;
  visual: () => JSX.Element;
}> = [
  {
    title: "Studio photos from a phone snap",
    description: "Upload one photo. Get clean, on-brand product shots in seconds.",
    tint: "coral",
    span: "lg:col-span-3",
    visual: Photos,
  },
  {
    title: "Copy in your voice",
    description: "Every product description, written in the tone you pick.",
    tint: "lilac",
    span: "lg:col-span-3",
    visual: Copy,
  },
  {
    title: "Checkout in every currency",
    description: "Local prices, taxes and payment methods, on day one.",
    tint: "mint",
    span: "lg:col-span-2",
    visual: Checkout,
  },
  {
    title: "Stock that keeps count",
    description: "Inventory syncs across channels and warns you before you run out.",
    tint: "sand",
    span: "lg:col-span-2",
    visual: Inventory,
  },
  {
    title: "Found on search",
    description: "Titles, descriptions and structured data, written for you.",
    tint: "sky",
    span: "lg:col-span-2",
    visual: Search,
  },
];

export function Features07() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-6xl px-6">
        <h2 class="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          <span class="text-foreground">Everything a shop needs.</span>{" "}
          <span class="text-muted-foreground/70">Nothing you have to set up.</span>
        </h2>
        <div class="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <For each={TILES}>
            {(tile) => (
              <div
                class={`flex flex-col rounded-3xl p-6 ${TINTS[tile.tint]} ${tile.span}`}
              >
                <div class="flex flex-1 flex-col justify-center">{tile.visual()}</div>
                <h3 class="mt-6 text-lg font-semibold text-foreground">{tile.title}</h3>
                <p class="mt-1 text-sm text-pretty text-muted-foreground">
                  {tile.description}
                </p>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
