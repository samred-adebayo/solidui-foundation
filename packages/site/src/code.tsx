/** Code as the three sites show it: a block with a copy button. */
import CheckIcon from "lucide-solid/icons/check";
import CopyIcon from "lucide-solid/icons/copy";
import { createSignal, Show } from "solid-js";

import { Button } from "@/components/ui/button/button";
import { cn } from "@/lib/utils";

/**
 * Copies `text()` and confirms for a moment. `navigator.clipboard` only exists
 * on secure origins (https, localhost), so the click handler checks for it.
 */
export function CopyButton(props: { text: () => string; class?: string }) {
  const [copied, setCopied] = createSignal(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const copy = async () => {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(props.text());
    setCopied(true);
    clearTimeout(timer);
    timer = setTimeout(() => setCopied(false), 1500);
  };
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      class={props.class}
      onClick={copy}
      aria-label={copied() ? "Copied" : "Copy"}
    >
      <Show when={copied()} fallback={<CopyIcon />}>
        <CheckIcon />
      </Show>
    </Button>
  );
}

/**
 * `flush` drops the border and corners, for a block that fills a cell which
 * already has edges.
 */
export function CodeBlock(props: { code: string; class?: string; flush?: boolean }) {
  return (
    <div
      class={cn(
        "relative bg-muted/50",
        !props.flush && "rounded-lg border border-border",
        props.class,
      )}
    >
      <CopyButton
        text={() => props.code}
        class="absolute top-1.5 right-1.5 z-10 bg-muted hover:bg-border"
      />
      <pre class="max-h-[inherit] overflow-auto p-4 pr-12 font-mono text-[13px] leading-relaxed">
        <code>{props.code}</code>
      </pre>
    </div>
  );
}
