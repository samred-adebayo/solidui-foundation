/**
 * Hero 09 — a developer-tool hero: a centred serif headline and square-cornered
 * calls to action, over two deep, brand-tinted panels. The left panel holds a
 * terminal that types out an agent session (looping); the right shows a live
 * fleet of agents and what each is doing.
 *
 * The panels' colour comes from the brand token, so a page theme recolours
 * them. Their contents are forced dark (`class="dark"`), which switches every
 * token inside to its dark value whatever the page theme. Placeholder copy for
 * a made-up product, Shellwork.
 */
import { For, type JSX } from "solid-js";

import { PatternBackground } from "@/components/effects/pattern-background";
import { surfaceButton, surfaceButtonOutline } from "@/components/effects/surface-button";
import {
  TerminalSession,
  type TerminalLine,
} from "@/components/effects/terminal-session";
import { Button } from "@/components/ui/button";

const SESSION: TerminalLine[] = [
  { kind: "cmd", text: 'shellwork run "fix the flaky checkout test"' },
  { kind: "dim", text: "↳ spawning agent sw-04 in ./acme-api" },
  { kind: "out", text: "  read   tests/checkout.spec.ts" },
  { kind: "out", text: "  run    npm test -- checkout   (3 failures)" },
  { kind: "out", text: "  edit   src/cart/total.ts      +4 −2" },
  { kind: "warn", text: "approval needed: git push origin fix/checkout-race" },
  { kind: "cmd", text: "y" },
  { kind: "ok", text: "pushed · PR #212 opened · 41s" },
];

const FLEET = [
  { id: "sw-01", task: "Upgrade React Router to v7", state: "running" },
  { id: "sw-02", task: "Triage 14 new Sentry issues", state: "running" },
  { id: "sw-03", task: "Nightly dependency audit", state: "scheduled" },
  { id: "sw-04", task: "Fix flaky checkout test", state: "done" },
] as const;

/** A deep panel tinted by the brand colour, with a faint grid over it. */
function Panel(props: { class?: string; children: JSX.Element }) {
  return (
    <div
      class={`relative isolate overflow-hidden p-4 sm:p-8 ${props.class ?? ""}`}
      style={{
        background:
          "radial-gradient(120% 90% at 100% 0%, var(--brand) 0%, color-mix(in oklch, var(--brand) 45%, oklch(0.16 0.06 265)) 45%, oklch(0.13 0.04 265) 100%)",
      }}
    >
      <PatternBackground variant="grid" size={32} fade="radial" class="text-white/10" />
      <div class="dark relative">{props.children}</div>
    </div>
  );
}

export function Hero09() {
  return (
    <section class="bg-background">
      <div class="mx-auto max-w-7xl px-6 pt-20 pb-14 text-center sm:pt-28">
        <span class="inline-flex items-center gap-2 border border-border px-2.5 py-1 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          <span class="size-1.5 bg-success" />
          Open source · MIT
        </span>
        <h1 class="mx-auto mt-6 max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight text-balance text-foreground sm:text-7xl">
          Agents that live in your terminal
        </h1>
        <p class="mx-auto mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
          Shellwork runs coding agents where your code already is. Describe the task; it
          reads, runs, edits and asks before anything leaves your machine.
        </p>
        <div class="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            class={`h-11 rounded-none px-6 text-base ${surfaceButton}`}
            asChild={(p) => <a href="#install" {...p()} />}
          >
            Install Shellwork
          </Button>
          <Button
            variant="outline"
            size="lg"
            class={`h-11 rounded-none px-6 text-base ${surfaceButtonOutline}`}
            asChild={(p) => <a href="#docs" {...p()} />}
          >
            Read the docs
          </Button>
        </div>
        <p class="mt-5 font-mono text-xs text-muted-foreground">
          macOS · Linux · Windows (WSL)
        </p>
      </div>

      <div class="mx-auto grid max-w-7xl gap-4 px-6 pb-20 lg:grid-cols-[1.45fr_1fr]">
        <Panel>
          <div class="overflow-hidden border border-white/10 bg-background/85 shadow-2xl backdrop-blur">
            <div class="flex h-9 items-center gap-1.5 border-b border-border px-3">
              <span class="size-2.5 rounded-full bg-foreground/20" />
              <span class="size-2.5 rounded-full bg-foreground/20" />
              <span class="size-2.5 rounded-full bg-foreground/20" />
              <span class="ml-3 font-mono text-[11px] text-muted-foreground">
                ~/acme-api — shellwork
              </span>
            </div>
            <TerminalSession lines={SESSION} loop class="min-h-56 p-4 text-left" />
          </div>
        </Panel>

        <Panel>
          <div class="flex items-baseline justify-between font-mono text-[11px] tracking-widest text-foreground/80 uppercase">
            <span>Fleet</span>
            <span>2 running</span>
          </div>
          <ul class="mt-4 flex flex-col gap-2 text-left">
            <For each={FLEET}>
              {(agent) => (
                <li class="flex items-center gap-3 border border-white/10 bg-background/60 px-3 py-2.5 backdrop-blur">
                  <span class="relative flex size-2">
                    {agent.state === "running" && (
                      <span class="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
                    )}
                    <span
                      class="relative inline-flex size-2 rounded-full"
                      classList={{
                        "bg-success": agent.state === "running",
                        "bg-warning": agent.state === "scheduled",
                        "bg-muted-foreground": agent.state === "done",
                      }}
                    />
                  </span>
                  <span class="font-mono text-[11px] text-muted-foreground">
                    {agent.id}
                  </span>
                  <span class="min-w-0 flex-1 truncate text-sm text-foreground">
                    {agent.task}
                  </span>
                  <span class="font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                    {agent.state}
                  </span>
                </li>
              )}
            </For>
          </ul>
        </Panel>
      </div>
    </section>
  );
}
