/**
 * An aside, drawn with the library's Alert. `variant="warn"` is for the things
 * that cost someone an afternoon.
 */
import { Alert, AlertDescription, AlertTitle } from "@solidui/ui/alert";
import InfoIcon from "lucide-solid/icons/info";
import TriangleAlertIcon from "lucide-solid/icons/triangle-alert";
import type { JSX } from "solid-js";
import { For, Show } from "solid-js";

export function Callout(props: {
  variant?: "note" | "warn";
  title?: string;
  children: JSX.Element;
}) {
  return (
    <Alert
      class={
        props.variant === "warn"
          ? "my-6 border-warning-border bg-warning-subtle [&>svg]:text-warning"
          : "my-6 bg-muted/50"
      }
    >
      <Show when={props.variant === "warn"} fallback={<InfoIcon />}>
        <TriangleAlertIcon />
      </Show>
      <Show when={props.title}>
        {(title) => (
          <AlertTitle>
            {/* A title is a plain string, so `backticks` in it are turned into
                code here; MDX only does that for a callout's body. */}
            <For each={title().split("`")}>
              {(part, index) => (
                <Show when={index() % 2 === 1} fallback={part}>
                  <code class="font-mono text-[0.9em]">{part}</code>
                </Show>
              )}
            </For>
          </AlertTitle>
        )}
      </Show>
      <AlertDescription class="leading-7 text-foreground/80 [&_p]:my-0">
        {props.children}
      </AlertDescription>
    </Alert>
  );
}
