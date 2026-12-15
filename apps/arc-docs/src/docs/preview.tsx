/**
 * The template every /components/<name> page is built from. A page supplies
 * its examples; the title, description, install command, parts, dependencies
 * and source all come from the registry and the component's own files.
 *
 *   <PreviewPage name="dialog">
 *     <Example title="Basic">…</Example>
 *   </PreviewPage>
 *
 * `code` on Example and `meta` on PreviewPage are filled in at build time by
 * plugins/example-code.ts; a page never writes them.
 */
import { Link } from "@tanstack/solid-router";
import ArrowLeftIcon from "lucide-solid/icons/arrow-left";
import ArrowRightIcon from "lucide-solid/icons/arrow-right";
import ArrowUpRightIcon from "lucide-solid/icons/arrow-up-right";
import CodeIcon from "lucide-solid/icons/code";
import { children, createResource, createSignal, For, type JSX, Show } from "solid-js";

import { PatternBackground } from "@/components/effects/pattern-background";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb/breadcrumb";
import { Button } from "@/components/ui/button/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs/tabs";
import { cn } from "@/lib/utils";

import { CodeBlock } from "./code";
import { InstallCommand } from "./install-command";
import {
  catalogInOrder,
  categoryLabels,
  componentPath,
  getItem,
  loadSource,
} from "./registry";
import { GITHUB_URL } from "./site";

/** What the build reads from a page and its component. */
export type PageMeta = {
  /** Example titles, in order. */
  toc: string[];
  /** The components the file exports. */
  parts: string[];
  /** npm packages the component needs. */
  npm: string[];
  /** Other registry items it pulls in. */
  requires: string[];
};

const noMeta: PageMeta = { toc: [], parts: [], npm: [], requires: [] };

const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const fileName = (path: string) => path.split("/").pop() ?? path;

function SourceFile(props: { path: string }) {
  const [source] = createResource(() => props.path, loadSource);
  return (
    <Show
      when={source()}
      fallback={<p class="p-4 text-sm text-muted-foreground">Loading the source.</p>}
    >
      {(code) => <CodeBlock code={code()} class="max-h-[36rem]" />}
    </Show>
  );
}

const sectionClass =
  "scroll-mt-16 border-t border-dashed border-border px-4 py-10 sm:px-8";
const sectionTitleClass = "text-2xl font-semibold tracking-[-0.02em]";

export function PreviewPage(props: {
  /** Registry item name, which is also the route segment. */
  name: string;
  /** A sentence or two more than the registry description. */
  intro?: JSX.Element;
  meta?: PageMeta;
  children: JSX.Element;
}) {
  const item = () => getItem(props.name);
  const meta = () => props.meta ?? noMeta;
  // Resolved once: reading a JSX prop builds its elements again each time, and
  // doing that for the test and then the render breaks hydration.
  const intro = children(() => props.intro);
  const [sourceOpen, setSourceOpen] = createSignal(false);

  const index = () => catalogInOrder.findIndex((entry) => entry.name === props.name);
  const previous = () => catalogInOrder[index() - 1];
  const next = () => (index() < 0 ? undefined : catalogInOrder[index() + 1]);
  // Components this one is built with; the registry also lists the shared
  // utils and theme items, which have no page.
  const builtWith = () =>
    meta()
      .requires.map(getItem)
      .filter((entry) => entry !== undefined);

  return (
    <div class="flex">
      <article class="min-w-0 flex-1">
        <header class="px-4 py-10 sm:px-8 lg:py-12">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink
                  asChild={(p) => (
                    <Link to="/components" {...p()}>
                      Components
                    </Link>
                  )}
                />
              </BreadcrumbItem>
              <Show when={item()}>
                {(entry) => (
                  <>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>{categoryLabels[entry().category]}</BreadcrumbItem>
                  </>
                )}
              </Show>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 class="mt-4 text-4xl font-semibold tracking-[-0.03em]">
            {item()?.title ?? props.name}
          </h1>
          <p class="mt-3 max-w-2xl text-lg text-pretty text-muted-foreground">
            {item()?.description}
          </p>
          <Show when={intro()}>
            <p class="mt-2 max-w-2xl text-pretty text-muted-foreground">{intro()}</p>
          </Show>
          <Show when={item()}>
            <InstallCommand name={props.name} class="mt-6 max-w-2xl" />
          </Show>
        </header>

        {/* Each example draws its right and bottom edge; the clip hides the
            outer right ones. */}
        <div class="overflow-hidden border-t border-dashed border-border">
          <div class="-mr-px -mb-px grid lg:grid-cols-2">{props.children}</div>
        </div>

        <Show when={meta().parts.length > 0}>
          <section id="parts" class={sectionClass}>
            <h2 class={sectionTitleClass}>Parts</h2>
            <p class="mt-2 max-w-2xl text-pretty text-muted-foreground">
              Everything <code class="font-mono text-[0.9em]">{props.name}.tsx</code>{" "}
              exports. Each part is styled on its own, so you can use them as they are or
              put them together differently.
            </p>
            <ul class="mt-5 flex flex-wrap gap-1.5">
              <For each={meta().parts}>
                {(part) => (
                  <li class="rounded-md border border-border px-2 py-1 font-mono text-[13px]">
                    {part}
                  </li>
                )}
              </For>
            </ul>
          </section>
        </Show>

        <Show when={item()}>
          {(entry) => (
            <section id="source" class={sectionClass}>
              <h2 class={sectionTitleClass}>Source</h2>
              <p class="mt-2 max-w-2xl text-pretty text-muted-foreground">
                The install command copies{" "}
                {entry().files.length === 1 ? "this file" : "these files"} into{" "}
                <code class="font-mono text-[0.9em]">components/ui/{props.name}/</code>.
                You can also copy {entry().files.length === 1 ? "it" : "them"} by hand.
              </p>
              <Show
                when={sourceOpen()}
                fallback={
                  <Button
                    variant="outline"
                    class="mt-5"
                    onClick={() => setSourceOpen(true)}
                  >
                    <CodeIcon />
                    Show the source
                  </Button>
                }
              >
                <Tabs defaultValue={entry().files[0]} class="mt-5">
                  <TabsList variant="line">
                    <For each={entry().files}>
                      {(path) => <TabsTrigger value={path}>{fileName(path)}</TabsTrigger>}
                    </For>
                  </TabsList>
                  <For each={entry().files}>
                    {(path) => (
                      <TabsContent value={path}>
                        <SourceFile path={path} />
                      </TabsContent>
                    )}
                  </For>
                </Tabs>
              </Show>
            </section>
          )}
        </Show>

        <nav
          class="grid grid-cols-2 border-t border-dashed border-border"
          aria-label="Other components"
        >
          <Show when={previous()} fallback={<span />}>
            {(entry) => (
              <Link
                to={componentPath(entry().name)}
                class="flex items-center gap-3 px-4 py-6 transition-colors hover:bg-muted/50 sm:px-8"
              >
                <ArrowLeftIcon class="size-4 text-muted-foreground" />
                <span class="font-medium">{entry().title}</span>
              </Link>
            )}
          </Show>
          <Show when={next()} fallback={<span />}>
            {(entry) => (
              <Link
                to={componentPath(entry().name)}
                class="flex items-center justify-end gap-3 border-l border-dashed border-border px-4 py-6 transition-colors hover:bg-muted/50 sm:px-8"
              >
                <span class="font-medium">{entry().title}</span>
                <ArrowRightIcon class="size-4 text-muted-foreground" />
              </Link>
            )}
          </Show>
        </nav>
      </article>

      <aside class="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 flex-col gap-8 self-start overflow-y-auto border-l border-dashed border-border px-6 py-12 text-sm xl:flex">
        <RailGroup title="On this page">
          <For each={meta().toc}>
            {(title) => <RailLink href={`#${slug(title)}`}>{title}</RailLink>}
          </For>
          <Show when={meta().parts.length > 0}>
            <RailLink href="#parts">Parts</RailLink>
          </Show>
          <RailLink href="#source">Source</RailLink>
        </RailGroup>
        <Show when={builtWith().length > 0}>
          <RailGroup title="Built with">
            <For each={builtWith()}>
              {(entry) => (
                <Link
                  to={componentPath(entry.name)}
                  class="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {entry.title}
                </Link>
              )}
            </For>
          </RailGroup>
        </Show>
        <Show when={meta().npm.length > 0}>
          <RailGroup title="Packages">
            <For each={meta().npm}>
              {(pkg) => (
                <span class="font-mono text-[13px] text-muted-foreground">{pkg}</span>
              )}
            </For>
          </RailGroup>
        </Show>
        <a
          href={`${GITHUB_URL}/tree/main/packages/ui/src/components/ui/${props.name}`}
          target="_blank"
          rel="noreferrer"
          class="flex items-center gap-1 font-medium underline-offset-4 hover:underline"
        >
          Source on GitHub
          <ArrowUpRightIcon class="size-3.5" />
        </a>
      </aside>
    </div>
  );
}

function RailGroup(props: { title: string; children: JSX.Element }) {
  return (
    <div class="flex flex-col gap-2">
      <p class="font-medium">{props.title}</p>
      {props.children}
    </div>
  );
}

function RailLink(props: { href: string; children: JSX.Element }) {
  return (
    <a
      href={props.href}
      class="text-muted-foreground transition-colors hover:text-foreground"
    >
      {props.children}
    </a>
  );
}

/**
 * One example on a component page: the live result, and its code behind a
 * button.
 *
 * Examples sit two to a row on wide screens. The first one on a page spans
 * the row, as does any marked `wide`.
 *
 * By default the content is a centred row that wraps and is only as wide as
 * what is in it. `fill` gives it the whole cell instead, for tables, lists and
 * anything else that should stretch; content narrower than the cell is centred.
 * `class` changes the layout otherwise, such as a `w-full max-w-sm` form column.
 */
export function Example(props: {
  title: string;
  description?: JSX.Element;
  class?: string;
  fill?: boolean;
  wide?: boolean;
  code?: string;
  children: JSX.Element;
}) {
  const [open, setOpen] = createSignal(false);
  const description = children(() => props.description);
  const id = () => slug(props.title);
  return (
    <section
      id={id()}
      class={cn(
        "group/example relative flex min-w-0 scroll-mt-16 flex-col border-b border-dashed border-border lg:border-r lg:first:col-span-2",
        props.wide && "lg:col-span-2",
      )}
    >
      {/* The first example on a page is its showpiece, on a dotted ground. */}
      <PatternBackground
        size={14}
        fade="none"
        class="hidden text-foreground/10 group-first/example:block"
      />
      <div class="relative flex items-start justify-between gap-4 px-4 pt-5 sm:px-6">
        <div class="min-w-0">
          <h2 class="font-medium">
            <a href={`#${id()}`} class="underline-offset-4 hover:underline">
              {props.title}
            </a>
          </h2>
          <Show when={description()}>
            <p class="mt-0.5 text-sm text-pretty text-muted-foreground">
              {description()}
            </p>
          </Show>
        </div>
        <Show when={props.code}>
          <Button
            variant={open() ? "outline" : "ghost"}
            size="sm"
            class="shrink-0"
            aria-expanded={open()}
            onClick={() => setOpen(!open())}
          >
            <CodeIcon />
            Code
          </Button>
        </Show>
      </div>
      {/* Content wider than the cell scrolls inside it instead of pushing the page. */}
      <div class="relative flex grow items-center justify-center overflow-x-auto px-4 py-8 sm:px-6 lg:py-10 group-first/example:lg:min-h-64">
        <div
          class={cn(
            props.fill
              ? "w-full min-w-0 *:mx-auto"
              : "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-3",
            props.class,
          )}
        >
          {props.children}
        </div>
      </div>
      <Show when={open() && props.code}>
        {(code) => (
          <CodeBlock
            flush
            code={code()}
            class="max-h-[28rem] border-t border-dashed border-border bg-muted"
          />
        )}
      </Show>
    </section>
  );
}
