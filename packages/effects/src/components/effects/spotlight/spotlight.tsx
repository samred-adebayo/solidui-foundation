/**
 * Spotlight — a soft glow in the brand colour that follows the pointer.
 *
 * Fills its `relative` parent and listens for pointer movement on that parent,
 * so the glow tracks the cursor anywhere over the section, including over the
 * content above it. Until the pointer arrives (and always, for touch or reduced
 * motion) it rests at `rest`, so the section never looks unlit.
 */
import { type JSX, onCleanup, onMount, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

export type SpotlightProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Radius of the glow, in px. */
  size?: number;
  /** Resting position as CSS `x y`, used before the pointer moves and for touch. */
  rest?: string;
  /** How much brand colour the glow carries, 0–100. */
  strength?: number;
};

export function Spotlight(props: SpotlightProps) {
  const [local, rest] = splitProps(props, ["class", "size", "rest", "strength", "style"]);
  let el!: HTMLDivElement;

  onMount(() => {
    const host = el.parentElement;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!host || still) return;

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = host.getBoundingClientRect();
      el.style.setProperty("--spotlight-x", `${event.clientX - box.left}px`);
      el.style.setProperty("--spotlight-y", `${event.clientY - box.top}px`);
    };
    const reset = () => {
      el.style.removeProperty("--spotlight-x");
      el.style.removeProperty("--spotlight-y");
    };

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", reset);
    onCleanup(() => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", reset);
    });
  });

  const restAt = () => (local.rest ?? "50% 0px").split(" ");

  return (
    <div
      ref={el}
      aria-hidden="true"
      data-slot="spotlight"
      class={cn("pointer-events-none absolute inset-0", local.class)}
      style={{
        background: `radial-gradient(${local.size ?? 520}px circle at var(--spotlight-x, ${restAt()[0]}) var(--spotlight-y, ${restAt()[1]}), color-mix(in oklch, var(--brand) ${local.strength ?? 16}%, transparent), transparent 70%)`,
        ...(typeof local.style === "object" ? local.style : {}),
      }}
      {...rest}
    />
  );
}
