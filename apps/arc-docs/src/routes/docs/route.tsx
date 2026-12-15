import { createFileRoute, Outlet } from "@tanstack/solid-router";

import { DocsShell } from "@/docs/side-nav";

export const Route = createFileRoute("/docs")({
  component: DocsLayout,
});

function DocsLayout() {
  return (
    <DocsShell>
      <main>
        <Outlet />
      </main>
    </DocsShell>
  );
}
