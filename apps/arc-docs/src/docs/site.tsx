/**
 * Site chrome shared by the landing page, docs and component previews.
 */
import { Link } from "@tanstack/solid-router";
import type { JSX } from "solid-js";

import { Button } from "@/components/ui/button/button";

import { ThemeToggle } from "./theme-toggle";

export const SITE_NAME = "Solid Arc";
export const GITHUB_URL = "https://github.com/samuelreddotcom/solid-arc";

export function GithubMark(props: { class?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      class={props.class ?? "size-4"}
      aria-hidden="true"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

/** The mark: an arc over a baseline — the "arc" in the name, nothing more. */
export function ArcMark(props: { class?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linecap="round"
      class={props.class ?? "size-5"}
      aria-hidden="true"
    >
      <path d="M4 18a8 8 0 0 1 16 0" />
      <path d="M2.5 21h19" />
    </svg>
  );
}

function NavLink(props: { to: string; children: JSX.Element }) {
  return (
    <Link
      to={props.to}
      class="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      activeProps={{ class: "text-foreground font-medium" }}
    >
      {props.children}
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header class="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
      <div class="flex h-14 items-center gap-6 px-4 sm:px-6">
        <Link to="/" class="flex items-center gap-2 font-semibold tracking-tight">
          <ArcMark class="size-5 text-brand" />
          {SITE_NAME}
        </Link>
        <nav class="flex items-center gap-0.5" aria-label="Main">
          <NavLink to="/docs">Docs</NavLink>
          <NavLink to="/previews">Components</NavLink>
        </nav>
        <div class="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon-sm"
            asChild={(p) => (
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Solid Arc on GitHub"
                {...p()}
              >
                <GithubMark />
              </a>
            )}
          />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer class="border-t border-border">
      <div class="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span class="flex items-center gap-2 text-foreground">
          <ArcMark class="size-4 text-brand" />
          {SITE_NAME}
        </span>
        <span>
          Built on{" "}
          <a
            class="underline-offset-4 hover:underline"
            href="https://ark-ui.com"
            target="_blank"
            rel="noreferrer"
          >
            Ark UI
          </a>
          , SolidJS and Tailwind v4. Source on{" "}
          <a
            class="underline-offset-4 hover:underline"
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          .
        </span>
      </div>
    </footer>
  );
}
