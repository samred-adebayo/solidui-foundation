import { GuideRails } from "@solidui/effects/guide-rails";
import { Link, createFileRoute, notFound } from "@tanstack/solid-router";
import ArrowLeft from "lucide-solid/icons/arrow-left";
import ArrowRight from "lucide-solid/icons/arrow-right";
import { Show, Suspense } from "solid-js";
import { Dynamic } from "solid-js/web";

import { DOCS_PAGES, findDocsPage } from "../../components/docs/docs-pages";
import { DocsMenu, DocsSidebar } from "../../components/docs/docs-sidebar";
import { PageLedeProvider } from "../../components/docs/lede";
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

const stepClass =
  "group flex min-w-0 flex-col gap-1 py-5 text-sm text-muted-foreground transition-colors hover:text-foreground";

/**
 * A docs page, on the same guide rails as the rest of the site: the sidebar,
 * the page, and what is on it. Under 768px the sidebar becomes a menu above
 * the page; under 1280px the right-hand list is dropped.
 */
function DocsPageRoute() {
  const params = Route.useParams();
  const page = () => findDocsPage(params()._splat ?? "");
  const index = () => DOCS_PAGES.findIndex((p) => p.slug === page()?.slug);
  const previous = () => (index() > 0 ? DOCS_PAGES[index() - 1] : undefined);
  const next = () => (index() >= 0 ? DOCS_PAGES[index() + 1] : undefined);

  return (
    <GuideRails top={false} bottom>
      <DocsMenu current={page()?.title} />
      <div class="grid *:min-w-0 md:grid-cols-[13rem_minmax(0,1fr)] xl:grid-cols-[13rem_minmax(0,1fr)_13rem]">
        <DocsSidebar />
        <main class="px-4 pt-10 sm:px-6 lg:px-10">
          <Show when={page()}>
            {(p) => (
              <Suspense fallback={<p class="text-sm text-muted-foreground">Loading…</p>}>
                {/* Each page has its own lazy component, so navigating between
                    docs pages swaps components rather than reusing the first. */}
                <article class="docs-prose">
                  <PageLedeProvider value={() => p().description}>
                    <Dynamic component={p().Content} components={mdxComponents} />
                  </PageLedeProvider>
                </article>
              </Suspense>
            )}
          </Show>
          <nav
            class="mt-14 grid grid-cols-2 gap-4 border-t border-dashed border-border"
            aria-label="Previous and next page"
          >
            <Show when={previous()} fallback={<span />}>
              {(p) => (
                <Link to="/docs/$" params={{ _splat: p().slug }} class={stepClass}>
                  <span class="flex items-center gap-1">
                    <ArrowLeft class="size-3.5" />
                    Previous
                  </span>
                  <span class="truncate text-base font-medium text-foreground">
                    {p().title}
                  </span>
                </Link>
              )}
            </Show>
            <Show when={next()}>
              {(p) => (
                <Link
                  to="/docs/$"
                  params={{ _splat: p().slug }}
                  class={`${stepClass} items-end text-right`}
                >
                  <span class="flex items-center gap-1">
                    Next
                    <ArrowRight class="size-3.5" />
                  </span>
                  <span class="max-w-full truncate text-base font-medium text-foreground">
                    {p().title}
                  </span>
                </Link>
              )}
            </Show>
          </nav>
        </main>
        <Show when={page()}>{(p) => <OnThisPage headings={p().headings} />}</Show>
      </div>
    </GuideRails>
  );
}
