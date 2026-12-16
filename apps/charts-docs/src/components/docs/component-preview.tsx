import { CopyButton } from "@solidui/site/code";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@solidui/ui/tabs";
/**
 * The Preview / Code pair every docs page is built from.
 *
 * The Code tab renders the REGISTRY SOURCE, read through `?shiki` — the exact
 * bytes `shadcn add` writes into the reader's project. That equality is not
 * incidental: a round-trip verified it (52 files, 0 diffs) and boundary.test.ts
 * guards it. Hand-written snippets would drift from the shipped code the first
 * time a chart changed, and nothing would catch it.
 */
import { For, Show, createMemo, createResource, createSignal } from "solid-js";
import type { JSX } from "solid-js";

import { REGISTRY_SOURCES, sourceLabel } from "./registry-sources";

export type ComponentPreviewProps = {
  /** Registry paths relative to src/registry — e.g. "charts/line-chart/parts.tsx". */
  files: string[];
  children: JSX.Element;
};

export function ComponentPreview(props: ComponentPreviewProps) {
  const [selected, setSelected] = createSignal<string>();
  const active = createMemo(() => selected() ?? props.files[0]!);

  return (
    <div class="my-6 overflow-hidden rounded-lg border border-border">
      <Tabs defaultValue="preview" class="gap-0">
        <div class="border-b border-border bg-muted/50 p-1">
          <TabsList class="bg-transparent p-0">
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="preview" class="p-3 sm:p-6">
          {props.children}
        </TabsContent>

        <TabsContent value="code" class="m-0">
          <Show when={props.files.length > 1}>
            <div class="flex gap-1 overflow-x-auto border-b border-border px-3 py-2">
              <For each={props.files}>
                {(file) => (
                  <button
                    type="button"
                    onClick={() => setSelected(file)}
                    data-active={active() === file ? "" : undefined}
                    class="shrink-0 rounded-md px-2 py-1 font-mono text-xs text-muted-foreground transition-colors data-active:bg-muted data-active:text-foreground"
                  >
                    {sourceLabel(file)}
                  </button>
                )}
              </For>
            </div>
          </Show>
          <SourceView path={active()} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SourceView(props: { path: string }) {
  const load = createMemo(() => REGISTRY_SOURCES[props.path]);
  const [mod] = createResource(load, (fn) => fn());

  return (
    <Show
      when={REGISTRY_SOURCES[props.path]}
      fallback={
        <p class="p-4 font-mono text-sm text-destructive">
          Unknown registry file: {props.path}
        </p>
      }
    >
      <Show
        when={mod()}
        fallback={<p class="p-4 text-sm text-muted-foreground">Loading source…</p>}
      >
        {(m) => (
          <div class="relative">
            <CopyButton
              text={() => m().code}
              class="absolute top-1.5 right-1.5 z-10 bg-muted hover:bg-border"
            />
            {/* Shiki emits a complete <pre>; rendering it as HTML is the whole
                point of highlighting at build time. The content is our own
                source, read off disk by a Vite plugin — never user input. */}
            <div
              class="docs-code max-h-[32rem] overflow-auto text-sm"
              // oxlint-disable-next-line solid/no-innerhtml -- see the comment above.
              innerHTML={m().html}
            />
          </div>
        )}
      </Show>
    </Show>
  );
}
