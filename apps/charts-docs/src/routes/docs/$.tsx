import { createFileRoute, notFound } from "@tanstack/solid-router";
import { Show, Suspense } from "solid-js";
import { Dynamic } from "solid-js/web";

import { findDocsPage } from "../../components/docs/docs-pages";
import { DocsSidebar } from "../../components/docs/docs-sidebar";
import { mdxComponents } from "../../components/docs/mdx-components";
import { OnThisPage } from "../../components/docs/on-this-page";
import { headFor } from "../../lib/head";

export const Route = createFileRoute("/docs/$")({
  head: ({ params }) => headFor(`/docs/${params._splat ?? ""}`),
  component: DocsPageRoute,
  loader: ({ params }) => {
    const page = findDocsPage(params._splat ?? "");
    if (!page) throw notFound();
    return { slug: page.slug };
  },
});

function DocsPageRoute() {
  const params = Route.useParams();
  const page = () => findDocsPage(params()._splat ?? "");

  return (
    <div class="mx-auto flex w-full max-w-7xl gap-10 px-6 py-10">
      <DocsSidebar />
      <main class="min-w-0 flex-1">
        <Show when={page()}>
          {(p) => (
            <>
              <h1 class="sr-only">{p().title}</h1>
              <Suspense fallback={<p class="text-sm text-muted-foreground">Loading…</p>}>
                {/* Each page has its own lazy component, so navigating between
                    docs pages swaps components rather than reusing the first. */}
                <article class="docs-prose">
                  <Dynamic component={p().Content} components={mdxComponents} />
                </article>
              </Suspense>
            </>
          )}
        </Show>
      </main>
      <Show when={page()}>{(p) => <OnThisPage headings={p().headings} />}</Show>
    </div>
  );
}
