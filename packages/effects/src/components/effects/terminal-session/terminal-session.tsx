/**
 * TerminalSession — a terminal transcript that plays itself: commands type
 * out character by character, output lines appear one after another, and
 * (with `loop`) the session starts over after a pause.
 *
 * Every line keeps its space from the start, so nothing below it jumps while
 * it plays. It fails safe: without JavaScript the whole transcript is plain
 * text, and with reduced motion it simply shows the finished session. Playback
 * starts when it scrolls into view. Styles in terminal-session.css.
 *
 *   <TerminalSession lines={[{ kind: "cmd", text: "npm test" }, { kind: "ok", text: "42 passed" }]} />
 */
import { For, type JSX, createSignal, onCleanup, onMount, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

import "./terminal-session.css";

export type TerminalLine = {
  /** cmd: typed after the prompt · out: plain output · ok / warn: status · dim: muted. */
  kind: "cmd" | "out" | "ok" | "warn" | "dim";
  text: string;
};

export type TerminalSessionProps = Omit<
  JSX.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  lines: TerminalLine[];
  /** Prompt shown before each command. */
  prompt?: string;
  /** Milliseconds per typed character. */
  typeSpeed?: number;
  /** Milliseconds between lines. */
  lineDelay?: number;
  /** Start over after a pause once the session finishes. */
  loop?: boolean;
};

const MARKS: Record<TerminalLine["kind"], string> = {
  cmd: "",
  out: "",
  ok: "✓ ",
  warn: "! ",
  dim: "",
};

export function TerminalSession(props: TerminalSessionProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "lines",
    "prompt",
    "typeSpeed",
    "lineDelay",
    "loop",
  ]);
  let el!: HTMLDivElement;

  // Until the script takes over, every line counts as shown (the no-JS view).
  const [shown, setShown] = createSignal(Number.POSITIVE_INFINITY);
  const [typed, setTyped] = createSignal<number | null>(null);

  onMount(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.ready = "";
      return;
    }
    let cancelled = false;
    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    const play = async () => {
      do {
        setShown(0);
        for (let i = 0; i < local.lines.length && !cancelled; i++) {
          const line = local.lines[i]!;
          if (line.kind === "cmd") {
            for (let c = 1; c <= line.text.length && !cancelled; c++) {
              setTyped(c);
              await sleep(local.typeSpeed ?? 32);
            }
            setTyped(null);
          }
          setShown(i + 1);
          await sleep(local.lineDelay ?? 380);
        }
        if (local.loop && !cancelled) await sleep(3200);
      } while (local.loop && !cancelled);
    };

    setShown(0);
    el.dataset.ready = "";
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        observer.disconnect();
        void play();
      }
    });
    observer.observe(el);
    onCleanup(() => {
      cancelled = true;
      observer.disconnect();
    });
  });

  return (
    <div
      ref={el}
      data-slot="terminal-session"
      class={cn("terminal-session font-mono text-xs leading-relaxed", local.class)}
      {...rest}
    >
      <For each={local.lines}>
        {(line, i) => {
          const visible = () => i() < shown();
          const typing = () => i() === shown() && typed() !== null;
          return (
            <div
              class="terminal-line whitespace-pre-wrap"
              data-kind={line.kind}
              classList={{ "terminal-line-hidden": !visible() && !typing() }}
            >
              {line.kind === "cmd" && (
                <span class="text-brand">{local.prompt ?? "$"} </span>
              )}
              <span>
                {MARKS[line.kind]}
                {typing() ? line.text.slice(0, typed() ?? 0) : line.text}
              </span>
              {typing() && <span class="terminal-caret" aria-hidden="true" />}
            </div>
          );
        }}
      </For>
    </div>
  );
}
