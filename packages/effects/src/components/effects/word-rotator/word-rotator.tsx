/**
 * WordRotator — a word or phrase that swaps for the next one in its list
 * every few seconds, rolling up into place. Drop it inside a heading:
 *   <h2>Say goodbye to <WordRotator words={["missed deadlines", "status meetings"]} /></h2>
 *
 * Every phrase sits in the same grid cell, so the slot is as wide as the
 * longest one and the line never jumps. Screen readers get the whole list
 * once, as plain text, instead of a stream of changes. The first phrase is
 * what the server renders; with reduced motion it simply stays. Styles in
 * word-rotator.css.
 */
import { For, type JSX, createSignal, onCleanup, onMount, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

import "./word-rotator.css";

export type WordRotatorProps = Omit<JSX.HTMLAttributes<HTMLSpanElement>, "children"> & {
  words: string[];
  /** Milliseconds each phrase stays. */
  interval?: number;
  /** Align the phrases inside the slot. */
  align?: "start" | "center";
};

export function WordRotator(props: WordRotatorProps) {
  const [local, rest] = splitProps(props, ["class", "words", "interval", "align"]);
  const [active, setActive] = createSignal(0);

  onMount(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setActive((i) => (i + 1) % local.words.length),
      local.interval ?? 2400,
    );
    onCleanup(() => clearInterval(timer));
  });

  return (
    <span
      data-slot="word-rotator"
      class={cn(
        "word-rotator",
        local.align === "center" ? "justify-items-center" : "justify-items-start",
        local.class,
      )}
      {...rest}
    >
      <span class="sr-only">{local.words.join(", ")}</span>
      <For each={local.words}>
        {(word, i) => (
          <span
            aria-hidden="true"
            class="word-rotator-word"
            data-state={
              i() === active()
                ? "active"
                : i() === (active() - 1 + local.words.length) % local.words.length
                  ? "leaving"
                  : undefined
            }
          >
            {word}
          </span>
        )}
      </For>
    </span>
  );
}
