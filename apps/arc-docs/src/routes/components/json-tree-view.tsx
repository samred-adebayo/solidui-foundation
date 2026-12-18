import { createFileRoute } from "@tanstack/solid-router";

import { JsonTreeView } from "@/components/ui/json-tree-view";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/json-tree-view")({
  component: RouteComponent,
});

const check = {
  monitor: "API Healthcheck",
  status: 200,
  healthy: true,
  error: null,
  regions: ["eu-west-1", "us-east-1"],
  timing: { dns: 4, connect: 11, total: 182 },
};

const incident = {
  id: "inc_482",
  resolved: false,
  assignee: { name: "Ada Park", email: "ada@example.com" },
  runbook: "https://example.com/runbooks/timeouts",
};

const log = {
  level: "warn",
  message:
    "Upstream api.example.com took 4812 ms to answer, which is over the 3000 ms limit for this monitor",
  trace: "7f3a9c1e5b7d4f2086ac91e3d5f7b9024c6e8a1f3b5d7092",
};

/** String values arrive in double quotes, as they are shown. */
const urlIn = (value: unknown) => /^"(https?:\/\/.+)"$/.exec(String(value))?.[1];

function RouteComponent() {
  return (
    <PreviewPage name="json-tree-view">
      <Example title="Basic" class="w-full max-w-sm">
        <JsonTreeView data={check} defaultExpandedDepth={1} aria-label="Check result" />
      </Example>

      <Example
        title="Expand depth"
        description="How many levels start open. Without it the tree starts closed."
        class="w-full max-w-sm"
      >
        <JsonTreeView data={check} defaultExpandedDepth={2} aria-label="Check result" />
      </Example>

      <Example
        title="Custom values"
        description="Draw a value yourself, here a URL as a link."
        class="w-full max-w-sm"
      >
        <JsonTreeView
          data={incident}
          defaultExpandedDepth={1}
          aria-label="Incident"
          renderValue={(node) => {
            const url = node.type === "text" ? urlIn(node.value) : undefined;
            return url ? (
              <a href={url} target="_blank" rel="noreferrer" class="underline">
                {url}
              </a>
            ) : undefined;
          }}
        />
      </Example>

      <Example
        title="Long text"
        description="Text wraps. Set a length to shorten it, with the rest on hover."
        class="w-full max-w-sm"
      >
        <JsonTreeView
          data={log}
          defaultExpandedDepth={1}
          collapseStringsAfterLength={40}
          aria-label="Log entry"
        />
      </Example>

      <Example
        title="Custom colors"
        description="Set the CSS variables on the tree or anywhere around it."
        class="w-full max-w-sm"
      >
        <JsonTreeView
          data={check}
          defaultExpandedDepth={1}
          aria-label="Check result"
          class="[--json-tree-key:var(--brand)] [--json-tree-number:var(--foreground)] [--json-tree-string:var(--foreground)]"
        />
      </Example>
    </PreviewPage>
  );
}
