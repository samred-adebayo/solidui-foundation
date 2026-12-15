import { createFileRoute } from "@tanstack/solid-router";

import { Input, Textarea } from "@/components/ui/input";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/input")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="input">
      <Example class="flex w-full max-w-sm flex-col gap-2" title="Input">
        <Input placeholder="example.com" />
        <Input placeholder="Disabled" disabled />
        <Input placeholder="With value" value="https://api.example.com/health" />
        <Input type="url" placeholder="https://…" />
      </Example>

      <Example class="flex w-full max-w-sm flex-col gap-2" title="Textarea">
        <Textarea placeholder="Notes…" />
        <Textarea placeholder="Disabled" disabled />
      </Example>
    </PreviewPage>
  );
}
