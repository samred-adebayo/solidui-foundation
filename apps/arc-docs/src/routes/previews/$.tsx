/**
 * Component pages used to live under /previews. The site is static files, so
 * there is no server to redirect: each old address is built as a small page
 * that sends the browser on (vite.config.ts lists them for the build).
 */
import { createFileRoute, useNavigate } from "@tanstack/solid-router";
import { onMount } from "solid-js";

const target = (rest: string | undefined) =>
  `/components/${rest ?? ""}`.replace(/\/$/, "");

export const Route = createFileRoute("/previews/$")({
  head: ({ params }) => ({
    meta: [
      { "http-equiv": "refresh", content: `0; url=${target(params._splat)}` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Moved,
});

function Moved() {
  const params = Route.useParams();
  const navigate = useNavigate();
  const to = () => target(params()._splat);
  onMount(() => void navigate({ to: to(), replace: true }));
  return (
    <main class="mx-auto max-w-md px-6 py-24">
      <h1 class="text-2xl font-semibold tracking-[-0.02em]">This page has moved</h1>
      <p class="mt-3 text-muted-foreground">
        Component pages are now under{" "}
        <a href={to()} class="font-medium text-foreground underline underline-offset-4">
          {to()}
        </a>
        .
      </p>
    </main>
  );
}
