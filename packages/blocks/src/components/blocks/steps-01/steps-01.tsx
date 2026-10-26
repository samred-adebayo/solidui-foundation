/**
 * Steps 01 — "how it works" in three numbered cards, each above an animated
 * outlined-circle diagram. The section is always dark (`class="dark"` switches
 * every token inside to its dark value), so it reads as a deliberate break on
 * a light page and still fits a dark one.
 *
 * Placeholder steps for a made-up product, Shellwork.
 */
import { For } from "solid-js";

import { OrbitDiagram } from "@/components/effects/orbit-diagram";

const STEPS = [
  {
    title: "Spawn in seconds",
    description:
      "Install the runtime and start an agent from any project folder. Describe the task; it reads the code and gets to work.",
    variant: "sequence",
  },
  {
    title: "Orchestrate a fleet",
    description:
      "Run agents side by side with shared memory and tools, so long, multi-step jobs finish without you watching.",
    variant: "orbit",
  },
  {
    title: "Review every run",
    description:
      "Every command, edit and tool call is logged and replayable. Approve what matters, schedule what works.",
    variant: "focus",
  },
] as const;

export function Steps01() {
  return (
    <section class="dark bg-background py-24 text-foreground">
      <div class="mx-auto max-w-7xl px-6">
        <p class="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
          How it works
        </p>
        <h2 class="mt-4 font-serif text-4xl tracking-tight sm:text-5xl">
          Three commands, start to finish
        </h2>

        <ol class="mt-12 grid gap-4 lg:grid-cols-3">
          <For each={STEPS}>
            {(step, i) => (
              <li class="flex flex-col border border-border bg-muted/30 p-6">
                <p class="flex items-baseline gap-3 text-base">
                  <span class="font-mono text-xs text-muted-foreground">
                    {String(i() + 1).padStart(2, "0")}
                  </span>
                  <span class="font-medium text-foreground">{step.title}</span>
                </p>
                <div class="flex flex-1 items-center py-10">
                  <OrbitDiagram variant={step.variant} class="text-foreground/50" />
                </div>
                <p class="text-sm text-pretty text-muted-foreground">
                  {step.description}
                </p>
              </li>
            )}
          </For>
        </ol>
      </div>
    </section>
  );
}
