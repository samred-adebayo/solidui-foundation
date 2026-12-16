import { createFileRoute } from "@tanstack/solid-router";

import { Badge, BadgeDot, BadgeSpinner } from "@/components/ui/badge";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/badge")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="badge">
      <Example class="flex flex-wrap items-center gap-2" title="All variants">
        <Badge variant="default">
          <BadgeDot />
          Default
        </Badge>
        <Badge variant="brand">
          <BadgeDot />
          Brand
        </Badge>
        <Badge variant="outline">
          <BadgeDot />
          Outline
        </Badge>
        <Badge variant="secondary">
          <BadgeDot />
          Secondary
        </Badge>
        <Badge variant="success">
          <BadgeDot />
          Good
        </Badge>
        <Badge variant="warning">
          <BadgeDot />
          Warn
        </Badge>
        <Badge variant="destructive">
          <BadgeDot />
          Down
        </Badge>
      </Example>

      <Example class="flex flex-wrap items-center gap-2" title="Generic variants">
        <Badge variant="default">Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
      </Example>
      <Example class="flex flex-wrap items-center gap-2" title="Status variants">
        <Badge variant="brand">
          <BadgeDot />
          Brand
        </Badge>
        <Badge variant="destructive">Default</Badge>
        <Badge variant="success">Secondary</Badge>
        <Badge variant="warning">Outline</Badge>
      </Example>

      <Example class="flex flex-wrap items-center gap-2" title="Loading state">
        <Badge variant="success">
          <BadgeSpinner />
          Checking…
        </Badge>
        <Badge variant="destructive">
          <BadgeSpinner />
          Checking…
        </Badge>
      </Example>

      <Example class="flex flex-wrap items-center gap-2" title="Method badge">
        <Badge variant="outline">GET</Badge>
        <Badge variant="outline">POST</Badge>
        <Badge variant="outline">DELETE</Badge>
      </Example>

      <Example class="flex flex-wrap items-center gap-2" title="Dot on the right">
        <Badge variant="warning">
          <span>Degraded</span>
          <BadgeDot />
        </Badge>
      </Example>
    </PreviewPage>
  );
}
