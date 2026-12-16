import { createFileRoute } from "@tanstack/solid-router";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/tabs")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="tabs">
      <Example class="flex flex-wrap items-start gap-6" title="Default variant">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="monitors">Monitors</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" class="pt-2">
            <p class="text-sm text-muted-foreground">Overview content.</p>
          </TabsContent>
          <TabsContent value="monitors" class="pt-2">
            <p class="text-sm text-muted-foreground">Monitors content.</p>
          </TabsContent>
          <TabsContent value="settings" class="pt-2">
            <p class="text-sm text-muted-foreground">Settings content.</p>
          </TabsContent>
        </Tabs>
      </Example>

      <Example class="flex flex-wrap items-start gap-6" title="Line variant">
        <Tabs defaultValue="overview" class="w-full">
          <TabsList variant="line">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="monitors">Monitors</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" class="pt-3">
            <p class="text-sm text-muted-foreground">Overview content.</p>
          </TabsContent>
          <TabsContent value="monitors" class="pt-3">
            <p class="text-sm text-muted-foreground">Monitors content.</p>
          </TabsContent>
          <TabsContent value="settings" class="pt-3">
            <p class="text-sm text-muted-foreground">Settings content.</p>
          </TabsContent>
        </Tabs>
      </Example>

      <Example class="flex flex-wrap items-start gap-6" title="With disabled trigger">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="monitors">Monitors</TabsTrigger>
            <TabsTrigger value="billing" disabled>
              Billing
            </TabsTrigger>
          </TabsList>
          <TabsContent value="overview" class="pt-2">
            <p class="text-sm text-muted-foreground">Overview content.</p>
          </TabsContent>
          <TabsContent value="monitors" class="pt-2">
            <p class="text-sm text-muted-foreground">Monitors content.</p>
          </TabsContent>
        </Tabs>
      </Example>

      <Example class="flex flex-wrap items-start gap-6" title="Vertical orientation">
        <Tabs defaultValue="overview" orientation="vertical" class="flex-row gap-6">
          <TabsList class="h-auto flex-col items-stretch">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="monitors">Monitors</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <div class="flex-1">
            <TabsContent value="overview">
              <p class="text-sm text-muted-foreground">Overview content.</p>
            </TabsContent>
            <TabsContent value="monitors">
              <p class="text-sm text-muted-foreground">Monitors content.</p>
            </TabsContent>
            <TabsContent value="settings">
              <p class="text-sm text-muted-foreground">Settings content.</p>
            </TabsContent>
          </div>
        </Tabs>
      </Example>
    </PreviewPage>
  );
}
