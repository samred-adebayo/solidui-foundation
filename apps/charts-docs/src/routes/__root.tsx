import {
  type ErrorComponentProps,
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/solid-router";
import { type JSX, Suspense } from "solid-js";
import { HydrationScript } from "solid-js/web";

import { SiteNav } from "../components/site-nav";

import appCss from "../styles/styles.css?url";

export const Route = createRootRoute({
  // Site-wide tags only. Title, description, canonical and the social cards are
  // per page: each route's head() supplies them from ~/lib/head.
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "theme-color", content: "#090909" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=JetBrains+Mono:wght@100..800&display=swap",
      },
    ],
  }),
  component: RootComponent,
  errorComponent: RouteError,
});

function RootComponent() {
  return (
    <RootDocument>
      <SiteNav />
      <Outlet />
    </RootDocument>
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
