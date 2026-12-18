/**
 * The "Parts and props" section of a component page: every part the component
 * file exports, what each is built on, and the props it adds of its own.
 *
 * Nothing here is written by hand. The build reads it from the component's
 * source (`plugins/parts.ts`), so it cannot drift from the code: a new prop or
 * a doc comment on one shows up on the next build.
 */
import { InlineCode } from "@solidui/site/inline-code";
import { Link } from "@tanstack/solid-router";
import { For, type JSX, Show } from "solid-js";

import type { ComponentDoc, PartBase, PartDoc, PartProp } from "../../plugins/parts";
import { componentPath } from "./registry";

export type { ComponentDoc, PartDoc };

const codeClass = "font-mono text-[0.9em]";
const linkClass =
  "font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground";

/** "A", "A and B", "A, B and C", with something between the items. */
function Listed<T>(props: { each: T[]; children: (item: T) => JSX.Element }) {
  return (
    <For each={props.each}>
      {(item, index) => (
        <>
          {index() === 0 ? "" : index() === props.each.length - 1 ? " and " : ", "}
          {props.children(item)}
        </>
      )}
    </For>
  );
}

function Base(props: { base: PartBase | undefined }) {
  return (
    <Show when={props.base} fallback={<span aria-hidden="true">–</span>}>
      {(base) => (
        <Show
          when={base().kind === "component" && base().page}
          fallback={
            base().kind === "element" ? (
              `<${base().name}>`
            ) : (
              // A long name may wrap after its dot, never inside a word.
              <For each={base().name.split(".")}>
                {(piece, index) => (
                  <>
                    <Show when={index() > 0}>
                      .<wbr />
                    </Show>
                    <span class="whitespace-nowrap">{piece}</span>
                  </>
                )}
              </For>
            )
          }
        >
          {(page) => (
            <Link to={componentPath(page())} class={linkClass}>
              {base().name}
            </Link>
          )}
        </Show>
      )}
    </Show>
  );
}

function Prop(props: { prop: PartProp }) {
  const noted = () =>
    props.prop.doc !== undefined ||
    props.prop.default !== undefined ||
    props.prop.required;
  return (
    <div>
      <dt class="flex flex-wrap items-baseline gap-x-2 font-mono text-[13px]">
        <span class="font-medium">{props.prop.name}</span>
        <span class="min-w-0 break-words text-muted-foreground">{props.prop.type}</span>
      </dt>
      <Show when={noted()}>
        <dd class="mt-0.5 text-pretty text-muted-foreground">
          <Show when={props.prop.doc}>{(doc) => <InlineCode text={doc()} />}</Show>
          <Show when={props.prop.default}>
            {(value) => (
              <>
                {" "}
                Default <code class={codeClass}>{value()}</code>.
              </>
            )}
          </Show>
          <Show when={props.prop.required}> Required.</Show>
        </dd>
      </Show>
    </div>
  );
}

/** Ark files its JSON tree under utilities; everything else is a component. */
const arkDocs = (slug: string) =>
  `https://ark-ui.com/docs/${slug === "json-tree-view" ? "utilities" : "components"}/${slug}`;

const rowClass = "grid gap-x-6 gap-y-1 sm:grid-cols-[14rem_12rem_minmax(0,1fr)]";

export function PartsReference(props: {
  /** The component's file names, as the reader will have them. */
  files: string[];
  parts: PartDoc[];
  ark: ComponentDoc["ark"];
  also: string[];
}) {
  return (
    <>
      <p class="mt-2 max-w-2xl text-pretty text-muted-foreground">
        Everything{" "}
        <Listed each={props.files}>
          {(file) => <code class={codeClass}>{file}</code>}
        </Listed>{" "}
        {props.files.length === 1 ? "exports" : "export"}. A part takes every prop of what
        it is built on, and adds the ones listed beside it.
        <Show when={props.ark.length > 0}>
          {" "}
          For the props and data attributes of the Ark parts, see Ark UI's docs for{" "}
          <Listed each={props.ark}>
            {(entry) => (
              <a
                href={arkDocs(entry.slug)}
                target="_blank"
                rel="noreferrer"
                class={linkClass}
              >
                {entry.name}
              </a>
            )}
          </Listed>
          .
        </Show>
      </p>

      <div class="mt-6 text-sm">
        <div
          class={`${rowClass} hidden border-b border-border pb-2 text-[13px] font-medium text-muted-foreground sm:grid`}
          aria-hidden="true"
        >
          <span>Part</span>
          <span>Built on</span>
          <span>Its own props</span>
        </div>
        <ul class="divide-y divide-border border-b border-border">
          <For each={props.parts}>
            {(part) => (
              <li class={`${rowClass} py-3`}>
                <code class="font-mono text-[13px] font-medium break-words">
                  {part.name}
                </code>
                <span class="font-mono text-[13px] break-words text-muted-foreground">
                  <span class="font-sans sm:hidden">Built on </span>
                  <Base base={part.base} />
                </span>
                <div class="flex min-w-0 flex-col gap-2 empty:hidden">
                  <Show when={part.doc}>
                    {(doc) => (
                      <p class="text-pretty text-muted-foreground">
                        <InlineCode text={doc()} />
                      </p>
                    )}
                  </Show>
                  <Show when={part.props.length > 0}>
                    <dl class="flex flex-col gap-3">
                      <For each={part.props}>{(prop) => <Prop prop={prop} />}</For>
                    </dl>
                  </Show>
                </div>
              </li>
            )}
          </For>
        </ul>
      </div>

      <Show when={props.also.length > 0}>
        <p class="mt-4 text-sm text-pretty text-muted-foreground">
          Also exported:{" "}
          <Listed each={props.also}>
            {(name) => <code class="font-mono text-[13px] text-foreground">{name}</code>}
          </Listed>
          .
        </p>
      </Show>
    </>
  );
}
