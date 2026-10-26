/**
 * Steps — a multi-step flow indicator with per-step content
 * (Ark UI steps). Indicators show the step number, or a check when complete.
 *
 * Usage:
 *   <Steps count={3}>
 *     <StepsList>
 *       <For each={items}>
 *         {(item, i) => (
 *           <StepsItem index={i()}>
 *             <StepsTrigger>
 *               <StepsIndicator index={i()} />
 *               {item.title}
 *             </StepsTrigger>
 *             <StepsSeparator />
 *           </StepsItem>
 *         )}
 *       </For>
 *     </StepsList>
 *     <For each={items}>{(item, i) => <StepsContent index={i()}>…</StepsContent>}</For>
 *     <StepsCompletedContent>All done.</StepsCompletedContent>
 *     <div class="flex gap-2">
 *       <StepsPrevTrigger /> <StepsNextTrigger />
 *     </div>
 *   </Steps>
 */
import { Steps as StepsPrimitive } from "@ark-ui/solid/steps";
import CheckIcon from "lucide-solid/icons/check";
import { type ComponentProps, Show, splitProps } from "solid-js";

import { buttonVariants } from "@/components/ui/button/button";
import { cn } from "@/lib/utils";

const rootClass = [
  "flex w-full gap-4",
  "data-[orientation=horizontal]:flex-col",
  "data-[orientation=vertical]:flex-row",
];

function Steps(props: ComponentProps<typeof StepsPrimitive.Root>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <StepsPrimitive.Root data-slot="steps" class={cn(rootClass, local.class)} {...rest} />
  );
}

/** Pair with `useSteps()` to drive it from outside. */
function StepsRootProvider(props: ComponentProps<typeof StepsPrimitive.RootProvider>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <StepsPrimitive.RootProvider
      data-slot="steps"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

function StepsList(props: ComponentProps<typeof StepsPrimitive.List>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <StepsPrimitive.List
      data-slot="steps-list"
      class={cn(
        "flex",
        "data-[orientation=horizontal]:items-center",
        "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start data-[orientation=vertical]:gap-8",
        local.class,
      )}
      {...rest}
    />
  );
}

function StepsItem(props: ComponentProps<typeof StepsPrimitive.Item>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <StepsPrimitive.Item
      data-slot="steps-item"
      class={cn(
        "group/step relative flex items-center gap-3",
        // The last step doesn't stretch and has no trailing separator.
        "data-[orientation=horizontal]:flex-1 data-[orientation=horizontal]:last:flex-none",
        "[&:last-child_[data-slot=steps-separator]]:hidden",
        local.class,
      )}
      {...rest}
    />
  );
}

function StepsTrigger(props: ComponentProps<typeof StepsPrimitive.Trigger>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <StepsPrimitive.Trigger
      data-slot="steps-trigger"
      class={cn(
        "flex cursor-pointer items-center gap-2.5 rounded-md text-left text-sm font-medium outline-none",
        "text-muted-foreground data-complete:text-foreground data-current:text-foreground",
        "focus-visible:ring-3 focus-visible:ring-ring/30",
        "disabled:cursor-not-allowed disabled:opacity-50",
        local.class,
      )}
      {...rest}
    />
  );
}

interface StepsIndicatorProps extends ComponentProps<typeof StepsPrimitive.Indicator> {
  /** Step index — rendered as `index + 1` when no children are given. */
  index?: number;
}

function StepsIndicator(props: StepsIndicatorProps) {
  const [local, rest] = splitProps(props, ["class", "children", "index"]);
  return (
    <StepsPrimitive.Indicator
      data-slot="steps-indicator"
      class={cn(
        "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums transition-colors",
        "border-border bg-background text-muted-foreground",
        "data-current:border-foreground data-current:text-foreground",
        "data-complete:border-foreground data-complete:bg-foreground data-complete:text-background",
        "[&_svg]:size-3.5 [&_svg]:stroke-3",
        local.class,
      )}
      {...rest}
    >
      {local.children ?? (
        <>
          <CheckIcon class="hidden in-data-complete:block" />
          <Show when={local.index !== undefined}>
            <span class="in-data-complete:hidden">{(local.index ?? 0) + 1}</span>
          </Show>
        </>
      )}
    </StepsPrimitive.Indicator>
  );
}

function StepsSeparator(props: ComponentProps<typeof StepsPrimitive.Separator>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <StepsPrimitive.Separator
      data-slot="steps-separator"
      class={cn(
        "bg-border transition-colors data-complete:bg-foreground",
        "data-[orientation=horizontal]:mx-3 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:flex-1",
        // Vertical: a rail under the indicator, spanning the gap to the next step.
        "data-[orientation=vertical]:absolute data-[orientation=vertical]:top-9 data-[orientation=vertical]:left-3.5 data-[orientation=vertical]:h-[calc(100%-0.5rem)] data-[orientation=vertical]:w-px",
        local.class,
      )}
      {...rest}
    />
  );
}

function StepsContent(props: ComponentProps<typeof StepsPrimitive.Content>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <StepsPrimitive.Content
      data-slot="steps-content"
      class={cn("text-sm outline-none data-[orientation=vertical]:flex-1", local.class)}
      {...rest}
    />
  );
}

function StepsCompletedContent(
  props: ComponentProps<typeof StepsPrimitive.CompletedContent>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <StepsPrimitive.CompletedContent
      data-slot="steps-completed-content"
      class={cn("text-sm", local.class)}
      {...rest}
    />
  );
}

function StepsPrevTrigger(props: ComponentProps<typeof StepsPrimitive.PrevTrigger>) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <StepsPrimitive.PrevTrigger
      data-slot="steps-prev-trigger"
      class={cn(buttonVariants({ variant: "outline" }), local.class)}
      {...rest}
    >
      {local.children ?? "Back"}
    </StepsPrimitive.PrevTrigger>
  );
}

function StepsNextTrigger(props: ComponentProps<typeof StepsPrimitive.NextTrigger>) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <StepsPrimitive.NextTrigger
      data-slot="steps-next-trigger"
      class={cn(buttonVariants(), local.class)}
      {...rest}
    >
      {local.children ?? "Next"}
    </StepsPrimitive.NextTrigger>
  );
}

const StepsProgress = StepsPrimitive.Progress;
const StepsContext = StepsPrimitive.Context;

export {
  Steps,
  StepsRootProvider,
  StepsList,
  StepsItem,
  StepsTrigger,
  StepsIndicator,
  StepsSeparator,
  StepsContent,
  StepsCompletedContent,
  StepsPrevTrigger,
  StepsNextTrigger,
  StepsProgress,
  StepsContext,
};
export type { StepsIndicatorProps };
export { useSteps, useStepsContext } from "@ark-ui/solid/steps";
