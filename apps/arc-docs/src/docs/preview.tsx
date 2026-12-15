/**
 * Shared chrome for /previews/<name> pages: title + description from
 * registry.json, the install command, and the component source for manual
 * copy-paste. The page's own examples render as children.
 */
import CheckIcon from "lucide-solid/icons/check";
import ChevronRightIcon from "lucide-solid/icons/chevron-right";
import CopyIcon from "lucide-solid/icons/copy";
import { children, createResource, createSignal, For, type JSX, Show } from "solid-js";

import { Button } from "@/components/ui/button/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
} from "@/components/ui/collapsible/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs/tabs";
import { cn } from "@/lib/utils";

import { getItem, installCommand, loadSource } from "./registry";

export function CopyButton(props: { text: () => string; class?: string }) {
  const [copied, setCopied] = createSignal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const copy = async () => {
    await navigator.clipboard.writeText(props.text());
    setCopied(true);
    clearTimeout(timer);
    timer = setTimeout(() => setCopied(false), 1500);
  };
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      class={props.class}
      onClick={copy}
      aria-label={copied() ? "Copied" : "Copy"}
    >
      <Show when={copied()} fallback={<CopyIcon />}>
        <CheckIcon />
      </Show>
    </Button>
  );
}

export function CodeBlock(props: { code: string; class?: string }) {
  return (
    <div class={cn("relative rounded-lg border border-border bg-muted/50", props.class)}>
      <CopyButton
        text={() => props.code}
        class="absolute top-1.5 right-1.5 bg-muted hover:bg-border"
      />
      <pre class="overflow-x-auto p-3 pr-12 font-mono text-xs leading-relaxed">
        <code>{props.code}</code>
      </pre>
    </div>
  );
}

function SourceFile(props: { path: string }) {
  const [source] = createResource(() => props.path, loadSource);
  return (
    <Show
      when={source()}
      fallback={<p class="p-3 text-xs text-muted-foreground">Loading…</p>}
    >
      {(code) => <CodeBlock code={code()} class="max-h-[32rem] overflow-y-auto" />}
    </Show>
  );
}

const fileName = (path: string) => path.split("/").pop() ?? path;

export function PreviewPage(props: {
  /** Registry item name — also the route segment. */
  name: string;
  /** Optional extra intro under the registry description. */
  intro?: JSX.Element;
  children: JSX.Element;
}) {
  const item = () => getItem(props.name);
  // Resolve `intro` once. Reading a JSX prop builds its elements again each
  // time, so reading it in `when` and again as the child made the client look
  // for an element the server never sent, and hydration threw.
  const intro = children(() => props.intro);

  return (
    <div class="flex max-w-3xl flex-col gap-10 p-4 sm:p-8">
      <header class="flex flex-col gap-3">
        <div>
          <h1 class="text-lg font-semibold">{item()?.title ?? props.name}</h1>
          <p class="mt-1 text-sm text-muted-foreground">{item()?.description}</p>
          <Show when={intro()}>
            <p class="mt-1 text-sm text-muted-foreground">{intro()}</p>
          </Show>
        </div>
        <Show when={item()}>
          <CodeBlock code={installCommand(props.name)} />
        </Show>
      </header>

      {props.children}

      <Show when={item()}>
        {(it) => (
          <Collapsible class="border-t border-border pt-6">
            <CollapsibleTrigger class="flex items-center gap-2 text-sm font-medium">
              <CollapsibleIndicator>
                <ChevronRightIcon class="size-4" />
              </CollapsibleIndicator>
              Source
              <span class="font-normal text-muted-foreground">
                — copy into components/ui/{props.name}/
              </span>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <Tabs defaultValue={it().files[0]} class="pt-4">
                <TabsList variant="line">
                  <For each={it().files}>
                    {(path) => <TabsTrigger value={path}>{fileName(path)}</TabsTrigger>}
                  </For>
                </TabsList>
                <For each={it().files}>
                  {(path) => (
                    <TabsContent value={path}>
                      <SourceFile path={path} />
                    </TabsContent>
                  )}
                </For>
              </Tabs>
            </CollapsibleContent>
          </Collapsible>
        )}
      </Show>
    </div>
  );
}

/** One titled example on a preview page. */
export function Example(props: {
  title: string;
  description?: string;
  class?: string;
  children: JSX.Element;
}) {
  return (
    <section class="flex flex-col gap-3">
      <div>
        <h2 class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {props.title}
        </h2>
        <Show when={props.description}>
          <p class="mt-0.5 text-xs text-muted-foreground">{props.description}</p>
        </Show>
      </div>
      <div class={cn("flex flex-wrap items-start gap-3", props.class)}>
        {props.children}
      </div>
    </section>
  );
}
