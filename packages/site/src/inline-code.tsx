import { Index, Show } from "solid-js";

/**
 * A sentence with its code marked up: text between backticks is shown as
 * code, the way a doc comment or a note in a data file writes it.
 *
 *   <InlineCode text="Fills its `relative` parent." />
 */
export function InlineCode(props: { text: string }) {
  return (
    <Index each={props.text.split("`")}>
      {(piece, index) => (
        <Show when={index % 2 === 1} fallback={<>{piece()}</>}>
          <code class="font-mono text-[0.9em]">{piece()}</code>
        </Show>
      )}
    </Index>
  );
}
