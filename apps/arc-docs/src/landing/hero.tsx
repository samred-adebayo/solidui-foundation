/**
 * The landing page's first screen: the claim and one install command on the
 * left, and on the right four cells of components working as they would in an
 * app. Everything in the cells is the library, and all of it is live.
 */
import { Link, useNavigate } from "@tanstack/solid-router";
import BellIcon from "lucide-solid/icons/bell";
import GlobeIcon from "lucide-solid/icons/globe";
import TriangleAlertIcon from "lucide-solid/icons/triangle-alert";
import { createSignal, For, type JSX, Show } from "solid-js";

import { PatternBackground } from "@/components/effects/pattern-background";
import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar";
import { Badge, BadgeDot } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { DatePicker, parseDate } from "@/components/ui/date-picker";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";
import {
  Slider,
  SliderControl,
  SliderLabel,
  SliderThumb,
  SliderValueText,
} from "@/components/ui/slider";
import { Switch, SwitchLabel } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { InstallCommand } from "@/docs/install-command";
import { catalog, catalogByCategory, componentPath } from "@/docs/registry";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <div class="grid *:min-w-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div class="flex flex-col justify-center px-4 py-14 sm:px-6 lg:py-16">
        <h1 class="text-5xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
          Components you copy,
          <span class="mt-1 block font-serif text-[1.18em] leading-[0.95] font-normal tracking-[-0.02em] text-brand italic">
            then own.
          </span>
        </h1>
        <p class="mt-6 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
          {catalog.length} accessible SolidJS components on Ark UI and Tailwind v4. One
          command copies the source into your app, with every part exported and every
          class yours to change.
        </p>
        <InstallCommand name="dialog" class="mt-8 max-w-md" />
        <div class="mt-4 flex flex-wrap gap-2">
          <Button
            size="lg"
            asChild={(p) => (
              <Link to="/docs/installation" {...p()}>
                Get started
              </Link>
            )}
          />
          <Button
            variant="outline"
            size="lg"
            asChild={(p) => (
              <Link to="/components" {...p()}>
                Browse {catalog.length} components
              </Link>
            )}
          />
        </div>
      </div>

      <div class="grid border-t border-dashed border-border *:min-w-0 sm:grid-cols-2 lg:border-t-0 lg:border-l">
        <Cell
          dots
          uses={["card", "field", "input-group", "segment-group", "slider", "switch"]}
          class="border-b border-dashed border-border sm:border-r"
        >
          <MonitorForm />
        </Cell>
        <Cell uses={["command", "kbd"]} class="border-b border-dashed border-border">
          <ComponentSearch />
        </Cell>
        <Cell
          uses={["table", "badge", "avatar", "alert"]}
          class="border-b border-dashed border-border sm:border-r sm:border-b-0"
        >
          <MonitorList />
        </Cell>
        <Cell dots uses={["date-picker"]}>
          <DatePicker
            inline
            selectionMode="range"
            aria-label="Report period"
            defaultValue={[parseDate("2026-12-09"), parseDate("2026-12-15")]}
          />
        </Cell>
      </div>
    </div>
  );
}

/** One cell of the specimen grid, labelled with the components in it. */
function Cell(props: {
  uses: string[];
  dots?: boolean;
  class?: string;
  children: JSX.Element;
}) {
  return (
    <div class={cn("relative flex flex-col px-4 pt-3 pb-7 sm:px-5", props.class)}>
      <Show when={props.dots}>
        <PatternBackground size={14} fade="none" class="text-foreground/10" />
      </Show>
      <p class="relative flex flex-wrap gap-x-2.5 font-mono text-[11px] leading-5 text-muted-foreground">
        <For each={props.uses}>
          {(name) => (
            <Link
              to={componentPath(name)}
              class="underline-offset-4 hover:text-foreground hover:underline"
            >
              {name}
            </Link>
          )}
        </For>
      </p>
      <div class="relative flex w-full grow flex-col items-center justify-center gap-3 pt-4">
        {props.children}
      </div>
    </div>
  );
}

const intervalLabels: Record<string, string> = {
  "30s": "30 seconds",
  "1m": "minute",
  "5m": "5 minutes",
  "15m": "15 minutes",
};

/** A small, real settings form. Submitting it raises a toast. */
export function MonitorForm() {
  const [interval, setInterval] = createSignal<string | null>("1m");
  return (
    <Card class="w-full max-w-sm shadow-[0_1px_0_var(--border),0_20px_40px_-28px_oklch(20%_0.01_80/0.35)]">
      <CardHeader>
        <CardTitle>New monitor</CardTitle>
        <CardDescription>
          Checks your endpoint and alerts you when it goes down.
        </CardDescription>
      </CardHeader>
      <CardContent class="flex flex-col gap-5">
        <Field>
          <FieldLabel>URL</FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <GlobeIcon />
            </InputGroupAddon>
            <InputGroupInput value="api.example.com/health" />
          </InputGroup>
        </Field>
        <div class="flex flex-col gap-1.5">
          <span id="check-every" class="text-sm leading-none font-medium">
            Check every
          </span>
          <SegmentGroup
            aria-labelledby="check-every"
            value={interval()}
            onValueChange={(e) => setInterval(e.value)}
            class="w-full *:data-[slot=segment-group-item]:flex-1"
          >
            <SegmentGroupItem value="30s">30s</SegmentGroupItem>
            <SegmentGroupItem value="1m">1 min</SegmentGroupItem>
            <SegmentGroupItem value="5m">5 min</SegmentGroupItem>
            <SegmentGroupItem value="15m">15 min</SegmentGroupItem>
          </SegmentGroup>
        </div>
        <Slider defaultValue={[3]} min={1} max={10}>
          <div class="flex justify-between">
            <SliderLabel>Failures before alerting</SliderLabel>
            <SliderValueText />
          </div>
          <SliderControl>
            <SliderThumb index={0} />
          </SliderControl>
        </Slider>
        <Switch defaultChecked brand>
          <SwitchLabel>Notify me when it recovers</SwitchLabel>
        </Switch>
      </CardContent>
      <CardFooter class="justify-end gap-2">
        <Button variant="ghost">Cancel</Button>
        <Button
          variant="brand"
          onClick={() =>
            toast.success({
              title: "Monitor created",
              description: `Checking api.example.com every ${intervalLabels[interval() ?? "1m"]}.`,
            })
          }
        >
          <BellIcon />
          Create monitor
        </Button>
      </CardFooter>
    </Card>
  );
}

/** The Command palette over the real catalog: pick a component to open its page. */
function ComponentSearch() {
  const navigate = useNavigate();
  return (
    <Command class="w-full max-w-xs rounded-xl border border-border bg-background shadow-[0_20px_40px_-28px_oklch(20%_0.01_80/0.35)]">
      <CommandInput placeholder="Search components" />
      <CommandList class="max-h-56">
        <CommandEmpty>No component by that name.</CommandEmpty>
        <For each={catalogByCategory}>
          {(group) => (
            <CommandGroup heading={group.label}>
              <For each={group.items}>
                {(item) => (
                  <CommandItem
                    value={item.name}
                    label={item.title}
                    onSelect={() => navigate({ to: componentPath(item.name) })}
                  >
                    {item.title}
                  </CommandItem>
                )}
              </For>
            </CommandGroup>
          )}
        </For>
      </CommandList>
      <p class="flex items-center gap-1.5 border-t border-border px-3 py-2 text-xs text-muted-foreground">
        <Kbd>↑</Kbd>
        <Kbd>↓</Kbd>
        to move,
        <Kbd>↵</Kbd>
        to open
      </p>
    </Command>
  );
}

const monitors = [
  { name: "API Healthcheck", url: "api.example.com/health", up: true },
  { name: "Auth Service", url: "auth.example.com/ping", up: true },
  { name: "Billing API", url: "billing.example.com/v2", up: false },
];

const team = ["AO", "LB", "MT"];

function MonitorList() {
  return (
    <>
      <div class="w-full overflow-hidden rounded-xl border border-border bg-background">
        <div class="flex items-center gap-2 px-3 py-2.5">
          <span class="text-sm font-medium">Monitors</span>
          <Badge variant="secondary">{monitors.length}</Badge>
          <AvatarGroup class="ml-auto -space-x-1">
            <For each={team}>
              {(initials) => (
                // The fallback's fill is translucent, so overlapped avatars need a solid backing.
                <Avatar size="sm" class="bg-background">
                  <AvatarFallback class="text-[10px]">{initials}</AvatarFallback>
                </Avatar>
              )}
            </For>
          </AvatarGroup>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Monitor</TableHead>
              <TableHead class="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <For each={monitors}>
              {(monitor) => (
                <TableRow>
                  <TableCell>
                    <span class="block font-medium">{monitor.name}</span>
                    <span class="block font-mono text-xs text-muted-foreground">
                      {monitor.url}
                    </span>
                  </TableCell>
                  <TableCell class="text-right">
                    <Badge variant={monitor.up ? "success" : "destructive"}>
                      <BadgeDot />
                      {monitor.up ? "Operational" : "Down"}
                    </Badge>
                  </TableCell>
                </TableRow>
              )}
            </For>
          </TableBody>
        </Table>
      </div>
      <Alert variant="destructive">
        <TriangleAlertIcon />
        <AlertTitle>Billing API is down</AlertTitle>
        <AlertDescription>Three checks failed.</AlertDescription>
        <AlertAction>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast.info({ title: "On-call has been paged" })}
          >
            Page on-call
          </Button>
        </AlertAction>
      </Alert>
    </>
  );
}
