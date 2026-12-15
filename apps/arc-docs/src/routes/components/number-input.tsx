import { createFileRoute } from "@tanstack/solid-router";

import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrementTrigger,
  NumberInputIncrementTrigger,
  NumberInputInput,
  NumberInputLabel,
  NumberInputScrubber,
} from "@/components/ui/number-input";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/number-input")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="number-input">
      <Example title="Basic" class="w-full max-w-xs">
        <NumberInput defaultValue="5" min={0} max={10}>
          <NumberInputLabel>Quantity</NumberInputLabel>
          <NumberInputControl />
        </NumberInput>
      </Example>

      <Example
        title="Side steppers"
        description="Compose the control yourself."
        class="w-full max-w-xs"
      >
        <NumberInput defaultValue="2" min={1} max={8}>
          <NumberInputLabel>Guests</NumberInputLabel>
          <NumberInputControl>
            <NumberInputDecrementTrigger class="border-r border-border" />
            <NumberInputInput class="text-center" />
            <NumberInputIncrementTrigger class="border-l border-border" />
          </NumberInputControl>
        </NumberInput>
      </Example>

      <Example title="Currency formatting" class="w-full max-w-xs">
        <NumberInput
          defaultValue="1250"
          step={50}
          formatOptions={{ style: "currency", currency: "USD" }}
        >
          <NumberInputLabel>Budget</NumberInputLabel>
          <NumberInputControl />
        </NumberInput>
      </Example>

      <Example
        title="Scrubber"
        description="Drag the label left/right to change the value."
        class="w-full max-w-xs"
      >
        <NumberInput defaultValue="50" min={0} max={100}>
          <NumberInputScrubber>
            <NumberInputLabel class="cursor-ew-resize">Opacity %</NumberInputLabel>
          </NumberInputScrubber>
          <NumberInputControl />
        </NumberInput>
      </Example>

      <Example title="Invalid / disabled" class="w-full max-w-xs flex-col">
        <NumberInput defaultValue="12" max={10} invalid>
          <NumberInputLabel>Over the max</NumberInputLabel>
          <NumberInputControl />
        </NumberInput>
        <NumberInput defaultValue="3" disabled>
          <NumberInputLabel>Disabled</NumberInputLabel>
          <NumberInputControl />
        </NumberInput>
      </Example>
    </PreviewPage>
  );
}
