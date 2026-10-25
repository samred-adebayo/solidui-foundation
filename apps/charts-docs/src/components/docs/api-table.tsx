/**
 * Props reference tables.
 *
 * A real <table> rather than a grid of divs: it is tabular data, it should be
 * announced as such, and it should still be readable when the CSS fails.
 */
import type { JSX } from "solid-js";
import { Show } from "solid-js";

export function ApiHeading(props: { children: JSX.Element }) {
  return (
    <h3 class="mt-8 mb-3 scroll-m-20 font-mono text-base font-semibold tracking-tight">
      {props.children}
    </h3>
  );
}

export function ApiTable(props: { children: JSX.Element }) {
  return (
    <div class="my-4 w-full overflow-x-auto rounded-lg border border-border">
      <table class="w-full border-collapse text-sm">
        <thead>
          <tr class="bg-muted/40">
            <th class="border-b border-border px-4 py-2 text-left font-semibold">Prop</th>
            <th class="border-b border-border px-4 py-2 text-left font-semibold">Type</th>
            <th class="border-b border-border px-4 py-2 text-left font-semibold">
              Default
            </th>
            <th class="border-b border-border px-4 py-2 text-left font-semibold">
              Description
            </th>
          </tr>
        </thead>
        <tbody>{props.children}</tbody>
      </table>
    </div>
  );
}

export function ApiRow(props: {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  children?: JSX.Element;
}) {
  return (
    <tr>
      <td class="border-b border-border px-4 py-2 align-top">
        <code class="font-mono text-[0.85em] whitespace-nowrap">{props.name}</code>
        <Show when={props.required}>
          <span class="ml-1 text-destructive" title="required">
            *
          </span>
        </Show>
      </td>
      <td class="border-b border-border px-4 py-2 align-top text-muted-foreground">
        <code class="font-mono text-[0.85em]">{props.type}</code>
      </td>
      <td class="border-b border-border px-4 py-2 align-top text-muted-foreground">
        <Show when={props.default} fallback={<span aria-hidden="true">—</span>}>
          {(d) => <code class="font-mono text-[0.85em]">{d()}</code>}
        </Show>
      </td>
      <td class="border-b border-border px-4 py-2 align-top">{props.children}</td>
    </tr>
  );
}
