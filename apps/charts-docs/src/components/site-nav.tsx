/**
 * Site chrome, rendered by the root route so every page carries it: the header
 * and footer every SolidUI site shares, set on the same guide rails as the
 * pages between them.
 */
import { SiteFooter as FamilyFooter } from "@solidui/site/footer";
import { SiteHeader as FamilyHeader, siteNavLinkClass } from "@solidui/site/header";
import { Link, useNavigate } from "@tanstack/solid-router";
import { For } from "solid-js";

import { CHART_LINKS, OTHER_LINKS } from "../lib/nav";

// The link tables live in `~/lib/nav.ts` so the post-build SEO script can read
// them without importing JSX. Re-exported here because this is where callers
// have always found them.
export { CHART_LINKS, OTHER_LINKS };

export function SiteNav() {
  const navigate = useNavigate();
  return (
    <FamilyHeader
      section="charts"
      contained
      home={(link) => <Link to="/" {...link} />}
      // A search result on this site: its address, and the part of the page
      // after a `#`.
      navigate={(path) => {
        const [to, hash] = path.split("#");
        void navigate({ to, hash });
      }}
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
  );
}

export function SiteFooter() {
  return <FamilyFooter section="charts" contained />;
}
