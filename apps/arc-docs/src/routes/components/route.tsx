import { createFileRoute, Outlet } from "@tanstack/solid-router";

import { DocsShell } from "@/docs/side-nav";

export const Route = createFileRoute("/components")({
  component: ComponentsLayout,
});

function ComponentsLayout() {
  return (
    <DocsShell>
      <Outlet />
    </DocsShell>
  );
}
