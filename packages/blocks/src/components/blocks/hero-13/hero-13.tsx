/**
 * Hero 13 — a studio hero: a split headline and pitch, then a big
 * multi-colour gradient panel holding the product, an app window with an
 * agent flow builder.
 *
 * It all works: the chips above the window switch between three flows; click
 * any node to see its settings in the inspector; the connectors show data
 * moving along them. On small screens the canvas scrolls sideways. The flows
 * are FLOWS data: nodes placed on a 100×100 grid, edges between their ids.
 * Placeholder copy for a made-up studio, Lattice.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import Bell from "lucide-solid/icons/bell";
import BookCheck from "lucide-solid/icons/book-check";
import Bug from "lucide-solid/icons/bug";
import FileText from "lucide-solid/icons/file-text";
import Gauge from "lucide-solid/icons/gauge";
import GitCompare from "lucide-solid/icons/git-compare";
import Globe from "lucide-solid/icons/globe";
import Mail from "lucide-solid/icons/mail";
import MessageSquare from "lucide-solid/icons/message-square";
import ScanText from "lucide-solid/icons/scan-text";
import Send from "lucide-solid/icons/send";
import Sparkles from "lucide-solid/icons/sparkles";
import TriangleAlert from "lucide-solid/icons/triangle-alert";
import UserCheck from "lucide-solid/icons/user-check";
import { For, type JSX, createMemo, createSignal } from "solid-js";
import { Dynamic } from "solid-js/web";

import { FluidGradient } from "@/components/effects/fluid-gradient";
import { WindowFrame } from "@/components/effects/window-frame";
import { Button } from "@/components/ui/button";

import "./hero-13.css";

type Kind = "Trigger" | "Model" | "Action" | "Review";

type FlowNode = {
  id: string;
  title: string;
  kind: Kind;
  icon: (props: { class?: string }) => JSX.Element;
  x: number;
  y: number;
  fields: Array<[string, string]>;
};

type Flow = {
  name: string;
  nodes: FlowNode[];
  edges: Array<[string, string]>;
  runs: string;
};

const FLOWS: Flow[] = [
  {
    name: "Support triage",
    runs: "2,140 runs today",
    nodes: [
      {
        id: "a",
        title: "New support email",
        kind: "Trigger",
        icon: Mail,
        x: 13,
        y: 50,
        fields: [
          ["Inbox", "help@acme.io"],
          ["Filter", "not auto-reply"],
        ],
      },
      {
        id: "b",
        title: "Classify intent",
        kind: "Model",
        icon: Sparkles,
        x: 38,
        y: 50,
        fields: [
          ["Model", "lattice-large"],
          ["Labels", "refund · bug · other"],
          ["Avg latency", "1.1 s"],
        ],
      },
      {
        id: "c",
        title: "Draft refund reply",
        kind: "Model",
        icon: MessageSquare,
        x: 63,
        y: 24,
        fields: [
          ["Model", "lattice-small"],
          ["Tone", "Brand voice v3"],
          ["Max refund", "€200"],
        ],
      },
      {
        id: "d",
        title: "Open bug ticket",
        kind: "Action",
        icon: Bug,
        x: 63,
        y: 76,
        fields: [
          ["Tracker", "Linear · Support"],
          ["Priority", "from severity"],
        ],
      },
      {
        id: "e",
        title: "Human review",
        kind: "Review",
        icon: UserCheck,
        x: 87,
        y: 24,
        fields: [
          ["Queue", "Support leads"],
          ["SLA", "2 hours"],
        ],
      },
    ],
    edges: [
      ["a", "b"],
      ["b", "c"],
      ["b", "d"],
      ["c", "e"],
    ],
  },
  {
    name: "Lead enrichment",
    runs: "486 runs today",
    nodes: [
      {
        id: "a",
        title: "New CRM lead",
        kind: "Trigger",
        icon: Bell,
        x: 13,
        y: 50,
        fields: [
          ["Source", "HubSpot · Inbound"],
          ["Fields", "name, email, domain"],
        ],
      },
      {
        id: "b",
        title: "Research company",
        kind: "Action",
        icon: Globe,
        x: 38,
        y: 50,
        fields: [
          ["Reads", "site, careers, news"],
          ["Cache", "7 days"],
        ],
      },
      {
        id: "c",
        title: "Score fit",
        kind: "Model",
        icon: Gauge,
        x: 63,
        y: 50,
        fields: [
          ["Model", "lattice-large"],
          ["Rubric", "ICP v4"],
          ["Threshold", "70 / 100"],
        ],
      },
      {
        id: "d",
        title: "Write intro email",
        kind: "Model",
        icon: Send,
        x: 87,
        y: 24,
        fields: [
          ["Model", "lattice-small"],
          ["Sends after", "rep approval"],
        ],
      },
      {
        id: "e",
        title: "Notify sales",
        kind: "Action",
        icon: Bell,
        x: 87,
        y: 76,
        fields: [
          ["Channel", "#sales-inbound"],
          ["When", "score ≥ 70"],
        ],
      },
    ],
    edges: [
      ["a", "b"],
      ["b", "c"],
      ["c", "d"],
      ["c", "e"],
    ],
  },
  {
    name: "Invoice parsing",
    runs: "1,032 runs today",
    nodes: [
      {
        id: "a",
        title: "Invoice arrives",
        kind: "Trigger",
        icon: FileText,
        x: 13,
        y: 50,
        fields: [
          ["Inbox", "ap@acme.io"],
          ["Formats", "PDF, image"],
        ],
      },
      {
        id: "b",
        title: "Extract fields",
        kind: "Model",
        icon: ScanText,
        x: 38,
        y: 50,
        fields: [
          ["Model", "lattice-vision"],
          ["Fields", "vendor, total, VAT, lines"],
        ],
      },
      {
        id: "c",
        title: "Match to PO",
        kind: "Action",
        icon: GitCompare,
        x: 63,
        y: 50,
        fields: [
          ["System", "NetSuite"],
          ["Tolerance", "± 1%"],
        ],
      },
      {
        id: "d",
        title: "Post to ledger",
        kind: "Action",
        icon: BookCheck,
        x: 87,
        y: 24,
        fields: [
          ["Account", "from PO"],
          ["Approval", "under €5k auto"],
        ],
      },
      {
        id: "e",
        title: "Flag mismatch",
        kind: "Review",
        icon: TriangleAlert,
        x: 87,
        y: 76,
        fields: [
          ["Queue", "Finance ops"],
          ["Includes", "diff + source PDF"],
        ],
      },
    ],
    edges: [
      ["a", "b"],
      ["b", "c"],
      ["c", "d"],
      ["c", "e"],
    ],
  },
];

const KIND_CLASS: Record<Kind, string> = {
  Trigger:
    "bg-[oklch(0.75_0.12_240/0.18)] text-[oklch(0.5_0.13_245)] dark:text-[oklch(0.8_0.1_240)]",
  Model: "bg-brand/15 text-brand",
  Action:
    "bg-[oklch(0.78_0.12_160/0.2)] text-[oklch(0.47_0.11_160)] dark:text-[oklch(0.82_0.1_160)]",
  Review:
    "bg-[oklch(0.82_0.12_75/0.25)] text-[oklch(0.5_0.12_65)] dark:text-[oklch(0.85_0.1_75)]",
};

/** Half a node's width on the 100-wide grid, so edges meet the node sides. */
const HALF = 10.5;

function FlowBuilder() {
  const [flowIndex, setFlowIndex] = createSignal(0);
  const [selected, setSelected] = createSignal("b");
  const flow = () => FLOWS[flowIndex()]!;
  const node = createMemo(
    () => flow().nodes.find((n) => n.id === selected()) ?? flow().nodes[0]!,
  );
  const byId = (id: string) => flow().nodes.find((n) => n.id === id)!;

  return (
    <>
      <div class="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Flows">
        <For each={FLOWS}>
          {(item, i) => (
            <button
              type="button"
              role="tab"
              aria-selected={flowIndex() === i()}
              onClick={() => {
                setFlowIndex(i());
                setSelected("b");
              }}
              class={`rounded-full px-4 py-1.5 text-sm font-medium backdrop-blur transition-colors ${flowIndex() === i() ? "bg-white text-black shadow-sm" : "bg-white/15 text-white hover:bg-white/25"}`}
            >
              {item.name}
            </button>
          )}
        </For>
      </div>

      <WindowFrame
        address="studio.lattice.ai"
        class="mt-6 text-left shadow-2xl"
        role="tabpanel"
      >
        <div class="flex bg-background">
          <div class="min-w-0 flex-1 overflow-x-auto">
            <div class="relative aspect-[16/8] min-w-[40rem] bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:18px_18px]">
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                class="absolute inset-0 size-full text-brand/60"
              >
                <For each={flow().edges}>
                  {([from, to]) => {
                    const a = () => byId(from);
                    const b = () => byId(to);
                    const d = () => {
                      const x1 = a().x + HALF;
                      const x2 = b().x - HALF;
                      const mid = (x1 + x2) / 2;
                      return `M${x1} ${a().y} C${mid} ${a().y} ${mid} ${b().y} ${x2} ${b().y}`;
                    };
                    return (
                      <path
                        d={d()}
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        vector-effect="non-scaling-stroke"
                        class="hero-13-edge"
                      />
                    );
                  }}
                </For>
              </svg>
              <For each={flow().nodes}>
                {(item) => (
                  <button
                    type="button"
                    onClick={() => setSelected(item.id)}
                    aria-pressed={node().id === item.id}
                    class={`absolute flex w-[21%] -translate-1/2 items-center gap-2 rounded-xl border bg-background p-2 text-left shadow-sm transition-shadow hover:shadow-md ${node().id === item.id ? "border-brand ring-2 ring-brand/25" : "border-border"}`}
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                  >
                    <span
                      class={`flex size-7 shrink-0 items-center justify-center rounded-lg ${KIND_CLASS[item.kind]}`}
                    >
                      <Dynamic component={item.icon} class="size-3.5" />
                    </span>
                    <span class="min-w-0">
                      <span class="block truncate text-xs font-medium text-foreground">
                        {item.title}
                      </span>
                      <span class="block text-[10px] text-muted-foreground">
                        {item.kind}
                      </span>
                    </span>
                  </button>
                )}
              </For>
            </div>
          </div>

          <aside
            class="hidden w-56 shrink-0 border-l border-border p-4 md:block"
            aria-live="polite"
          >
            <p class="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
              Inspector
            </p>
            <p class="mt-3 text-sm font-semibold text-foreground">{node().title}</p>
            <span
              class={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${KIND_CLASS[node().kind]}`}
            >
              {node().kind}
            </span>
            <dl class="mt-4 flex flex-col gap-3">
              <For each={node().fields}>
                {([label, value]) => (
                  <div>
                    <dt class="text-[11px] text-muted-foreground">{label}</dt>
                    <dd class="mt-0.5 truncate rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-foreground">
                      {value}
                    </dd>
                  </div>
                )}
              </For>
            </dl>
          </aside>
        </div>
        <div class="flex items-center gap-2 border-t border-border bg-background px-4 py-2 text-xs text-muted-foreground">
          <span class="size-1.5 rounded-full bg-success" />
          Live · {flow().runs} · 0 errors
          <span class="ml-auto hidden sm:inline">Last run 2 s ago</span>
        </div>
      </WindowFrame>
    </>
  );
}

export function Hero13() {
  return (
    <section class="bg-background pt-16 pb-24 sm:pt-24">
      <div class="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <h1 class="text-5xl leading-[1.02] font-semibold tracking-tight text-balance text-foreground sm:text-7xl">
          We build the AI that runs your operations.
        </h1>
        <div>
          <p class="text-lg text-pretty text-muted-foreground">
            Lattice is a small studio that designs, ships and runs AI agents for support,
            sales and finance teams, measured on hours saved, not demos.
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <Button
              size="lg"
              class="h-11 rounded-full px-5"
              asChild={(p) => <a href="#contact" {...p()} />}
            >
              Book a call <ArrowRight />
            </Button>
            <Button
              size="lg"
              variant="outline"
              class="h-11 rounded-full px-5"
              asChild={(p) => <a href="#work" {...p()} />}
            >
              See our work
            </Button>
          </div>
        </div>
      </div>

      <div class="mx-auto mt-14 max-w-7xl px-3 sm:px-6">
        <div class="relative isolate overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,oklch(0.45_0.2_285),oklch(0.6_0.22_340)_40%,oklch(0.75_0.16_45)_75%,oklch(0.78_0.12_170))] p-4 sm:p-10 lg:p-14">
          <FluidGradient
            class="-z-10 opacity-70"
            colors={[
              "oklch(0.55 0.22 300)",
              "oklch(0.7 0.2 350)",
              "oklch(0.8 0.15 60)",
              "oklch(0.75 0.13 190)",
            ]}
          />
          <div class="mx-auto max-w-5xl">
            <FlowBuilder />
          </div>
        </div>
      </div>
    </section>
  );
}
