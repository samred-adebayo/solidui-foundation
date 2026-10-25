/**
 * Small typographic building blocks for /docs pages.
 */
import { Link } from "@tanstack/solid-router";
import { type JSX, Show } from "solid-js";

import { cn } from "@/lib/utils";

import { CodeBlock } from "./preview";

export const docsNav: { to: string; title: string }[] = [
  { to: "/docs", title: "Introduction" },
  { to: "/docs/installation", title: "Installation" },
  { to: "/docs/theming", title: "Theming" },
  { to: "/docs/composition", title: "Composition" },
];

export function DocPage(props: {
  path: string;
  title: string;
  lead: string;
  children: JSX.Element;
}) {
  const index = () => docsNav.findIndex((p) => p.to === props.path);
  const prev = () => docsNav[index() - 1];
  const next = () => docsNav[index() + 1];
  return (
    <article class="mx-auto w-full max-w-2xl px-6 py-12 lg:py-16">
      <h1 class="text-4xl font-semibold tracking-[-0.03em]">{props.title}</h1>
      <p class="mt-3 text-lg text-pretty text-muted-foreground">{props.lead}</p>
      <div class="mt-10 flex flex-col gap-5 leading-7">{props.children}</div>
      <nav
        class="mt-16 flex justify-between gap-4 border-t border-border pt-6 text-sm"
        aria-label="Pagination"
      >
        <Show when={prev()} fallback={<span />}>
          {(p) => (
            <Link to={p().to} class="text-muted-foreground hover:text-foreground">
              Previous: <span class="font-medium text-foreground">{p().title}</span>
            </Link>
          )}
        </Show>
        <Show
          when={next()}
          fallback={
            <Link to="/previews" class="text-muted-foreground hover:text-foreground">
              Next: <span class="font-medium text-foreground">Components</span>
            </Link>
          }
        >
          {(n) => (
            <Link to={n().to} class="text-muted-foreground hover:text-foreground">
              Next: <span class="font-medium text-foreground">{n().title}</span>
            </Link>
          )}
        </Show>
      </nav>
    </article>
  );
}

export function H2(props: { id: string; children: JSX.Element }) {
  return (
    <h2
      id={props.id}
      class="mt-8 scroll-mt-20 text-2xl font-semibold tracking-[-0.02em] first:mt-0"
    >
      <a href={`#${props.id}`} class="hover:underline hover:underline-offset-4">
        {props.children}
      </a>
    </h2>
  );
}

export function H3(props: { children: JSX.Element }) {
  return <h3 class="mt-4 text-lg font-semibold">{props.children}</h3>;
}

export function P(props: { children: JSX.Element; class?: string }) {
  return <p class={cn("text-pretty", props.class)}>{props.children}</p>;
}

/** Inline code. */
export function C(props: { children: JSX.Element }) {
  return (
    <code class="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em]">
      {props.children}
    </code>
  );
}

export function Code(props: { code: string; title?: string }) {
  return (
    <figure class="flex flex-col gap-1.5">
      <Show when={props.title}>
        <figcaption class="font-mono text-xs text-muted-foreground">
          {props.title}
        </figcaption>
      </Show>
      <CodeBlock code={props.code} />
    </figure>
  );
}

export function List(props: { children: JSX.Element }) {
  return (
    <ul class="flex list-disc flex-col gap-1.5 pl-5 marker:text-muted-foreground">
      {props.children}
    </ul>
  );
}

export function A(props: { href: string; children: JSX.Element }) {
  const external = () => props.href.startsWith("http");
  return (
    <a
      href={props.href}
      target={external() ? "_blank" : undefined}
      rel={external() ? "noreferrer" : undefined}
      class="font-medium underline underline-offset-4"
    >
      {props.children}
    </a>
  );
}
