import { createFileRoute } from "@tanstack/solid-router";

import { Skeleton } from "@/components/ui/skeleton";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/skeleton")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="skeleton">
      <Example title="Profile row">
        <div class="flex items-center gap-3">
          <Skeleton class="size-10 rounded-full" />
          <div class="flex flex-col gap-2">
            <Skeleton class="h-4 w-40" />
            <Skeleton class="h-3 w-24" />
          </div>
        </div>
      </Example>

      <Example title="Card">
        <div class="flex w-72 flex-col gap-3 rounded-xl border border-border p-4">
          <Skeleton class="h-32 w-full rounded-lg" />
          <Skeleton class="h-4 w-3/4" />
          <Skeleton class="h-4 w-1/2" />
        </div>
      </Example>

      <Example title="List" class="w-full max-w-sm flex-col items-stretch">
        <Skeleton class="h-8 w-full" />
        <Skeleton class="h-8 w-full" />
        <Skeleton class="h-8 w-5/6" />
      </Example>
    </PreviewPage>
  );
}
