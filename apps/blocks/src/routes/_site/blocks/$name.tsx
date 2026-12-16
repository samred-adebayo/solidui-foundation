import { BLOCKS, CATEGORIES } from "@solidui/blocks/catalog";
import { GuideRails } from "@solidui/effects/guide-rails";
import { createFileRoute, notFound } from "@tanstack/solid-router";
import { For, Show } from "solid-js";

import { ItemDetail } from "~/components/item-detail";
import { CardGrid, ItemCard, PrevNext, SectionTitle } from "~/components/site";
import { findBlock, neighbours, pagesUsingBlock } from "~/lib/blocks";
import { SITE_NAME } from "~/lib/site";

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

function BlockPage() {
  const block = Route.useLoaderData();
  const pages = () => pagesUsingBlock(block().name);
  const around = () => neighbours(BLOCKS, block().name);
  return (
    <ItemDetail
      kind="blocks"
      name={block().name}
      title={block().title}
      description={block().description}
      group={CATEGORIES[block().category].title}
      installs="One command copies the block into your app, with the effects it uses and the components it is built from."
    >
      <Show when={pages().length > 0}>
        <GuideRails>
          <SectionTitle
            title={pages().length === 1 ? "Used in this page" : "Used in these pages"}
            lede="See it in place, next to the sections around it."
          />
          <CardGrid class="sm:grid-cols-2 lg:grid-cols-3">
            <For each={pages()}>
              {(page) => (
                <ItemCard
                  kind="pages"
                  name={page.name}
                  title={page.title}
                  note={`${page.blocks.length} blocks`}
                />
              )}
            </For>
          </CardGrid>
        </GuideRails>
      </Show>
      <GuideRails>
        <PrevNext to="/blocks/$name" previous={around().previous} next={around().next} />
      </GuideRails>
    </ItemDetail>
  );
}
