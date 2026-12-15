/**
 * The command that adds one component, with a tab per package manager and a
 * copy button for the one showing.
 */
import { createSignal, For } from "solid-js";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CopyButton } from "@/docs/preview";
import { registryUrl } from "@/docs/registry";
import { cn } from "@/lib/utils";

const managers = [
  { id: "pnpm", run: "pnpm dlx" },
  { id: "npm", run: "npx" },
  { id: "yarn", run: "yarn dlx" },
  { id: "bun", run: "bunx" },
];

export function InstallCommand(props: { name: string; class?: string }) {
  const [manager, setManager] = createSignal("pnpm");
  const command = (run: string) =>
    `${run} shadcn@latest add ${registryUrl()}/${props.name}.json`;
  const current = () =>
    command(managers.find((m) => m.id === manager())?.run ?? managers[0]!.run);

  return (
    <Tabs
      value={manager()}
      onValueChange={(e) => setManager(e.value)}
      class={cn(
        "gap-0 overflow-hidden rounded-lg border border-border bg-background",
        props.class,
      )}
    >
      <div class="flex items-center justify-between border-b border-border bg-muted/50 py-1 pr-1 pl-1">
        <TabsList class="bg-transparent p-0 font-mono" aria-label="Package manager">
          <For each={managers}>
            {(m) => (
              <TabsTrigger value={m.id} class="text-xs">
                {m.id}
              </TabsTrigger>
            )}
          </For>
        </TabsList>
        <CopyButton text={current} />
      </div>
      <For each={managers}>
        {(m) => (
          <TabsContent value={m.id}>
            <pre class="px-3 py-3 font-mono text-xs leading-relaxed break-all whitespace-pre-wrap">
              <code>{command(m.run)}</code>
            </pre>
          </TabsContent>
        )}
      </For>
    </Tabs>
  );
}
