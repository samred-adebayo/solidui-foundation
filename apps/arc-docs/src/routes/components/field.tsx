import { createFileRoute } from "@tanstack/solid-router";

import { Checkbox, CheckboxLabel } from "@/components/ui/checkbox";
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldRequiredIndicator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/field")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage
      name="field"
      intro={
        <>
          Form field wrapper. Propagates invalid/disabled/required to child controls via
          context.
        </>
      }
    >
      <Example class="flex w-full max-w-sm flex-col gap-4" title="Variants">
        <Field>
          <FieldLabel>Monitor name</FieldLabel>
          <Input placeholder="Checkout API" />
        </Field>

        <Field>
          <FieldLabel>Webhook URL</FieldLabel>
          <Input type="url" placeholder="https://…" />
          <FieldDescription>Called on every status change.</FieldDescription>
        </Field>

        <Field invalid>
          <FieldLabel>URL</FieldLabel>
          <Input placeholder="https://…" />
          <FieldError>Must be a valid URL.</FieldError>
        </Field>

        <Field required>
          <FieldLabel>
            Email
            <FieldRequiredIndicator />
          </FieldLabel>
          <Input type="email" placeholder="you@example.com" />
        </Field>

        <Field disabled>
          <FieldLabel>API key</FieldLabel>
          <Input value="sk-••••••••••••••••" />
        </Field>

        <Field>
          <Checkbox>
            <CheckboxLabel>check me</CheckboxLabel>
          </Checkbox>
        </Field>
      </Example>
    </PreviewPage>
  );
}
