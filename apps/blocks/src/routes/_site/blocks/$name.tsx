import { createFileRoute, notFound } from "@tanstack/solid-router";

import { ItemDetail } from "~/components/item-detail";
import { findBlock } from "~/lib/blocks";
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
  return (
    <ItemDetail
      kind="blocks"
      name={block().name}
      title={block().title}
      description={block().description}
      crumb="Blocks"
      installs="Installs the block, the effects it uses, and the Solid Arc components it builds on."
    />
  );
}
