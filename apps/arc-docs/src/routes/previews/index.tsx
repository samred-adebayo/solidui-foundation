import { createFileRoute } from "@tanstack/solid-router";

export const Route = createFileRoute("/previews/")({
  component: PreviewsIndex,
});

function PreviewsIndex() {
  return (
    <div class="max-w-2xl p-8">
      <h1 class="text-lg font-semibold">Components</h1>
      <p class="mt-1 text-sm text-muted-foreground">
        Pick one from the sidebar to see it live, with its install command and source.
      </p>
    </div>
  );
}
