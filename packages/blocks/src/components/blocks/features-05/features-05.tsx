/**
 * Features 05 — a sticky intro beside a stack of capability cards. The intro
 * (mono eyebrow, serif heading revealed word by word, a paragraph) stays in
 * view on large screens while the cards scroll past; each card pairs a short
 * claim with a small terminal showing it.
 *
 * The terminals are forced dark so they read as terminals in either theme.
 * Placeholder copy for a made-up product, Shellwork.
 */
import { For } from "solid-js";

import { TextReveal } from "@/components/effects/text-reveal";

const CARDS = [
  {
    title: "Tools are just commands",
    description:
      "Anything you can run, an agent can call. Register a script once and decide whether it needs your approval.",
    lines: [
      { prompt: true, text: "shellwork tool add ./scripts/deploy.sh --approve" },
      { prompt: false, text: "✓ deploy registered · approval: always" },
    ],
  },
  {
    title: "Memory that carries over",
    description:
      "Agents keep notes per project: decisions, conventions, what failed last time. The next run starts where the last one stopped.",
    lines: [
      { prompt: true, text: "shellwork memory show api-refactor" },
      { prompt: false, text: "· prefer zod over yup in /api" },
      { prompt: false, text: "· integration tests need DOCKER_HOST" },
    ],
  },
  {
    title: "Sandboxed by default",
    description:
      "Each agent sees only the folders, hosts and secrets you grant it, and every grant shows up in the run log.",
    lines: [
      { prompt: false, text: "fs   ./acme-api        read-write" },
      { prompt: false, text: "net  github.com        allow" },
      { prompt: false, text: "env  2 secrets         masked" },
    ],
  },
];

export function Features05() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto grid max-w-7xl gap-12 px-6 *:min-w-0 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div class="lg:sticky lg:top-28 lg:self-start">
          <p class="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
            Agent runtime
          </p>
          <h2 class="mt-4 font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            <TextReveal text="Turn your terminal into an agent platform" />
          </h2>
          <p class="mt-5 max-w-md text-base text-pretty text-muted-foreground">
            No new IDE, no browser tab. Agents use the same shell, the same tools and the
            same permissions you do, and nothing more than you allow.
          </p>
        </div>

        <div class="flex flex-col gap-4">
          <For each={CARDS}>
            {(card) => (
              <div class="border border-border bg-muted/30 p-6">
                <h3 class="text-lg font-semibold text-foreground">{card.title}</h3>
                <p class="mt-2 text-sm text-pretty text-muted-foreground">
                  {card.description}
                </p>
                <div class="dark mt-5 overflow-x-auto border border-border bg-background p-4 font-mono text-xs leading-relaxed">
                  <For each={card.lines}>
                    {(line) => (
                      <p
                        class={`whitespace-pre ${line.prompt ? "text-foreground" : "text-muted-foreground"}`}
                      >
                        {line.prompt && <span class="text-brand">$ </span>}
                        {line.text}
                      </p>
                    )}
                  </For>
                </div>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
