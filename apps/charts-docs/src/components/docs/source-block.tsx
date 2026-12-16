/**
 * One registry file's source, with the path it installs to as a title bar.
 *
 * Same `?shiki` route as ComponentPreview's Code tab: this is the shipped
 * source, not a transcription. The `target` is the path shadcn writes to in the
 * consumer's project, so a reader can match the panel to a file on disk.
 */
import { CopyButton } from "@solidui/site/code";
import { Show, createMemo, createResource } from "solid-js";

import { REGISTRY_SOURCES } from "./registry-sources";

/** Where `shadcn add` puts a registry file. Mirrors registry.json's targets. */
export function installTarget(registryPath: string): string {
  return `components/solid-charts/${registryPath}`;
}

export function SourceBlock(props: { file: string; target?: string }) {
  const load = createMemo(() => REGISTRY_SOURCES[props.file]);
  const [mod] = createResource(load, (fn) => fn());

  return (
    <Show
      when={REGISTRY_SOURCES[props.file]}
      fallback={
        <p class="my-4 font-mono text-sm text-destructive">
          Unknown registry file: {props.file}
        </p>
      }
    >
      <div class="my-4 overflow-hidden rounded-lg border border-border">
        <div class="flex items-center justify-between gap-4 border-b border-border bg-muted/50 py-1 pr-1 pl-3">
          <span class="truncate font-mono text-xs text-muted-foreground">
            {props.target ?? installTarget(props.file)}
          </span>
          <Show when={mod()}>{(m) => <CopyButton text={() => m().code} />}</Show>
        </div>
        <Show
          when={mod()}
          fallback={<p class="p-4 text-sm text-muted-foreground">Loading source…</p>}
        >
          {/* Shiki emits a complete <pre>; this is our own source read off disk
              by a Vite plugin, never user input. */}
          {(m) => (
            // oxlint-disable-next-line solid/no-innerhtml -- see the comment above.
            <div class="max-h-[32rem] overflow-auto text-sm" innerHTML={m().html} />
          )}
        </Show>
      </div>
    </Show>
  );
}
