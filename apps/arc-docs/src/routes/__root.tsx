import { THEME_SCRIPT } from "@solidui/tokens/theme";
import { TanStackDevtools } from "@tanstack/solid-devtools";
import { formDevtoolsPlugin } from "@tanstack/solid-form-devtools";
import {
  type ErrorComponentProps,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/solid-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/solid-router-devtools";
import { type JSX, Show, Suspense } from "solid-js";
import { HydrationScript } from "solid-js/web";

import { Toaster } from "@/components/ui/toast";

import appCss from "../styles/styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { title: "SolidUI Components — copy-paste SolidJS components" },
      {
        name: "description",
        content:
          "Accessible SolidJS components built on Ark UI and Tailwind v4. Add them with the shadcn CLI and own the source.",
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
  component: RootComponent,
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

function RootComponent() {
  return (
    <RootDocument>
      {/* Toaster mounts once for all routes (auth, dashboard, onboarding). */}
      <Toaster richColors />
      <Outlet />
      <Show when={import.meta.env.DEV}>
        <TanStackDevtools
          plugins={[
            formDevtoolsPlugin(),
            {
              name: "TanStack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
          config={{
            position: "bottom-right",
          }}
        />
      </Show>
    </RootDocument>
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
