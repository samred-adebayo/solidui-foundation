import { CodeBlock } from "@solidui/site/code";
import { For, Suspense, createResource } from "solid-js";

import { type ItemKind, itemSources } from "~/lib/blocks";

/**
 * An item's files, one code block each under its file name. The files are
 * fetched when this is first drawn, so put it behind a tab or a button.
 */
export function SourceFiles(props: { kind: ItemKind; name: string }) {
  const [sources] = createResource(
    () => [props.kind, props.name] as const,
    ([kind, name]) => itemSources(kind, name),
  );
  return (
    <Suspense
      fallback={
        <p class="px-4 py-6 text-sm text-muted-foreground sm:px-6">Loading source…</p>
      }
    >
      <For each={sources()}>
        {([file, source]) => (
          <section class="border-dashed border-border not-first:border-t">
            <h3 class="border-b border-dashed border-border px-4 py-2 font-mono text-xs text-muted-foreground sm:px-6">
              {file}
            </h3>
            <CodeBlock
              flush
              code={source.code}
              html={source.html}
              class="max-h-[640px]"
            />
          </section>
        )}
      </For>
    </Suspense>
  );
}
