/**
 * A shell command, per package manager.
 *
 * Two shapes, one table:
 *   <CommandBlock packages={["echarts"]} />   → add a dependency
 *   <CommandBlock registryItem="line-chart" /> → run the shadcn CLI
 *
 * They differ only in the verb (`add` vs the dlx-style runner), so deriving
 * both from one table keeps a fifth package manager a one-line change instead
 * of an eight-place edit.
 */
import { CopyButton } from "@solidui/site/code";
import { registryUrl } from "@solidui/site/config";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@solidui/ui/tabs";
import { For, Show, createSignal } from "solid-js";

/**
 * Where the registry items are served: this site's `public/r`, built by
 * packages/charts/scripts/build-registry.mts. Nothing for a consumer to add to
 * components.json; the install command carries the full URL. The generator
 * takes its address from the same shared config.
 */
export const REGISTRY_URL = registryUrl("charts");

const MANAGERS = [
  { id: "pnpm", label: "pnpm", add: "pnpm add", exec: "pnpm dlx" },
  { id: "npm", label: "npm", add: "npm install", exec: "npx" },
  { id: "yarn", label: "yarn", add: "yarn add", exec: "yarn dlx" },
  { id: "bun", label: "bun", add: "bun add", exec: "bunx" },
] as const;

type Props = { packages?: string[]; registryItem?: string };

function commandFor(pm: (typeof MANAGERS)[number], props: Props): string {
  if (props.registryItem) {
    return `${pm.exec} shadcn@latest add ${REGISTRY_URL}/${props.registryItem}.json`;
  }
  return `${pm.add} ${(props.packages ?? []).join(" ")}`;
}

export function CommandBlock(props: Props) {
  const [manager, setManager] = createSignal<string>(MANAGERS[0].id);
  const current = () =>
    commandFor(MANAGERS.find((pm) => pm.id === manager()) ?? MANAGERS[0], props);

  return (
    <div class="my-4 overflow-hidden rounded-lg border border-border bg-background">
      <Tabs value={manager()} onValueChange={(e) => setManager(e.value)} class="gap-0">
        <div class="flex items-center justify-between border-b border-border bg-muted/50 p-1">
          <TabsList class="bg-transparent p-0 font-mono" aria-label="Package manager">
            <For each={MANAGERS}>
              {(pm) => (
                <TabsTrigger value={pm.id} class="text-xs">
                  {pm.label}
                </TabsTrigger>
              )}
            </For>
          </TabsList>
          <CopyButton text={current} />
        </div>
        <For each={MANAGERS}>
          {(pm) => (
            <TabsContent value={pm.id}>
              <pre class="px-3 py-3 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap">
                <code>{commandFor(pm, props)}</code>
              </pre>
            </TabsContent>
          )}
        </For>
      </Tabs>
      <Show when={!props.registryItem && !props.packages?.length}>
        <p class="p-4 text-sm text-destructive">
          CommandBlock needs either `packages` or `registryItem`.
        </p>
      </Show>
    </div>
  );
}
