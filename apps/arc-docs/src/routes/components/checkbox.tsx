import { createFileRoute } from "@tanstack/solid-router";

import {
  Checkbox,
  CheckboxLabel,
  CheckboxGroup,
  CheckboxContext,
} from "@/components/ui/checkbox";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/checkbox")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="checkbox">
      <Example class="flex flex-col gap-2" title="States">
        <Checkbox>
          <CheckboxLabel>Unchecked</CheckboxLabel>
        </Checkbox>
        <Checkbox defaultChecked>
          <CheckboxLabel>Checked</CheckboxLabel>
        </Checkbox>
        <Checkbox checked="indeterminate">
          <CheckboxLabel>Indeterminate</CheckboxLabel>
        </Checkbox>
        <Checkbox disabled>
          <CheckboxLabel>Disabled (unchecked)</CheckboxLabel>
        </Checkbox>
        <Checkbox defaultChecked disabled>
          <CheckboxLabel>Disabled (checked)</CheckboxLabel>
        </Checkbox>
      </Example>

      <Example class="flex flex-col gap-2" title="Brand variant">
        <Checkbox brand>
          <CheckboxLabel>Unchecked</CheckboxLabel>
        </Checkbox>
        <Checkbox brand defaultChecked>
          <CheckboxLabel>Checked</CheckboxLabel>
        </Checkbox>
        <Checkbox brand checked="indeterminate">
          <CheckboxLabel>Indeterminate</CheckboxLabel>
        </Checkbox>
        <Checkbox brand disabled>
          <CheckboxLabel>Disabled (unchecked)</CheckboxLabel>
        </Checkbox>
        <Checkbox brand defaultChecked disabled>
          <CheckboxLabel>Disabled (checked)</CheckboxLabel>
        </Checkbox>
      </Example>

      <Example class="flex flex-col gap-2" title="Group">
        <CheckboxGroup name="frameworks" maxSelectedValues={2}>
          <Checkbox value="solid">
            <CheckboxLabel>SolidJS</CheckboxLabel>
          </Checkbox>
          <Checkbox value="react">
            <CheckboxLabel>React</CheckboxLabel>
          </Checkbox>
          <Checkbox value="vue">
            <CheckboxLabel>Vue</CheckboxLabel>
          </Checkbox>
          <Checkbox value="angular">
            <CheckboxLabel>Angular</CheckboxLabel>
          </Checkbox>
        </CheckboxGroup>
      </Example>

      <Example class="flex flex-col gap-2" title="As part of form">
        <form
          class="flex flex-col items-start gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            console.log("terms:", formData.get("terms"));
          }}
        >
          <Checkbox name="terms">
            <CheckboxLabel>Accept Terms and conditions</CheckboxLabel>
            <CheckboxContext>
              {(checkbox) => <>Checked: {String(checkbox().checked)}</>}
            </CheckboxContext>
          </Checkbox>
          <button data-variant="solid" type="submit">
            Submit
          </button>
        </form>
      </Example>
    </PreviewPage>
  );
}
