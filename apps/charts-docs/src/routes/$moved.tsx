/**
 * Each chart used to have a demo page at `/<name>` beside its docs page. The
 * demos are now the Examples on the docs page, so the old addresses forward
 * there. The site is static files, with no server to redirect: each old address
 * is built as a small page that sends the browser on (vite.config.ts lists them
 * for the build). Any other one-segment address is a 404.
 */
import { createFileRoute, notFound, useNavigate } from "@tanstack/solid-router";
import { onMount } from "solid-js";

import { MOVED_PAGES } from "~/lib/nav";

const target = (segment: string) =>
  MOVED_PAGES.find((page) => page.from === `/${segment}`)?.to;

export const Route = createFileRoute("/$moved")({
  loader: ({ params }) => {
    if (!target(params.moved)) throw notFound();
    return null;
  },
  head: ({ params }) => ({
    meta: [
      { "http-equiv": "refresh", content: `0; url=${target(params.moved) ?? "/"}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Moved,
});

function Moved() {
  const params = Route.useParams();
  const navigate = useNavigate();
  const to = () => target(params().moved) ?? "/";
  onMount(() => void navigate({ to: to(), replace: true }));
  return (
    <main class="mx-auto max-w-md px-6 py-24">
      <h1 class="text-2xl font-semibold tracking-[-0.02em]">This page has moved</h1>
      <p class="mt-3 text-muted-foreground">
        The chart demos are now the examples on each chart's page:{" "}
        <a href={to()} class="font-medium text-foreground underline underline-offset-4">
          {to()}
        </a>
        .
      </p>
    </main>
  );
}
