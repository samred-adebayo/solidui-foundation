/**
 * Features 02 — six features in an icon grid, separated by hairlines rather
 * than cards: the grid's own gap shows the border colour through.
 *
 * Swap the icons, titles and copy in FEATURES. Three columns on large screens,
 * two on small, one on phones. Placeholder copy for a made-up product.
 */
import Gauge from "lucide-solid/icons/gauge";
import Globe from "lucide-solid/icons/globe";
import Plug from "lucide-solid/icons/plug";
import ShieldCheck from "lucide-solid/icons/shield-check";
import Workflow from "lucide-solid/icons/workflow";
import Zap from "lucide-solid/icons/zap";
import { For } from "solid-js";

const FEATURES = [
  {
    icon: Zap,
    title: "Fast by default",
    description:
      "Edge caching and streaming responses keep pages under 100ms for most visitors.",
  },
  {
    icon: ShieldCheck,
    title: "Secure without setup",
    description:
      "SSO, audit logs and encryption at rest come on, not as an enterprise add-on.",
  },
  {
    icon: Workflow,
    title: "Automations",
    description:
      "Trigger jobs from any event and chain them visually, with retries handled for you.",
  },
  {
    icon: Globe,
    title: "Global from day one",
    description:
      "Deploy to 30 regions at once, and route each request to the one nearest the user.",
  },
  {
    icon: Gauge,
    title: "Usage you can predict",
    description:
      "Live spend per project, with budgets that warn before anything gets throttled.",
  },
  {
    icon: Plug,
    title: "Plays well with others",
    description:
      "Webhooks, a typed SDK and 80 integrations, so it fits the stack you already run.",
  },
];

export function Features02() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-6xl px-6">
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-sm font-medium text-brand">Why teams switch</p>
          <h2 class="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            Built for the way modern teams ship
          </h2>
          <p class="mt-4 text-base text-pretty text-muted-foreground">
            The infrastructure you would build yourself, if you had a quarter to spare.
          </p>
        </div>

        <div class="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          <For each={FEATURES}>
            {(feature) => (
              <div class="bg-background p-8">
                <span class="grid size-10 place-items-center rounded-lg border border-brand/20 bg-brand/10 text-brand">
                  <feature.icon class="size-5" />
                </span>
                <h3 class="mt-5 text-base font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p class="mt-2 text-sm text-pretty text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
