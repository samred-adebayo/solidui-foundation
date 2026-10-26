import { createFileRoute, notFound } from "@tanstack/solid-router";
import { Show } from "solid-js";
import { Dynamic } from "solid-js/web";

import { findBlock, findPage, itemComponent } from "~/lib/blocks";
import { SITE_NAME } from "~/lib/site";

/**
 * A block or page on its own, full width, nothing around it. The catalog and the block
 * pages show this route in iframes, so the block lays out against a real
 * viewport width and its styles cannot leak into the page around it.
 */
export const Route = createFileRoute("/view/$name")({
  loader: ({ params }) => {
    const item = findBlock(params.name) ?? findPage(params.name);
    if (!item) throw notFound();
    return { title: item.title };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? "Block"} — ${SITE_NAME}` },
      // The block page is the one to index; this is its bare preview.
      { name: "robots", content: "noindex" },
    ],
  }),
  component: BlockView,
});

function BlockView() {
  const params = Route.useParams();
  return (
    <Show when={itemComponent(params().name)}>
      {(component) => <Dynamic component={component()} />}
    </Show>
  );
}
