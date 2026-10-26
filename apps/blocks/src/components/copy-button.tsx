import { Button } from "@solidui/ui/button";
import Check from "lucide-solid/icons/check";
import Copy from "lucide-solid/icons/copy";
import { Show, createSignal } from "solid-js";

/**
 * Copies `value` and confirms for a moment. `navigator.clipboard` only exists
 * on secure origins (https, localhost), so the click handler checks for it.
 */
export function CopyButton(props: { value: string; label?: string }) {
  const [copied, setCopied] = createSignal(false);

  const copy = async () => {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(props.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={props.label ?? "Copy"}
      onClick={() => void copy()}
    >
      <Show when={copied()} fallback={<Copy />}>
        <Check />
      </Show>
    </Button>
  );
}
