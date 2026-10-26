import { createFileRoute } from "@tanstack/solid-router";
import CopyIcon from "lucide-solid/icons/copy";
import SearchIcon from "lucide-solid/icons/search";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/previews/input-group")({
  component: RouteComponent,
});

function Section(props: { title: string; children: any }) {
  return (
    <div class="flex flex-col gap-3">
      <p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {props.title}
      </p>
      <div class="flex max-w-sm flex-col gap-3">{props.children}</div>
    </div>
  );
}

function RouteComponent() {
  return (
    <PreviewPage name="input-group">
      <Section title="Addons">
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon class="size-4" />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search monitors…" />
        </InputGroup>

        <InputGroup>
          <InputGroupAddon>https://</InputGroupAddon>
          <InputGroupInput
            type="url"
            placeholder="example.com"
            class="font-mono text-xs"
          />
        </InputGroup>

        <InputGroup>
          <InputGroupAddon>$</InputGroupAddon>
          <InputGroupInput type="number" placeholder="0.00" />
          <InputGroupAddon>USD</InputGroupAddon>
        </InputGroup>

        <InputGroup>
          <InputGroupInput placeholder="sk-••••••••" />
          <Button variant="ghost" size="icon-sm" class="m-1 shrink-0">
            <CopyIcon class="size-3.5" />
          </Button>
        </InputGroup>
      </Section>

      <Section title="With Field (invalid state propagates)">
        <Field invalid>
          <FieldLabel>URL</FieldLabel>
          <InputGroup>
            <InputGroupAddon>https://</InputGroupAddon>
            <InputGroupInput placeholder="example.com" />
          </InputGroup>
          <FieldError>Must be a valid hostname.</FieldError>
        </Field>
      </Section>
    </PreviewPage>
  );
}
