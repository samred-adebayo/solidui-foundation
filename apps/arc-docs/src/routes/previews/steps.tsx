import { createFileRoute } from "@tanstack/solid-router";
import { For } from "solid-js";

import {
  Steps,
  StepsCompletedContent,
  StepsContent,
  StepsIndicator,
  StepsItem,
  StepsList,
  StepsNextTrigger,
  StepsPrevTrigger,
  StepsSeparator,
  StepsTrigger,
} from "@/components/ui/steps";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/previews/steps")({
  component: RouteComponent,
});

const items = [
  { title: "Account", description: "Email and password" },
  { title: "Profile", description: "Name and avatar" },
  { title: "Review", description: "Confirm details" },
];

function StepsDemo(props: { orientation?: "horizontal" | "vertical" }) {
  return (
    <Steps count={items.length} orientation={props.orientation} class="max-w-lg">
      <StepsList>
        <For each={items}>
          {(item, i) => (
            <StepsItem index={i()}>
              <StepsTrigger>
                <StepsIndicator index={i()} />
                <span class="flex flex-col">
                  {item.title}
                  <span class="text-xs font-normal text-muted-foreground">
                    {item.description}
                  </span>
                </span>
              </StepsTrigger>
              <StepsSeparator />
            </StepsItem>
          )}
        </For>
      </StepsList>
      <div class="flex flex-1 flex-col gap-4">
        <For each={items}>
          {(item, i) => (
            <StepsContent
              index={i()}
              class="rounded-md border border-dashed border-border p-6 text-muted-foreground"
            >
              Step {i() + 1}: {item.description}
            </StepsContent>
          )}
        </For>
        <StepsCompletedContent class="rounded-md border border-dashed border-border p-6">
          All set — your account is ready.
        </StepsCompletedContent>
        <div class="flex justify-end gap-2">
          <StepsPrevTrigger />
          <StepsNextTrigger />
        </div>
      </div>
    </Steps>
  );
}

function RouteComponent() {
  return (
    <PreviewPage name="steps">
      <Example title="Horizontal" class="block">
        <StepsDemo />
      </Example>
      <Example title="Vertical" class="block">
        <StepsDemo orientation="vertical" />
      </Example>
    </PreviewPage>
  );
}
