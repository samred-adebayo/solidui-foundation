/**
 * The header all three SolidUI sites share: the wordmark, the three sections,
 * the site's own links, search, the theme toggle and the repository.
 *
 * This package knows nothing about a site's router, so links to the other two
 * sites are plain anchors and a site passes in functions that render its own
 * links. Give each link `siteNavLinkClass` so it matches the section links:
 *
 *   <SiteHeader
 *     section="components"
 *     home={(p) => <Link to="/" {...p} />}
 *     links={() => <Link to="/docs" class={siteNavLinkClass}>Docs</Link>}
 *     navigate={(path) => navigate({ to: path })}
 *   />
 *
 * Under `md` the section and site links move into a sheet. The links are drawn
 * in both places, which is why they come as functions: an element can only sit
 * in one place, and reading `children` twice breaks hydration.
 */
import MenuIcon from "lucide-solid/icons/menu";
import { createSignal, For, type JSX, Show } from "solid-js";

import { Button } from "@/components/ui/button/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet/sheet";
import { cn } from "@/lib/utils";

import { GithubMark, SiteMark } from "./brand";
import {
  FAMILY_NAME,
  GITHUB_URL,
  SECTION_ORDER,
  SECTIONS,
  type SectionId,
  sectionHref,
} from "./config";
import { SiteSearch } from "./search";
import { ThemeToggle } from "./theme-toggle";

/** The look of a link in the header. Put it on the links a site passes in. */
export const siteNavLinkClass =
  "rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground [&[aria-current]]:font-medium [&[aria-current]]:text-foreground";

/** What `home` receives: spread it onto the site's own link to "/". */
export type HomeLinkProps = {
  class: string;
  "aria-current"?: "true";
  children: JSX.Element;
};

export type SiteHeaderProps = {
  /** The site this header is on. */
  section: SectionId;
  /**
   * Hold the bar to the page container and draw the guide rails at its edges,
   * for pages laid out on rails. Layouts with a sidebar leave it off and the
   * bar spans the window.
   */
  contained?: boolean;
  /**
   * Renders a link to this site's home page. Pass the router's link so the
   * section link navigates without a reload; a plain anchor is used otherwise.
   */
  home?: (props: HomeLinkProps) => JSX.Element;
  /** Renders the site's own links, shown after the section links. */
  links?: () => JSX.Element;
  /**
   * Goes to an address on this site through its router, for a search result.
   * Without it a result is a page load.
   */
  navigate?: (path: string) => void;
};

export function SiteHeader(props: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = createSignal(false);

  const home = (link: HomeLinkProps) =>
    props.home ? (
      props.home(link)
    ) : (
      <a href="/" class={link.class} aria-current={link["aria-current"]}>
        {link.children}
      </a>
    );

  /** One link per section: this site's through `home`, the others as anchors. */
  const sectionLinks = (linkClass: string) => (
    <For each={SECTION_ORDER}>
      {(id) => (
        <Show
          when={id === props.section}
          fallback={
            <a href={sectionHref(id, "/", props.section)} class={linkClass}>
              {SECTIONS[id].label}
            </a>
          }
        >
          {home({
            class: linkClass,
            "aria-current": "true",
            children: SECTIONS[id].label,
          })}
        </Show>
      )}
    </For>
  );

  return (
    <header
      data-slot="site-header"
      class={cn(
        "sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm",
        props.contained && "border-dashed",
      )}
    >
      <div
        class={cn(
          "flex h-14 items-center gap-5",
          props.contained
            ? "mx-auto max-w-6xl border-x border-dashed border-border px-4 sm:px-6"
            : "px-4 sm:px-6",
        )}
      >
        <a
          href={sectionHref("components", "/", props.section)}
          class="flex items-center gap-2 font-semibold tracking-tight"
        >
          <SiteMark class="size-5 text-brand" />
          {FAMILY_NAME}
        </a>

        <nav class="hidden items-center gap-0.5 md:flex" aria-label="Sections">
          {sectionLinks(siteNavLinkClass)}
        </nav>
        <Show when={props.links}>
          {(links) => (
            <>
              <span class="hidden h-4 w-px bg-border md:block" aria-hidden="true" />
              <nav class="hidden items-center gap-0.5 md:flex" aria-label="This site">
                {links()()}
              </nav>
            </>
          )}
        </Show>

        <div class="ml-auto flex items-center gap-1">
          <SiteSearch section={props.section} navigate={props.navigate} />
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon-sm"
            asChild={(p) => (
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={`${FAMILY_NAME} on GitHub`}
                {...p()}
              >
                <GithubMark />
              </a>
            )}
          />

          <Sheet open={menuOpen()} onOpenChange={(e) => setMenuOpen(e.open)}>
            <SheetTrigger
              asChild={(p) => (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  class="md:hidden"
                  aria-label="Open menu"
                  {...p()}
                >
                  <MenuIcon />
                </Button>
              )}
            />
            <SheetContent side="right" class="w-72">
              <SheetHeader>
                <SheetTitle>{FAMILY_NAME}</SheetTitle>
                <SheetDescription>Sections and pages</SheetDescription>
              </SheetHeader>
              {/* A link closes the sheet: the router swaps the page under it
                  without a reload, so nothing else would. */}
              {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- the links inside take the keys; this only hears their clicks */}
              <div
                class="flex flex-col gap-6 overflow-auto p-4"
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("a")) setMenuOpen(false);
                }}
              >
                <nav
                  class="flex flex-col *:px-2 *:py-2 *:text-base"
                  aria-label="Sections"
                >
                  {sectionLinks(siteNavLinkClass)}
                </nav>
                <Show when={props.links}>
                  {(links) => (
                    <nav
                      class="flex flex-col border-t border-border pt-4 *:px-2 *:py-2 *:text-base"
                      aria-label="This site"
                    >
                      {links()()}
                    </nav>
                  )}
                </Show>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
