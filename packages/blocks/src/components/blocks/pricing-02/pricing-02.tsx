/**
 * Pricing 02 — a plan comparison table: plans across the top (name, price,
 * button), features down the side in labelled groups, and a check, a dash or
 * a value in each cell. The recommended plan's column is tinted.
 *
 * A cell is `true` (included), `false` (not included) or a string (shown as
 * is). Checks and dashes carry screen-reader text. On narrow screens the table
 * scrolls sideways inside its container. Placeholder plans and limits.
 */
import Check from "lucide-solid/icons/check";
import Minus from "lucide-solid/icons/minus";
import { For, Match, Switch } from "solid-js";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const PLANS = [
  { name: "Starter", price: "Free", cta: "Start free", featured: false },
  { name: "Pro", price: "$19", cta: "Start trial", featured: true },
  { name: "Business", price: "$47", cta: "Contact sales", featured: false },
];

type Cell = boolean | string;

const GROUPS: Array<{
  title: string;
  rows: Array<{ feature: string; values: [Cell, Cell, Cell] }>;
}> = [
  {
    title: "Usage",
    rows: [
      { feature: "Projects", values: ["3", "Unlimited", "Unlimited"] },
      { feature: "Events per month", values: ["10k", "1M", "Custom"] },
      { feature: "Data history", values: ["7 days", "1 year", "Unlimited"] },
    ],
  },
  {
    title: "Collaboration",
    rows: [
      { feature: "Seats", values: ["1", "Up to 25", "Unlimited"] },
      { feature: "Roles and permissions", values: [false, true, true] },
      { feature: "SSO (SAML)", values: [false, false, true] },
      { feature: "Audit log", values: [false, false, true] },
    ],
  },
  {
    title: "Support",
    rows: [
      { feature: "Community forum", values: [true, true, true] },
      { feature: "Email support", values: [false, true, true] },
      { feature: "Dedicated success manager", values: [false, false, true] },
    ],
  },
];

function Value(props: { value: Cell }) {
  return (
    <Switch fallback={<span class="text-foreground">{props.value}</span>}>
      <Match when={props.value === true}>
        <Check class="mx-auto size-4 text-brand" />
        <span class="sr-only">Included</span>
      </Match>
      <Match when={props.value === false}>
        <Minus class="mx-auto size-4 text-muted-foreground/50" />
        <span class="sr-only">Not included</span>
      </Match>
    </Switch>
  );
}

export function Pricing02() {
  const tint = (i: number) => (PLANS[i]?.featured ? "bg-brand/[0.04]" : "");

  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-5xl px-6">
        <div class="max-w-2xl">
          <p class="text-sm font-medium text-brand">Compare plans</p>
          <h2 class="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
            Every limit, side by side
          </h2>
          <p class="mt-4 text-base text-pretty text-muted-foreground">
            Prices are per seat per month, billed yearly.
          </p>
        </div>

        <div class="mt-12 overflow-hidden rounded-2xl border border-border">
          <Table class="min-w-[640px] table-fixed">
            <TableHeader>
              <TableRow class="hover:bg-transparent">
                <TableHead class="w-[34%] p-6 align-bottom">
                  <span class="sr-only">Feature</span>
                </TableHead>
                <For each={PLANS}>
                  {/* TableHead styles a small uppercase label; these cells hold a plan's
                      name, price and button, so they reset to body text. */}
                  {(plan, i) => (
                    <TableHead
                      class={`p-6 text-center align-bottom text-sm tracking-normal normal-case ${tint(i())}`}
                    >
                      <p class="text-base font-semibold text-foreground">{plan.name}</p>
                      <p class="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                        {plan.price}
                      </p>
                      <Button
                        variant={plan.featured ? "brand" : "outline"}
                        size="sm"
                        class="mt-4 w-full"
                        asChild={(p) => <a href="#signup" {...p()} />}
                      >
                        {plan.cta}
                      </Button>
                    </TableHead>
                  )}
                </For>
              </TableRow>
            </TableHeader>
            <TableBody>
              <For each={GROUPS}>
                {(group) => (
                  <>
                    <TableRow class="bg-muted/40 hover:bg-muted/40">
                      <TableCell
                        colSpan={4}
                        class="px-6 py-2.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
                      >
                        {group.title}
                      </TableCell>
                    </TableRow>
                    <For each={group.rows}>
                      {(row) => (
                        <TableRow class="hover:bg-transparent">
                          <TableCell class="px-6 py-3 text-foreground">
                            {row.feature}
                          </TableCell>
                          <For each={row.values}>
                            {(value, i) => (
                              <TableCell class={`px-6 py-3 text-center ${tint(i())}`}>
                                <Value value={value} />
                              </TableCell>
                            )}
                          </For>
                        </TableRow>
                      )}
                    </For>
                  </>
                )}
              </For>
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
}
