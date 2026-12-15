import { createFileRoute } from "@tanstack/solid-router";
import { createSignal } from "solid-js";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Fieldset,
  FieldsetErrorText,
  FieldsetHelperText,
  FieldsetLegend,
} from "@/components/ui/fieldset";
import { Input } from "@/components/ui/input";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/fieldset")({
  component: RouteComponent,
});

function RouteComponent() {
  const [invalid, setInvalid] = createSignal(false);
  const [disabled, setDisabled] = createSignal(false);
  return (
    <PreviewPage name="fieldset">
      <Example
        title="Basic"
        description="invalid and disabled flow from the fieldset to every field inside."
        class="w-full max-w-sm flex-col items-stretch"
      >
        <div class="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setInvalid((v) => !v)}>
            Toggle invalid
          </Button>
          <Button size="sm" variant="outline" onClick={() => setDisabled((v) => !v)}>
            Toggle disabled
          </Button>
        </div>
        <Fieldset invalid={invalid()} disabled={disabled()}>
          <FieldsetLegend>Shipping address</FieldsetLegend>
          <FieldsetHelperText>Where should we send your order?</FieldsetHelperText>
          <Field>
            <FieldLabel>Street</FieldLabel>
            <Input placeholder="221B Baker Street" />
          </Field>
          <div class="grid grid-cols-2 gap-3">
            <Field>
              <FieldLabel>City</FieldLabel>
              <Input placeholder="London" />
            </Field>
            <Field>
              <FieldLabel>Postcode</FieldLabel>
              <Input placeholder="NW1 6XE" />
            </Field>
          </div>
          <FieldsetErrorText>Please fix the address above.</FieldsetErrorText>
        </Fieldset>
      </Example>
    </PreviewPage>
  );
}
