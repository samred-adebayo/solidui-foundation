import { PAGES } from "@solidui/blocks/catalog";
import { GuideRails } from "@solidui/effects/guide-rails";
import { createFileRoute } from "@tanstack/solid-router";
import { For } from "solid-js";

import { CardGrid, ItemCard, PageHeader } from "~/components/site";
import { SITE_NAME } from "~/lib/site";

const description = `${PAGES.length} complete landing pages for SolidJS, each assembled from blocks and each in its own style. Install one and you get every block it uses.`;

export const Route = createFileRoute("/_site/pages/")({
  head: () => ({
    meta: [
      { title: `Pages — ${SITE_NAME}` },
      { name: "description", content: description },
    ],
  }),
  component: PagesIndex,
});

function PagesIndex() {
  return (
    <main>
      <GuideRails top={false}>
        <PageHeader title="Pages" lede={description} />
        <CardGrid class="md:grid-cols-2">
          <For each={PAGES}>
            {(page) => (
              <ItemCard
                kind="pages"
                name={page.name}
                title={page.title}
                meta={`${page.blocks.length} blocks`}
                note={page.description}
                // Tall, so the card shows the hero and the section under it.
                shape="aspect-[5/6]"
              />
            )}
          </For>
        </CardGrid>
      </GuideRails>
    </main>
  );
}
