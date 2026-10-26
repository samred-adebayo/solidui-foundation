/**
 * CTA 04 — a closing call to action between two coloured panels: a coral one
 * with first orders arriving, a two-tone headline and two buttons in the middle,
 * and a mint one with the week's sales. On small screens the panels sit under
 * the copy.
 *
 * The orders and numbers are illustrative. Placeholder copy for a made-up
 * product, Storefront AI.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import Play from "lucide-solid/icons/play";
import ShoppingBag from "lucide-solid/icons/shopping-bag";
import { For } from "solid-js";

import { surfaceButton, surfaceButtonOutline } from "@/components/effects/surface-button";
import { Button } from "@/components/ui/button";

const ORDERS = [
  { item: "Tall vase", price: "€64", when: "just now" },
  { item: "Speckled mug ×2", price: "€56", when: "4 min ago" },
  { item: "Breakfast bowl", price: "€32", when: "12 min ago" },
];

const WEEK = [30, 45, 38, 60, 52, 74, 88];

export function Cta04() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto grid max-w-6xl gap-4 px-6 lg:grid-cols-[1fr_1.3fr_1fr]">
        <div class="order-2 flex flex-col justify-center gap-2 rounded-3xl bg-[oklch(0.8_0.11_30/0.4)] p-6 lg:order-1">
          <For each={ORDERS}>
            {(order, i) => (
              <div
                class="flex items-center gap-3 rounded-xl bg-background p-3 text-sm shadow-sm"
                style={{ opacity: 1 - i() * 0.2 }}
              >
                <span class="flex size-8 items-center justify-center rounded-lg bg-[oklch(0.8_0.11_30/0.35)] text-foreground">
                  <ShoppingBag class="size-4" />
                </span>
                <div class="min-w-0">
                  <p class="truncate font-medium text-foreground">
                    New order · {order.price}
                  </p>
                  <p class="truncate text-xs text-muted-foreground">
                    {order.item} · {order.when}
                  </p>
                </div>
              </div>
            )}
          </For>
        </div>

        <div class="order-1 flex flex-col items-center justify-center rounded-3xl border border-border px-6 py-16 text-center lg:order-2">
          <h2 class="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            <span class="text-foreground">Your first order</span>{" "}
            <span class="text-muted-foreground/70">could be tonight.</span>
          </h2>
          <p class="mt-5 max-w-sm text-base text-pretty text-muted-foreground">
            Describe your shop, check what we built, and publish. Free until you make your
            first sale.
          </p>
          <div class="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              class={`h-12 rounded-[10px] px-6 text-base ${surfaceButton}`}
              asChild={(p) => <a href="#start" {...p()} />}
            >
              Start building
              <ArrowRight />
            </Button>
            <Button
              variant="outline"
              size="lg"
              class={`h-12 rounded-[10px] px-5 text-base ${surfaceButtonOutline}`}
              asChild={(p) => <a href="#tour" {...p()} />}
            >
              <Play class="fill-current" />
              Watch the tour
            </Button>
          </div>
        </div>

        <div class="order-3 flex flex-col justify-between rounded-3xl bg-[oklch(0.85_0.09_165/0.45)] p-6">
          <div>
            <p class="text-sm text-foreground/70">This week</p>
            <p class="mt-1 text-4xl font-semibold tracking-tight text-foreground">
              €1,240
            </p>
            <p class="text-sm text-foreground/70">38 orders · 12 countries</p>
          </div>
          <div class="mt-8 flex h-24 items-end gap-2" aria-hidden="true">
            <For each={WEEK}>
              {(value, i) => (
                <span
                  class={`flex-1 rounded-t-md ${i() === WEEK.length - 1 ? "bg-foreground" : "bg-background/80"}`}
                  style={{ height: `${value}%` }}
                />
              )}
            </For>
          </div>
        </div>
      </div>
    </section>
  );
}
