import { GuideRails } from "@solidui/effects/guide-rails";
import { SECTIONS } from "@solidui/site/config";
import { InstallCommand } from "@solidui/site/install-command";
import { Button } from "@solidui/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@solidui/ui/tabs";
import { Link } from "@tanstack/solid-router";
import ExternalLink from "lucide-solid/icons/external-link";
import { type JSX, Show, createSignal, onMount } from "solid-js";

import { PreviewStage, type ViewportId, ViewportToggle } from "~/components/preview";
import { Chips, PageHeader } from "~/components/site";
import { SourceFiles } from "~/components/source-files";
import { usesOf } from "~/lib/blocks";
import { REGISTRY_URL } from "~/lib/site";

export type ItemDetailProps = {
  kind: "blocks" | "pages";
  name: string;
  title: string;
  description: string;
  /** A block's category, for the breadcrumb. */
  group?: string;
  /** What the install command brings in, under "Install". */
  installs: string;
  /** The sections after installation: what it is built from, where it is used, previous and next. */
  children?: JSX.Element;
};

/** A block's or page's own page: a preview at three widths, its source, how to install it and what it is built from. */
export function ItemDetail(props: ItemDetailProps) {
  const [viewport, setViewport] = createSignal<ViewportId>("desktop");
  const [tab, setTab] = createSignal("preview");
  // The source is fetched the first time the Code tab opens, then kept.
  const [codeOpened, setCodeOpened] = createSignal(false);

  // On a phone the desktop layout would be scaled to a quarter of its size;
  // start with the layout the phone itself would get.
  onMount(() => {
    if (window.innerWidth < 640) setViewport("mobile");
  });

  const uses = () => usesOf(props.name);

  return (
    <main>
      <GuideRails top={false}>
        <PageHeader
          index={props.kind}
          group={props.group}
          title={props.title}
          lede={props.description}
        />
      </GuideRails>

      <GuideRails>
        <Tabs
          value={tab()}
          onValueChange={(e) => {
            setTab(e.value);
            if (e.value === "code") setCodeOpened(true);
          }}
          class="gap-0"
        >
          <div class="flex flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
            <TabsList>
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="code">Code</TabsTrigger>
            </TabsList>
            <div class="flex items-center gap-1">
              <Show when={tab() === "preview"}>
                <ViewportToggle value={viewport()} onChange={setViewport} />
              </Show>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Open the preview in a new tab"
                asChild={(p) => (
                  <a href={`/view/${props.name}`} target="_blank" {...p()} />
                )}
              >
                <ExternalLink />
              </Button>
            </div>
          </div>

          <TabsContent value="preview" class="border-t border-dashed border-border">
            <PreviewStage
              name={props.name}
              title={props.title}
              viewport={viewport()}
              class="h-[max(72vh,34rem)]"
            />
          </TabsContent>

          <TabsContent value="code" class="border-t border-dashed border-border">
            <Show when={codeOpened()}>
              <SourceFiles kind={props.kind} name={props.name} />
            </Show>
          </TabsContent>
        </Tabs>
      </GuideRails>

      <GuideRails>
        <div class="grid *:min-w-0 lg:grid-cols-2">
          <section class="px-4 py-10 sm:px-6">
            <h2 class="text-2xl font-semibold tracking-[-0.02em]">Install</h2>
            <p class="mt-2 text-pretty text-muted-foreground">{props.installs}</p>
            <InstallCommand url={`${REGISTRY_URL}/${props.name}.json`} class="mt-5" />
          </section>

          <section class="border-t border-dashed border-border px-4 py-10 sm:px-6 lg:border-t-0 lg:border-l">
            <h2 class="text-2xl font-semibold tracking-[-0.02em]">Built from</h2>
            <dl class="mt-4 grid gap-5">
              <Show when={uses().effects.length > 0}>
                <div>
                  <dt class="text-sm text-muted-foreground">Effects</dt>
                  <dd class="mt-2">
                    <Chips items={uses().effects}>
                      {(name, link) => (
                        <Link to="/effects/$name" params={{ name }} {...link}>
                          {name}
                        </Link>
                      )}
                    </Chips>
                  </dd>
                </div>
              </Show>
              <Show when={uses().ui.length > 0}>
                <div>
                  <dt class="text-sm text-muted-foreground">Components</dt>
                  <dd class="mt-2">
                    <Chips items={uses().ui}>
                      {(name, link) => (
                        <a
                          href={`${SECTIONS.components.url}/components/${name}`}
                          {...link}
                        >
                          {name}
                        </a>
                      )}
                    </Chips>
                  </dd>
                </div>
              </Show>
              <Show when={uses().charts.length > 0}>
                <div>
                  <dt class="text-sm text-muted-foreground">Charts</dt>
                  <dd class="mt-2">
                    <Chips items={uses().charts}>
                      {(name, link) => (
                        <a href={`${SECTIONS.charts.url}/docs/charts/${name}`} {...link}>
                          {name}
                        </a>
                      )}
                    </Chips>
                  </dd>
                </div>
              </Show>
            </dl>
          </section>
        </div>
      </GuideRails>

      {props.children}
    </main>
  );
}
