/**
 * TextReveal — a line of text whose words fade and sharpen into place, one
 * after another, the first time it scrolls into view.
 *
 * Built to fail safe: the words are plain visible text in the HTML, and only
 * get hidden once the script has run and found the text below the fold. Text
 * already on screen at load shows immediately (no flicker on a hero), and with
 * reduced motion everything is simply visible. Styles in text-reveal.css.
 *
 * `text` is a string, or segments when part of it needs its own style:
 *   <TextReveal text={[{ text: "Design the API." }, { text: "Ship the contract.", class: "font-serif italic" }]} />
 */
import { For, type JSX, onCleanup, onMount, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

import "./text-reveal.css";

export type TextSegment = { text: string; class?: string };

export type TextRevealProps = Omit<JSX.HTMLAttributes<HTMLSpanElement>, "children"> & {
  text: string | TextSegment[];
  /** Milliseconds between one word and the next. */
  stagger?: number;
};

export function TextReveal(props: TextRevealProps) {
  const [local, rest] = splitProps(props, ["class", "text", "stagger"]);
  let el!: HTMLSpanElement;

  const words = () => {
    const segments = typeof local.text === "string" ? [{ text: local.text }] : local.text;
    return segments.flatMap((segment) =>
      segment.text
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ word, class: segment.class })),
    );
  };

  onMount(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (first) {
          first = false;
          if (entry.isIntersecting) {
            observer.disconnect();
            return;
          }
          el.dataset.armed = "";
          return;
        }
        if (entry.isIntersecting) {
          el.dataset.revealed = "";
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    onCleanup(() => observer.disconnect());
  });

  return (
    <span
      ref={el}
      data-slot="text-reveal"
      class={cn("text-reveal", local.class)}
      {...rest}
    >
      <For each={words()}>
        {(item, i) => (
          <>
            <span
              class={cn("text-reveal-word", item.class)}
              style={{ "transition-delay": `${i() * (local.stagger ?? 45)}ms` }}
            >
              {item.word}
            </span>{" "}
          </>
        )}
      </For>
    </span>
  );
}
