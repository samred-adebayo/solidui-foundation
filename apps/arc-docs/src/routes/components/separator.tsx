import { createFileRoute } from "@tanstack/solid-router";

import { Separator } from "@/components/ui/separator";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/separator")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="separator">
      <Example fill title="Horizontal">
        <div>
          <div class="text-sm font-medium">Solid Foundation</div>
          <p class="text-sm text-muted-foreground">A component library for SolidJS.</p>
          <Separator class="my-3" />
          <div class="flex h-5 items-center gap-3 text-sm">
            <span>Docs</span>
            <Separator orientation="vertical" />
            <span>Components</span>
            <Separator orientation="vertical" />
            <span>GitHub</span>
          </div>
        </div>
      </Example>

      <Example fill title="Vertical">
        <div class="flex h-12 items-center gap-4 text-sm">
          <span>Profile</span>
          <Separator orientation="vertical" />
          <span>Settings</span>
          <Separator orientation="vertical" />
          <span>Logout</span>
        </div>
      </Example>

      <Example fill title="In a list">
        <div class="w-64 rounded-lg border border-border">
          <div class="px-4 py-2.5 text-sm">Account</div>
          <Separator decorative={false} />
          <div class="px-4 py-2.5 text-sm">Notifications</div>
          <Separator decorative={false} />
          <div class="px-4 py-2.5 text-sm">Billing</div>
        </div>
      </Example>
    </PreviewPage>
  );
}
