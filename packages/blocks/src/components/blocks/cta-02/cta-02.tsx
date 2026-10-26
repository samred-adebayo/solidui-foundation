/**
 * CTA 02 — a closing call to action for a developer tool: a deep,
 * brand-tinted panel with a serif headline and the one command it takes to
 * start, with a copy button.
 *
 * The panel follows the brand token (a page theme recolours it) and its
 * contents are forced dark. Change COMMAND and the copy; placeholders for a
 * made-up product, Shellwork.
 */
import Check from "lucide-solid/icons/check";
import Copy from "lucide-solid/icons/copy";
import { Show, createSignal } from "solid-js";

import { PatternBackground } from "@/components/effects/pattern-background";
import { Button } from "@/components/ui/button";

const COMMAND = "curl -fsSL https://get.shellwork.dev | sh";

export function Cta02() {
  const [copied, setCopied] = createSignal(false);
  const copy = async () => {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(COMMAND);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-7xl px-6">
        <div
          class="relative isolate overflow-hidden px-6 py-20 text-center sm:px-16"
          style={{
            background:
              "radial-gradient(90% 120% at 50% 0%, var(--brand) 0%, color-mix(in oklch, var(--brand) 40%, oklch(0.16 0.06 265)) 50%, oklch(0.13 0.04 265) 100%)",
          }}
        >
          <PatternBackground
            variant="grid"
            size={36}
            fade="radial"
            class="text-white/10"
          />
          <div class="dark relative mx-auto max-w-2xl text-foreground">
            <h2 class="font-serif text-4xl tracking-tight text-balance sm:text-6xl">
              Your first agent is one command away
            </h2>
            <p class="mt-5 text-base text-pretty text-foreground/75">
              Install the runtime, open a project, describe the task. Free and open
              source.
            </p>
            <div class="mx-auto mt-9 flex max-w-lg items-center gap-2 border border-white/15 bg-background/70 py-2 pr-2 pl-4 text-left backdrop-blur">
              <code class="min-w-0 flex-1 overflow-x-auto font-mono text-sm whitespace-nowrap text-foreground">
                <span class="text-brand">$ </span>
                {COMMAND}
              </code>
              <Button
                variant="ghost"
                size="icon-sm"
                class="rounded-none"
                aria-label="Copy install command"
                onClick={() => void copy()}
              >
                <Show when={copied()} fallback={<Copy />}>
                  <Check />
                </Show>
              </Button>
            </div>
            <a
              href="#docs"
              class="mt-6 inline-block text-sm text-foreground/80 underline underline-offset-4 hover:text-foreground"
            >
              Read the quickstart
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
