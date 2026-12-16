/** Code as the three sites show it: a highlighted block with a copy button. */
import CheckIcon from "lucide-solid/icons/check";
import CopyIcon from "lucide-solid/icons/copy";
import { createMemo, createSignal, onCleanup, onMount, Show } from "solid-js";

import { Button } from "@/components/ui/button/button";
import { cn } from "@/lib/utils";

import type { CodeLang } from "./code-langs";
import { useHighlighter } from "./highlight-client";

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
 * A block of code with a copy button.
 *
 * `html` is the code already highlighted. A page does not write it: the build
 * fills it in when `code` is a string it can read (see `vite/highlight.ts`),
 * and a `?shiki` import carries it for a whole file. Without it the code is
 * shown plain.
 *
 * `live` is for code that changes while the page is used, which the build
 * cannot colour: the browser does, a moment after the page loads. It is read
 * once. `lang` says what the code is, `tsx` when left out.
 *
 * `flush` drops the border and corners, for a block that fills a cell which
 * already has edges.
 */
export function CodeBlock(props: {
  code: string;
  html?: string;
  lang?: CodeLang;
  live?: boolean;
  class?: string;
  flush?: boolean;
}) {
  // A live block fetches the highlighter, so it waits until it is near the
  // window: a page with one far down does not pay for it on load. Never on the
  // server, whose render the first client render must match.
  const [near, setNear] = createSignal(false);
  let frame: HTMLDivElement | undefined;
  onMount(() => {
    if (!props.live || !frame) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(frame);
    onCleanup(() => observer.disconnect());
  });
  const html = createMemo(() => {
    if (props.html !== undefined) return props.html;
    if (!props.live || !near()) return undefined;
    const highlight = useHighlighter()();
    const lang = props.lang ?? "tsx";
    return highlight && (lang === "tsx" || lang === "css")
      ? highlight(props.code, lang)
      : undefined;
  });

  return (
    <div
      ref={frame}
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
      <Show
        when={html()}
        fallback={
          <pre class="max-h-[inherit] overflow-auto p-4 pr-12 font-mono text-[13px] leading-[1.6]">
            <code>{props.code}</code>
          </pre>
        }
      >
        {(markup) => (
          <div
            class="code-html max-h-[inherit] overflow-auto"
            // oxlint-disable-next-line solid/no-innerhtml -- Shiki's output for code from this repository, which escapes the code itself.
            innerHTML={markup()}
          />
        )}
      </Show>
    </div>
  );
}
