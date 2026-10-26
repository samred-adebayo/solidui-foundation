/**
 * Pricing 01 — three tiers with a monthly/yearly switch. The prices change in
 * place when the billing period changes; yearly shows the per-month price it
 * works out to, and the middle tier is set apart as the recommended one.
 *
 * Edit the tiers in PLANS: `monthly` and `yearly` are per seat per month, and
 * `null` means free. Placeholder plans and features for a made-up product.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import Check from "lucide-solid/icons/check";
import { For, Show, createSignal } from "solid-js";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";

type Billing = "monthly" | "yearly";

const PLANS = [
  {
    name: "Starter",
    description: "For side projects and trying things out.",
    monthly: null,
    yearly: null,
    cta: "Start for free",
    featured: false,
    features: ["3 projects", "10k events a month", "7-day history", "Community support"],
  },
  {
    name: "Pro",
    description: "For teams shipping to real customers.",
    monthly: 24,
    yearly: 19,
    cta: "Start a 14-day trial",
    featured: true,
    features: [
      "Unlimited projects",
      "1M events a month",
      "1-year history",
      "Roles and permissions",
      "Email support",
    ],
  },
  {
    name: "Business",
    description: "For organisations with security and scale needs.",
    monthly: 59,
    yearly: 47,
    cta: "Talk to sales",
    featured: false,
    features: [
      "Everything in Pro",
      "Custom event volume",
      "Unlimited history",
      "SSO and audit logs",
      "A dedicated success manager",
    ],
  },
];

export function Pricing01() {
  const [billing, setBilling] = createSignal<Billing>("yearly");

  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-6xl px-6">
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-sm font-medium text-brand">Pricing</p>
          <h2 class="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            Simple pricing that grows with you
          </h2>
          <p class="mt-4 text-base text-pretty text-muted-foreground">
            Start free, upgrade when your team does. Every plan includes the core product.
          </p>
        </div>

        <div class="mt-10 flex items-center justify-center gap-3">
          <SegmentGroup
            value={billing()}
            onValueChange={(details) =>
              setBilling((details.value as Billing | null) ?? "monthly")
            }
            aria-label="Billing period"
          >
            <SegmentGroupItem value="monthly">Monthly</SegmentGroupItem>
            <SegmentGroupItem value="yearly">Yearly</SegmentGroupItem>
          </SegmentGroup>
          <Badge variant="success">Save 20%</Badge>
        </div>

        <div class="mt-12 grid items-start gap-6 lg:grid-cols-3">
          <For each={PLANS}>
            {(plan) => {
              const price = () => (billing() === "yearly" ? plan.yearly : plan.monthly);
              return (
                <div
                  class="relative flex flex-col rounded-2xl border p-8"
                  classList={{
                    "border-brand bg-brand/[0.04] shadow-[0_24px_60px_-28px_var(--brand)]":
                      plan.featured,
                    "border-border bg-muted/30": !plan.featured,
                  }}
                >
                  <Show when={plan.featured}>
                    <Badge variant="brand" class="absolute -top-3 left-8 rounded-full">
                      Most popular
                    </Badge>
                  </Show>
                  <h3 class="text-lg font-semibold text-foreground">{plan.name}</h3>
                  {/* Two lines reserved, so prices and buttons line up across tiers. */}
                  <p class="mt-1 min-h-10 text-sm text-muted-foreground">
                    {plan.description}
                  </p>

                  <p class="mt-6 flex items-baseline gap-1">
                    <span class="text-4xl font-semibold tracking-tight text-foreground tabular-nums">
                      {price() === null ? "Free" : `$${price()}`}
                    </span>
                    <Show when={price() !== null}>
                      <span class="text-sm text-muted-foreground">/ seat / month</span>
                    </Show>
                  </p>
                  <p class="mt-1 h-5 text-xs text-muted-foreground">
                    <Show when={price() !== null}>
                      {billing() === "yearly"
                        ? `$${(plan.yearly ?? 0) * 12} billed yearly`
                        : "Billed monthly"}
                    </Show>
                  </p>

                  <Button
                    variant={plan.featured ? "brand" : "outline"}
                    size="lg"
                    class="mt-6 h-10 w-full"
                    asChild={(p) => <a href="#signup" {...p()} />}
                  >
                    {plan.cta}
                    <ArrowRight />
                  </Button>

                  <ul class="mt-8 flex flex-col gap-3 border-t border-border pt-6">
                    <For each={plan.features}>
                      {(feature) => (
                        <li class="flex gap-2.5 text-sm text-foreground">
                          <Check class="mt-0.5 size-4 shrink-0 text-brand" />
                          {feature}
                        </li>
                      )}
                    </For>
                  </ul>
                </div>
              );
            }}
          </For>
        </div>
      </div>
    </section>
  );
}
