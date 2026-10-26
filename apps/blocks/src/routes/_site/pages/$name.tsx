import { Link, createFileRoute, notFound } from "@tanstack/solid-router";
import { For } from "solid-js";

import { ItemDetail } from "~/components/item-detail";
import { findBlock, findPage } from "~/lib/blocks";
import { SITE_NAME } from "~/lib/site";

export const Route = createFileRoute("/_site/pages/$name")({
  loader: ({ params }) => {
    const page = findPage(params.name);
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Page"} — ${SITE_NAME}` },
      { name: "description", content: loaderData?.description ?? "" },
    ],
  }),
  component: PagePage,
});

function PagePage() {
  const page = Route.useLoaderData();
  return (
    <ItemDetail
      kind="pages"
      name={page().name}
      title={page().title}
      description={page().description}
      crumb="Pages"
      installs="Installs the page and every block it is assembled from, with their effects and Solid Arc components."
    >
      <section class="mt-12">
        <h2 class="text-lg font-semibold text-foreground">Built from</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Top to bottom, each one a block you can use on its own.
        </p>
        <ol class="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <For each={page().blocks}>
            {(name, i) => (
              <li>
                <Link
                  to="/blocks/$name"
                  params={{ name }}
                  class="flex items-center gap-3 rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm transition-colors hover:border-foreground/20"
                >
                  <span class="font-mono text-xs text-muted-foreground">
                    {String(i() + 1).padStart(2, "0")}
                  </span>
                  <span class="text-foreground">{findBlock(name)?.title ?? name}</span>
                </Link>
              </li>
            )}
          </For>
        </ol>
      </section>
    </ItemDetail>
  );
}
