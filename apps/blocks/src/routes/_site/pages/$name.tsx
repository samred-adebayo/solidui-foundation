import { PAGES } from "@solidui/blocks/catalog";
import { GuideRails } from "@solidui/effects/guide-rails";
import { createFileRoute, notFound } from "@tanstack/solid-router";
import { For } from "solid-js";

import { ItemDetail } from "~/components/item-detail";
import { CardGrid, ItemCard, PrevNext, SectionTitle } from "~/components/site";
import { findBlock, findPage, neighbours } from "~/lib/blocks";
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
  const around = () => neighbours(PAGES, page().name);
  return (
    <ItemDetail
      kind="pages"
      name={page().name}
      title={page().title}
      description={page().description}
      installs="One command copies the page into your app, with every block it is assembled from, their effects and their components."
    >
      <GuideRails>
        <SectionTitle
          title={`The ${page().blocks.length} blocks in it`}
          lede="In order, top to bottom. Each is a block you can install on its own."
        />
        <CardGrid class="sm:grid-cols-2 lg:grid-cols-3">
          <For each={page().blocks}>
            {(name, i) => (
              <ItemCard
                kind="blocks"
                name={name}
                title={findBlock(name)?.title ?? name}
                note={`${i() + 1} of ${page().blocks.length}`}
              />
            )}
          </For>
        </CardGrid>
      </GuideRails>
      <GuideRails>
        <PrevNext to="/pages/$name" previous={around().previous} next={around().next} />
      </GuideRails>
    </ItemDetail>
  );
}
