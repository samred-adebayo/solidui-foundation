/**
 * Site chrome, rendered by the root route so every page carries it: the header
 * and footer every SolidUI site shares, and under the header a row of links to
 * the eight chart demos.
 *
 * The chart row lives here rather than being repeated per route: "add the new
 * chart to every other page's nav" is exactly the kind of chore that gets
 * skipped once.
 */
import { SiteFooter as FamilyFooter } from "@solidui/site/footer";
import { SiteHeader as FamilyHeader, siteNavLinkClass } from "@solidui/site/header";
import { Link } from "@tanstack/solid-router";
import { For } from "solid-js";

import { CHART_LINKS, OTHER_LINKS } from "../lib/nav";

// The link tables live in `~/lib/nav.ts` so the post-build SEO script can read
// them without importing JSX. Re-exported here because this is where callers
// have always found them.
export { CHART_LINKS, OTHER_LINKS };

export function SiteNav() {
  return (
    <>
      <FamilyHeader
        section="charts"
        home={(link) => <Link to="/" {...link} />}
        links={() => (
          <For each={OTHER_LINKS}>
            {(item) => (
              <Link to={item.to} class={siteNavLinkClass}>
                {item.label}
              </Link>
            )}
          </For>
        )}
      />
      <nav
        class="flex items-center gap-1 overflow-x-auto border-b border-border px-4 py-2 text-sm sm:px-6"
        aria-label="Charts"
      >
        <For each={CHART_LINKS}>
          {(item) => (
            <Link
              to={item.to}
              class="shrink-0 rounded-md px-2.5 py-1 text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ class: "text-foreground bg-muted" }}
            >
              {item.label}
            </Link>
          )}
        </For>
      </nav>
    </>
  );
}

export function SiteFooter() {
  return <FamilyFooter section="charts" />;
}
