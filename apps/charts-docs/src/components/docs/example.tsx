/**
 * One example on a chart page: a title, what it shows, the chart running, and
 * its code behind a button.
 *
 *   <Example title="Stacking" note="Values accumulate; switch to compare.">
 *     <EChartsAreaChart class="h-64 w-full" … />
 *   </Example>
 *
 * The chart sets its own height (`class="h-64 w-full"`), so an example can
 * also hold a grid of small ones. `actions` is for the controls that drive an
 * example, set beside its title.
 *
 * `code` and `html` are filled in at build time by plugins/example-code.ts from
 * the JSX between the tags; an example file never writes them.
 */
import { CopyButton } from "@solidui/site/code";
import { Button } from "@solidui/ui/button";
import CodeIcon from "lucide-solid/icons/code";
import { children, createSignal, type JSX, Show } from "solid-js";

import { exampleId } from "~/lib/example-id";
import { cn } from "~/lib/utils";

export function Example(props: {
  title: string;
  note?: string;
  actions?: JSX.Element;
  /** Classes for the box the chart sits in. */
  class?: string;
  code?: string;
  html?: string;
  children: JSX.Element;
}) {
  const [open, setOpen] = createSignal(false);
  // Resolved once: reading it for the test and again to render would build the
  // controls twice, which breaks hydration.
  const actions = children(() => props.actions);
  const id = () => exampleId(props.title);

  return (
    <section id={id()} class="scroll-mt-20 py-6 first:pt-2">
      <div class="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
        <div class="min-w-0 grow basis-64">
          <h3 class="font-medium tracking-tight">
            <a href={`#${id()}`} class="underline-offset-4 hover:underline">
              {props.title}
            </a>
          </h3>
          <Show when={props.note}>
            <p class="mt-0.5 text-sm text-pretty text-muted-foreground">{props.note}</p>
          </Show>
        </div>
        <div class="flex shrink-0 flex-wrap items-center gap-2">
          {actions()}
          <Show when={props.code}>
            <Button
              variant={open() ? "outline" : "ghost"}
              size="sm"
              aria-expanded={open()}
              onClick={() => setOpen(!open())}
            >
              <CodeIcon />
              Code
            </Button>
          </Show>
        </div>
      </div>

      <div class="mt-3 overflow-hidden rounded-lg border border-border">
        <div class={cn("p-3 sm:p-4", props.class)}>{props.children}</div>
        <Show when={open() && props.code}>
          {(code) => (
            <div class="relative border-t border-dashed border-border bg-muted/50">
              <CopyButton
                text={code}
                class="absolute top-1.5 right-1.5 z-10 bg-muted hover:bg-border"
              />
              <Show
                when={props.html}
                fallback={
                  <pre class="max-h-[28rem] overflow-auto p-4 pr-12 font-mono text-[13px] leading-relaxed">
                    <code>{code()}</code>
                  </pre>
                }
              >
                {/* Highlighted at build time from this site's own example
                    files, never from user input. */}
                {(html) => (
                  <div
                    class="docs-code max-h-[28rem] overflow-auto"
                    // oxlint-disable-next-line solid/no-innerhtml -- see the comment above.
                    innerHTML={html()}
                  />
                )}
              </Show>
            </div>
          )}
        </Show>
      </div>
    </section>
  );
}
