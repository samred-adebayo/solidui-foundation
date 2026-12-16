/**
 * Props reference tables.
 *
 * A real <table> rather than a grid of divs: it is tabular data, it should be
 * announced as such, and it should still be readable when the CSS fails.
 *
 * Four columns do not fit a phone: the description was pushed off screen and
 * rows grew a screen tall. Under 640px each row is laid out as a block instead
 * (name, then type, then default, then description), with the two short
 * columns labelled inline since the header row is hidden there.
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

const th = "border-b border-border px-4 py-2 text-left font-medium";

export function ApiTable(props: { children: JSX.Element }) {
  return (
    <div class="my-4 w-full overflow-x-auto rounded-lg border border-border">
      <table class="block w-full border-collapse text-sm sm:table">
        <thead class="hidden sm:table-header-group">
          <tr class="bg-muted/50">
            <th class={th}>Prop</th>
            <th class={th}>Type</th>
            <th class={th}>Default</th>
            <th class={th}>Description</th>
          </tr>
        </thead>
        <tbody class="block sm:table-row-group">{props.children}</tbody>
      </table>
    </div>
  );
}

/** A cell: a block on a phone, a table cell from 640px. */
const td = "block px-4 sm:table-cell sm:border-b sm:border-border sm:py-2 sm:align-top";

/** The column name, shown in front of a value where there is no header row. */
const label =
  "before:mr-2 before:font-sans before:text-xs before:text-muted-foreground before:content-[attr(data-label)] sm:before:content-none";

export function ApiRow(props: {
  name: string;
  type: string;
  default?: string;
  required?: boolean;
  children?: JSX.Element;
}) {
  return (
    <tr class="block border-b border-border py-3 last:border-b-0 sm:table-row sm:py-0 sm:last:[&>td]:border-b-0">
      <td class={td}>
        <code class="font-mono text-[0.85em] font-medium sm:font-normal sm:whitespace-nowrap">
          {props.name}
        </code>
        <Show when={props.required}>
          <span class="ml-1 text-destructive" title="required">
            *
          </span>
        </Show>
      </td>
      <td class={`${td} ${label} mt-1 text-muted-foreground sm:mt-0`} data-label="Type">
        <code class="font-mono text-[0.85em] break-words">{props.type}</code>
      </td>
      <td
        class={`${td} ${label} text-muted-foreground`}
        classList={{ "hidden sm:table-cell": !props.default }}
        data-label="Default"
      >
        <Show when={props.default} fallback={<span aria-hidden="true">—</span>}>
          {(d) => <code class="font-mono text-[0.85em]">{d()}</code>}
        </Show>
      </td>
      <td class={`${td} mt-1.5 empty:hidden sm:mt-0 sm:empty:table-cell [&_p]:my-1`}>
        {props.children}
      </td>
    </tr>
  );
}
