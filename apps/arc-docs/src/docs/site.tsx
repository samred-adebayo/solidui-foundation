/**
 * Site chrome for the landing page, docs and component previews: the header
 * and footer every SolidUI site shares, with this site's own links.
 */
import { SiteFooter as FamilyFooter } from "@solidui/site/footer";
import { SiteHeader as FamilyHeader, siteNavLinkClass } from "@solidui/site/header";
import { Link, useNavigate } from "@tanstack/solid-router";

export { GITHUB_URL } from "@solidui/site/config";

/** The component set's own name, used in the docs prose. */
export const SITE_NAME = "Solid Arc";

/** `contained` holds the bar to the page container, for pages laid out on rails. */
export function SiteHeader(props: { contained?: boolean }) {
  const navigate = useNavigate();
  return (
    <FamilyHeader
      section="components"
      contained={props.contained}
      home={(link) => <Link to="/" {...link} />}
      // A search result on this site: its address, and the part of the page
      // after a `#`.
      navigate={(path) => {
        const [to, hash] = path.split("#");
        void navigate({ to, hash });
      }}
      links={() => (
        <>
          <Link to="/docs" class={siteNavLinkClass}>
            Docs
          </Link>
          <Link to="/components" class={siteNavLinkClass}>
            All components
          </Link>
        </>
      )}
    />
  );
}

export function SiteFooter(props: { contained?: boolean }) {
  return <FamilyFooter section="components" contained={props.contained} />;
}
