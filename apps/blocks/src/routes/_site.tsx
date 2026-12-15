import { SiteFooter } from "@solidui/site/footer";
import { SiteHeader } from "@solidui/site/header";
import { Link, Outlet, createFileRoute } from "@tanstack/solid-router";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  return (
    <div class="min-h-screen bg-background">
      <SiteHeader section="blocks" home={(link) => <Link to="/" {...link} />} />
      <Outlet />
      <SiteFooter section="blocks" />
    </div>
  );
}
