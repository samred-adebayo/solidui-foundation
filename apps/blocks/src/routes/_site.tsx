import { SiteFooter } from "@solidui/site/footer";
import { SiteHeader, siteNavLinkClass } from "@solidui/site/header";
import { Link, Outlet, createFileRoute, useNavigate } from "@tanstack/solid-router";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

/**
 * Every page but the bare /view previews. Pages hang on guide rails: two
 * dashed lines at the edges of the content column, which the header and footer
 * continue, and a dashed divider where each section starts.
 */
function SiteLayout() {
  const navigate = useNavigate();
  return (
    // The rails' corner marks hang a few pixels outside the column, which on a
    // phone is outside the window; clipping keeps the page from scrolling sideways.
    <div class="min-h-screen overflow-x-clip bg-background">
      <SiteHeader
        section="blocks"
        contained
        home={(link) => <Link to="/" {...link} />}
        // A search result on this site.
        navigate={(path) => void navigate({ to: path })}
        links={() => (
          <>
            <Link to="/pages" class={siteNavLinkClass}>
              Pages
            </Link>
            <Link to="/blocks" class={siteNavLinkClass}>
              Blocks
            </Link>
            <Link to="/effects" class={siteNavLinkClass}>
              Effects
            </Link>
          </>
        )}
      />
      <Outlet />
      <SiteFooter section="blocks" contained />
    </div>
  );
}
