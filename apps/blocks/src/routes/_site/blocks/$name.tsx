import { Button } from "@solidui/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@solidui/ui/tabs";
import { Link, createFileRoute, notFound } from "@tanstack/solid-router";
import ExternalLink from "lucide-solid/icons/external-link";
import Monitor from "lucide-solid/icons/monitor";
import Smartphone from "lucide-solid/icons/smartphone";
import Tablet from "lucide-solid/icons/tablet";
import { For, Suspense, createResource, createSignal } from "solid-js";

import { CopyButton } from "~/components/copy-button";
import { blockSources, findBlock } from "~/lib/blocks";
import { REGISTRY_URL, SITE_NAME } from "~/lib/site";

export const Route = createFileRoute("/_site/blocks/$name")({
  loader: ({ params }) => {
    const block = findBlock(params.name);
    if (!block) throw notFound();
    return block;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Block"} — ${SITE_NAME}` },
      { name: "description", content: loaderData?.description ?? "" },
    ],
  }),
  component: BlockPage,
});

/** Preview widths. `null` fills the available space. */
const VIEWPORTS = [
  { id: "desktop", label: "Desktop", width: null, icon: Monitor },
  { id: "tablet", label: "Tablet", width: 768, icon: Tablet },
  { id: "mobile", label: "Mobile", width: 390, icon: Smartphone },
] as const;

type ViewportId = (typeof VIEWPORTS)[number]["id"];

function BlockPage() {
  const block = Route.useLoaderData();
  const [viewport, setViewport] = createSignal<ViewportId>("desktop");
  const [sources] = createResource(() => block().name, blockSources);

  const width = () => VIEWPORTS.find((v) => v.id === viewport())?.width ?? null;
  const install = () => `npx shadcn@latest add ${REGISTRY_URL}/${block().name}.json`;

  return (
    <main class="mx-auto max-w-7xl px-6 py-10">
      <nav class="text-sm text-muted-foreground">
        <Link to="/" class="hover:text-foreground">
          Blocks
        </Link>
        <span class="px-2">/</span>
        <span class="text-foreground">{block().title}</span>
      </nav>

      <div class="mt-6 grid gap-4 md:grid-cols-[1fr_minmax(0,28rem)] md:items-end">
        <h1 class="text-3xl font-semibold tracking-tight text-foreground">
          {block().title}
        </h1>
        <p class="text-sm text-muted-foreground">{block().description}</p>
      </div>

      <Tabs defaultValue="preview" class="mt-8">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <TabsList>
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Code</TabsTrigger>
          </TabsList>

          <div class="flex items-center gap-1">
            <For each={VIEWPORTS}>
              {(v) => (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={v.label}
                  aria-pressed={viewport() === v.id}
                  class="aria-pressed:bg-muted aria-pressed:text-foreground"
                  onClick={() => setViewport(v.id)}
                >
                  <v.icon />
                </Button>
              )}
            </For>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Open preview in a new tab"
              asChild={(p) => (
                <a href={`/view/${block().name}`} target="_blank" {...p()} />
              )}
            >
              <ExternalLink />
            </Button>
          </div>
        </div>

        <TabsContent value="preview" class="mt-4">
          <div class="rounded-2xl border border-border bg-muted/40 p-1.5">
            <div class="flex justify-center overflow-hidden rounded-xl border border-border bg-muted/60">
              <iframe
                src={`/view/${block().name}`}
                title={`${block().title} preview`}
                class="h-[720px] max-w-full bg-background transition-[width] duration-300"
                style={{ width: width() ? `${width()}px` : "100%" }}
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="code" class="mt-4">
          <Suspense
            fallback={<p class="text-sm text-muted-foreground">Loading source…</p>}
          >
            <For each={sources()}>
              {([file, code]) => (
                <div class="mb-4 overflow-hidden rounded-xl border border-border">
                  <div class="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-1.5">
                    <span class="font-mono text-xs text-muted-foreground">{file}</span>
                    <CopyButton value={code} label={`Copy ${file}`} />
                  </div>
                  <pre class="max-h-[640px] overflow-auto p-4 text-sm">
                    <code class="font-mono">{code}</code>
                  </pre>
                </div>
              )}
            </For>
          </Suspense>
        </TabsContent>
      </Tabs>

      <section class="mt-12">
        <h2 class="text-lg font-semibold text-foreground">Installation</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Installs the block, the effects it uses, and the Solid Arc components it builds
          on.
        </p>
        <div class="mt-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/40 py-2 pr-2 pl-4">
          <code class="overflow-x-auto font-mono text-sm whitespace-nowrap">
            {install()}
          </code>
          <CopyButton value={install()} label="Copy install command" />
        </div>
      </section>
    </main>
  );
}
