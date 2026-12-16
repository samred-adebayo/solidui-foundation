import type { CodeLang } from "@solidui/site/code-langs";
import { OnThisPage, type PageSection } from "@solidui/site/on-this-page";
/**
 * The guides' page frame and the small typographic pieces they are written in.
 */
import { Link } from "@tanstack/solid-router";
import ArrowLeftIcon from "lucide-solid/icons/arrow-left";
import ArrowRightIcon from "lucide-solid/icons/arrow-right";
import {
  createContext,
  createSignal,
  type JSX,
  onCleanup,
  Show,
  useContext,
} from "solid-js";

import { cn } from "@/lib/utils";

import { CodeBlock } from "./code";
import { guides as docsNav } from "./side-nav";

/** The sections of the guide being rendered, which its H2s add themselves to. */
const SectionsContext = createContext<(section: PageSection) => void>();

const stepClass =
  "group flex min-w-0 flex-col gap-1 py-5 text-sm text-muted-foreground transition-colors hover:text-foreground";

/**
 * A guide: the title and lead, the prose in a 680px column, and the sections
 * on the right once the window is wide enough for them.
 */
export function DocPage(props: {
  path: string;
  title: string;
  lead: string;
  children: JSX.Element;
}) {
  const index = () => docsNav.findIndex((p) => p.to === props.path);
  const prev = () => docsNav[index() - 1];
  const next = () => docsNav[index() + 1] ?? { to: "/components", title: "Components" };

  // Each H2 registers as it renders, which is before the rail below does, so
  // the list is complete in the server's HTML too.
  const [sections, setSections] = createSignal<PageSection[]>([]);
  const register = (section: PageSection) => {
    setSections((list) => [...list, section]);
    onCleanup(() => setSections((list) => list.filter((entry) => entry !== section)));
  };

  return (
    <div class="flex">
      <article class="min-w-0 flex-1 px-4 py-10 sm:px-8 lg:py-12">
        <div class="mx-auto max-w-[680px]">
          <h1 class="text-4xl font-semibold tracking-[-0.03em] text-balance">
            {props.title}
          </h1>
          <p class="mt-3 text-lg leading-relaxed text-pretty text-muted-foreground">
            {props.lead}
          </p>
          <div class="mt-10 flex flex-col gap-5 text-base leading-7">
            <SectionsContext.Provider value={register}>
              {props.children}
            </SectionsContext.Provider>
          </div>
          <nav
            class="mt-14 grid grid-cols-2 gap-4 border-t border-dashed border-border"
            aria-label="Previous and next page"
          >
            <Show when={prev()} fallback={<span />}>
              {(p) => (
                <Link to={p().to} class={stepClass}>
                  <span class="flex items-center gap-1">
                    <ArrowLeftIcon class="size-3.5" />
                    Previous
                  </span>
                  <span class="truncate text-base font-medium text-foreground">
                    {p().title}
                  </span>
                </Link>
              )}
            </Show>
            <Link to={next().to} class={`${stepClass} items-end text-right`}>
              <span class="flex items-center gap-1">
                Next
                <ArrowRightIcon class="size-3.5" />
              </span>
              <span class="max-w-full truncate text-base font-medium text-foreground">
                {next().title}
              </span>
            </Link>
          </nav>
        </div>
      </article>

      <aside class="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 self-start overflow-y-auto border-l border-dashed border-border px-6 py-12 xl:block">
        <Show when={sections().length > 0}>
          <OnThisPage sections={sections()} />
        </Show>
      </aside>
    </div>
  );
}

/** A section heading. Its text is also its entry under "On this page". */
export function H2(props: { id: string; children: string }) {
  // Read once: the id and the text of a heading do not change.
  // oxlint-disable-next-line solid/reactivity
  useContext(SectionsContext)?.({ id: props.id, title: props.children });
  return (
    <h2
      id={props.id}
      class="mt-7 scroll-mt-20 border-t border-dashed border-border pt-8 text-2xl font-semibold tracking-[-0.02em] first:mt-0 first:border-t-0 first:pt-0"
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

/**
 * A block of code. `lang` is `tsx` unless said otherwise. `html` is the code
 * highlighted, which the build writes when `code` is a string in the same
 * file; a guide never passes it.
 */
export function Code(props: {
  code: string;
  title?: string;
  lang?: CodeLang;
  html?: string;
}) {
  return (
    <figure class="flex min-w-0 flex-col gap-1.5">
      <Show when={props.title}>
        <figcaption class="font-mono text-xs text-muted-foreground">
          {props.title}
        </figcaption>
      </Show>
      <CodeBlock code={props.code} html={props.html} lang={props.lang} />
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
