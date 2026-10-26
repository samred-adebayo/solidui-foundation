import {
  type ErrorComponentProps,
  HeadContent,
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
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,100..700;1,100..700&family=JetBrains+Mono:wght@400;500&display=swap",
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
});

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
