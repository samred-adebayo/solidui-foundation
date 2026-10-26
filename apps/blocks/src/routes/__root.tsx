import { THEME_SCRIPT } from "@solidui/tokens/theme";
import {
  type ErrorComponentProps,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/solid-router";
import { type JSX, Suspense } from "solid-js";
import { HydrationScript } from "solid-js/web";

import { SITE_NAME } from "~/lib/site";

import appCss from "../styles/styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: `${SITE_NAME} — page sections for SolidJS` },
      {
        name: "description",
        content:
          "Hero sections and other page blocks for SolidJS, built on Solid Arc. Preview them, copy them, install them with the shadcn CLI.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,100..700;1,100..700&family=JetBrains+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap",
      },
    ],
  }),
  // No site chrome here: /view pages render a block alone, inside an iframe.
  // The catalog's header and layout live in the _site layout route.
  component: () => (
    <RootDocument>
      <Outlet />
    </RootDocument>
  ),
  errorComponent: RouteError,
  notFoundComponent: NotFound,
});

/**
 * Rendered for any URL no route matches, and when a loader throws notFound()
 * (an unknown block or docs page). Also answers the requests browsers make on
 * their own, like /favicon.ico and Chrome DevTools' /.well-known probe.
 */
function NotFound() {
  return (
    <main class="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p class="font-mono text-sm text-muted-foreground">404</p>
      <h1 class="mt-2 text-2xl font-semibold tracking-tight text-foreground">
        Page not found
      </h1>
      <p class="mt-2 text-sm text-muted-foreground">
        There is nothing at this address. It may have moved, or the link may be wrong.
      </p>
      <Link
        to="/"
        class="mt-6 text-sm font-medium text-foreground underline underline-offset-4"
      >
        Go to the home page
      </Link>
    </main>
  );
}

/**
 * Rendered when any route throws. The `data-route-error` marker is what the
 * prerender step in vite.config.ts looks for: a page that throws during
 * prerendering is still written out (with this in it) and the build would
 * otherwise succeed.
 */
function RouteError(props: ErrorComponentProps) {
  return (
    <div data-route-error role="alert" class="p-8">
      <p class="font-medium">Something went wrong.</p>
      <pre class="mt-2 text-sm whitespace-pre-wrap text-muted-foreground">
        {props.error.message}
      </pre>
    </div>
  );
}

function RootDocument(props: { children: JSX.Element }) {
  return (
    <html lang="en">
      <head>
        {/* oxlint-disable-next-line solid/no-innerhtml -- THEME_SCRIPT is a fixed string from
            @solidui/tokens, not user input. It must run inline, before paint, so the
            page never flashes the wrong theme. */}
        <script innerHTML={THEME_SCRIPT} />
        <HydrationScript />
      </head>
      <body>
        <HeadContent />
        <Suspense>{props.children}</Suspense>
        <Scripts />
      </body>
    </html>
  );
}
