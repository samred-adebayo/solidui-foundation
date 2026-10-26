/**
 * Ticker 01 — a band of capabilities in spaced mono capitals scrolling past
 * between two rules, each separated by a small square.
 *
 * Built on the Marquee effect (pauses on hover, still under reduced motion).
 * Edit ITEMS; placeholder capabilities for a made-up product.
 */
import { For } from "solid-js";

import { Marquee } from "@/components/effects/marquee";

const ITEMS = [
  "Tool calling",
  "Parallel agents",
  "Persistent memory",
  "Human approval",
  "Replayable runs",
  "Sandboxed shell",
  "Cron schedules",
  "Streaming output",
];

export function Ticker01() {
  return (
    <section class="border-y border-border bg-background py-4">
      <Marquee duration={45} gap="2.5rem">
        <For each={ITEMS}>
          {(item) => (
            <span class="flex items-center gap-10 font-mono text-[11px] tracking-[0.2em] whitespace-nowrap text-muted-foreground uppercase">
              {item}
              <span class="size-1 bg-brand" aria-hidden="true" />
            </span>
          )}
        </For>
      </Marquee>
    </section>
  );
}
