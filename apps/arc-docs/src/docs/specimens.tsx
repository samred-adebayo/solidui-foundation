/**
 * Component index specimens: one small, static picture per registry component,
 * built from the real component wherever it renders inline.
 *
 * Overlays (dialog, drawer, sheet, popover, hover-card, tooltip, dropdown-menu,
 * toast, and the open list of combobox) are drawn as plain elements carrying
 * the class strings of the component's own content part, so nothing here
 * mounts a portal, a positioner, a focus trap or a scroll lock.
 *
 * Every specimen fits 240 x 120 and renders on the server.
 */
import BellOffIcon from "lucide-solid/icons/bell-off";
import CheckIcon from "lucide-solid/icons/check";
import ChevronDownIcon from "lucide-solid/icons/chevron-down";
import ChevronRightIcon from "lucide-solid/icons/chevron-right";
import CircleAlertIcon from "lucide-solid/icons/circle-alert";
import CircleCheckIcon from "lucide-solid/icons/circle-check";
import CloudUploadIcon from "lucide-solid/icons/cloud-upload";
import FileTextIcon from "lucide-solid/icons/file-text";
import InboxIcon from "lucide-solid/icons/inbox";
import LayoutGridIcon from "lucide-solid/icons/layout-grid";
import ListIcon from "lucide-solid/icons/list";
import MapIcon from "lucide-solid/icons/map";
import Maximize2Icon from "lucide-solid/icons/maximize-2";
import MinusIcon from "lucide-solid/icons/minus";
import PauseIcon from "lucide-solid/icons/pause";
import PencilIcon from "lucide-solid/icons/pencil";
import PinIcon from "lucide-solid/icons/pin";
import PlusIcon from "lucide-solid/icons/plus";
import TrashIcon from "lucide-solid/icons/trash";
import XIcon from "lucide-solid/icons/x";
import { For, Index, type JSX } from "solid-js";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";
import { Badge, BadgeDot } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox, CheckboxLabel } from "@/components/ui/checkbox";
import {
  Clipboard,
  ClipboardControl,
  ClipboardInput,
  ClipboardLabel,
  ClipboardTrigger,
} from "@/components/ui/clipboard";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ColorPickerArea,
  ColorPickerAreaBackground,
  ColorPickerAreaThumb,
  ColorPickerChannelInput,
  ColorPickerChannelSlider,
  ColorPickerChannelSliderThumb,
  ColorPickerChannelSliderTrack,
  ColorPickerControl,
  ColorPickerRoot,
  ColorPickerValuePreview,
  parseColor,
} from "@/components/ui/color-picker";
import {
  Combobox,
  ComboboxControl,
  ComboboxInput,
  ComboboxTrigger,
} from "@/components/ui/combobox";
import {
  Command,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";
import {
  DatePickerContext,
  DatePickerInline,
  DatePickerNextTrigger,
  DatePickerPrevTrigger,
  DatePickerRangeText,
  DatePickerRoot,
  DatePickerTable,
  DatePickerTableBody,
  DatePickerTableCell,
  DatePickerTableCellTrigger,
  DatePickerTableHead,
  DatePickerTableHeader,
  DatePickerTableRow,
  DatePickerView,
  DatePickerViewControl,
  DatePickerViewTrigger,
  parseDate,
} from "@/components/ui/date-picker";
import { DialogFooter, DialogHeader } from "@/components/ui/dialog";
import { DropdownMenuShortcut } from "@/components/ui/dropdown-menu";
import {
  Editable,
  EditableArea,
  EditableControl,
  EditableInput,
  EditableLabel,
  EditablePreview,
} from "@/components/ui/editable";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Fieldset, FieldsetHelperText, FieldsetLegend } from "@/components/ui/fieldset";
import { FileUpload, FileUploadDropzone } from "@/components/ui/file-upload";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { JsonTreeView } from "@/components/ui/json-tree-view";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import {
  createListCollection,
  Listbox,
  ListboxContent,
  ListboxItem,
} from "@/components/ui/listbox";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";
import {
  NumberInput,
  NumberInputControl,
  NumberInputLabel,
} from "@/components/ui/number-input";
import { Pagination } from "@/components/ui/pagination";
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputInput,
  PasswordInputLabel,
  PasswordInputVisibilityTrigger,
} from "@/components/ui/password-input";
import {
  PinInput,
  PinInputControl,
  PinInputHiddenInput,
  PinInputInput,
} from "@/components/ui/pin-input";
import { PopoverHeader } from "@/components/ui/popover";
import {
  Progress,
  ProgressLabel,
  ProgressRange,
  ProgressTrack,
  ProgressValueText,
} from "@/components/ui/progress";
import { QrCode, QrCodeFrame } from "@/components/ui/qr-code";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  RatingGroup,
  RatingGroupControl,
  RatingGroupLabel,
} from "@/components/ui/rating-group";
import { Ring } from "@/components/ui/ring";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";
import {
  Select,
  SelectControl,
  SelectLabel,
  SelectTrigger,
  SelectValueText,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { SheetFooter, SheetHeader } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Slider,
  SliderControl,
  SliderLabel,
  SliderThumb,
  SliderValueText,
} from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Splitter, SplitterPanel, SplitterResizeTrigger } from "@/components/ui/splitter";
import {
  Steps,
  StepsIndicator,
  StepsItem,
  StepsList,
  StepsSeparator,
  StepsTrigger,
} from "@/components/ui/steps";
import { Switch, SwitchLabel } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TagsInput } from "@/components/ui/tags-input";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  createTreeCollection,
  TreeView,
  TreeViewNodes,
  TreeViewTree,
} from "@/components/ui/tree-view";

// ─── Sample data: one fictional uptime monitoring tool across the whole set ───

const monitors = createListCollection({
  items: [
    { label: "API Healthcheck", value: "api" },
    { label: "Auth Service", value: "auth" },
    { label: "Billing API", value: "billing" },
  ],
});

const intervals = createListCollection({
  items: [
    { label: "Every 30 seconds", value: "30s" },
    { label: "Every minute", value: "1m" },
    { label: "Every 5 minutes", value: "5m" },
  ],
});

const statuses = [
  { monitor: "API Healthcheck", status: "Operational", variant: "success" },
  { monitor: "Auth Service", status: "Degraded", variant: "warning" },
  { monitor: "Billing API", status: "Down", variant: "destructive" },
] as const;

const regions = ["Frankfurt", "Virginia", "Singapore", "Sydney", "São Paulo", "Tokyo"];

interface MonitorNode {
  id: string;
  name: string;
  children?: MonitorNode[];
}

const environments = createTreeCollection<MonitorNode>({
  nodeToValue: (node) => node.id,
  nodeToString: (node) => node.name,
  rootNode: {
    id: "ROOT",
    name: "",
    children: [
      {
        id: "production",
        name: "Production",
        children: [
          { id: "production/api", name: "API Healthcheck" },
          { id: "production/auth", name: "Auth Service" },
        ],
      },
      {
        id: "staging",
        name: "Staging",
        children: [{ id: "staging/billing", name: "Billing API" }],
      },
    ],
  },
});

// ─── Class strings shared by the static overlay miniatures ───────────────────

/** The row of a DropdownMenuItem, without its interaction states. */
const menuItem =
  "relative flex cursor-default items-center gap-2 rounded-md px-2 py-1.5 select-none [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4";

/** The row of a ComboboxItem, without its interaction states. */
const comboboxItem =
  "relative flex cursor-default items-center rounded-md px-2 py-1.5 select-none";

/** The close icon button drawn in the corner of dialog and sheet surfaces. */
const closeIcon =
  "absolute flex items-center justify-center rounded-md text-muted-foreground";

/** A dimmed page behind a drawer or sheet surface. */
const backdrop =
  "relative flex h-28 w-56 overflow-hidden rounded-lg border border-border bg-foreground/10";

/** One small, static specimen per component, keyed by registry name. Rendered inside an inert tile in the component index. */
export const specimens: Record<string, () => JSX.Element> = {
  accordion: () => (
    <Accordion
      defaultValue={["interval"]}
      class="w-56 rounded-lg border border-border px-3"
    >
      <AccordionItem value="interval">
        <AccordionTrigger>Check interval</AccordionTrigger>
        <AccordionContent class="text-muted-foreground">
          Every 30s from 3 regions.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="alerts">
        <AccordionTrigger>Alert rules</AccordionTrigger>
        <AccordionContent class="text-muted-foreground">
          Notify after 2 failed checks.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),

  alert: () => (
    <Alert variant="destructive" class="w-60 px-3 py-2.5">
      <CircleAlertIcon />
      <AlertTitle>Billing API is down</AlertTitle>
      <AlertDescription>Failing from 3 regions.</AlertDescription>
    </Alert>
  ),

  attachment: () => (
    <Attachment class="max-w-60">
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>incident-report.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove incident-report.pdf">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  ),

  avatar: () => (
    <div class="flex items-center gap-4">
      <Avatar size="lg">
        <AvatarFallback>AO</AvatarFallback>
        <AvatarBadge class="bg-success" />
      </Avatar>
      <AvatarGroup class="-space-x-1.5">
        <Avatar class="bg-background">
          <AvatarFallback class="text-xs">AO</AvatarFallback>
        </Avatar>
        <Avatar class="bg-background">
          <AvatarFallback class="text-xs">LB</AvatarFallback>
        </Avatar>
        <AvatarGroupCount class="text-xs">+3</AvatarGroupCount>
      </AvatarGroup>
    </div>
  ),

  badge: () => (
    <div class="flex max-w-60 flex-wrap items-center justify-center gap-1.5">
      <Badge variant="success">
        <BadgeDot />
        Operational
      </Badge>
      <Badge variant="warning">Degraded</Badge>
      <Badge variant="destructive">Down</Badge>
    </div>
  ),

  breadcrumb: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild={(p) => <span {...p()} />}>Monitors</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Billing API</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),

  bubble: () => (
    <BubbleGroup class="w-56">
      <Bubble variant="secondary">
        <BubbleContent>Is Billing API down?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Checking now.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),

  button: () => (
    <div class="flex items-center gap-2">
      <Button size="sm">
        <PlusIcon />
        Add monitor
      </Button>
      <Button size="sm" variant="outline">
        Pause
      </Button>
    </div>
  ),

  "button-group": () => (
    <ButtonGroup variant="outline" size="sm">
      <Button>Edit</Button>
      <Button>Pause</Button>
      <Button size="icon-sm" aria-label="More actions">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  ),

  card: () => (
    <Card size="sm" class="w-56">
      <CardHeader>
        <CardTitle>API Healthcheck</CardTitle>
        <CardDescription class="text-xs">api.example.com/health</CardDescription>
      </CardHeader>
      <CardContent class="flex items-center justify-between">
        <Badge variant="success">
          <BadgeDot />
          Operational
        </Badge>
        <span class="text-xs text-muted-foreground tabular-nums">99.98%</span>
      </CardContent>
    </Card>
  ),

  checkbox: () => (
    <div class="flex flex-col gap-2.5">
      <Checkbox defaultChecked>
        <CheckboxLabel>Notify on downtime</CheckboxLabel>
      </Checkbox>
      <Checkbox>
        <CheckboxLabel>Notify on recovery</CheckboxLabel>
      </Checkbox>
    </div>
  ),

  clipboard: () => (
    <Clipboard value="api.example.com/health" class="w-56">
      <ClipboardLabel>Endpoint</ClipboardLabel>
      <ClipboardControl>
        <ClipboardInput />
        <ClipboardTrigger />
      </ClipboardControl>
    </Clipboard>
  ),

  collapsible: () => (
    <Collapsible defaultOpen class="w-52 gap-2">
      <CollapsibleTrigger class="flex w-full items-center justify-between rounded-md border border-border px-3 py-1.5 text-sm font-medium">
        Regions
        <CollapsibleIndicator>
          <ChevronRightIcon class="size-4" />
        </CollapsibleIndicator>
      </CollapsibleTrigger>
      <CollapsibleContent class="flex flex-col gap-1 px-3 text-muted-foreground">
        <span>Frankfurt</span>
        <span>Virginia</span>
        <span>Singapore</span>
      </CollapsibleContent>
    </Collapsible>
  ),

  "color-picker": () => (
    <ColorPickerRoot inline defaultValue={parseColor("#eb5e41")} class="w-56">
      <ColorPickerArea class="h-14">
        <ColorPickerAreaBackground />
        <ColorPickerAreaThumb />
      </ColorPickerArea>
      <ColorPickerChannelSlider channel="hue">
        <ColorPickerChannelSliderTrack />
        <ColorPickerChannelSliderThumb />
      </ColorPickerChannelSlider>
      <ColorPickerControl>
        <ColorPickerChannelInput channel="hex" class="h-8 flex-1" />
        <div class="relative size-8 shrink-0 overflow-hidden rounded-md border border-border">
          <ColorPickerValuePreview />
        </div>
      </ColorPickerControl>
    </ColorPickerRoot>
  ),

  combobox: () => (
    <Combobox
      collection={monitors}
      defaultInputValue="api"
      class="flex w-52 flex-col gap-1"
    >
      <ComboboxControl>
        <ComboboxInput />
        <ComboboxTrigger />
      </ComboboxControl>
      <div class="rounded-lg border border-border bg-popover p-1 text-sm shadow-md">
        <div class={`${comboboxItem} bg-muted`}>
          API Healthcheck
          <CheckIcon class="ml-auto size-3.5 text-muted-foreground" />
        </div>
        <div class={comboboxItem}>Billing API</div>
      </div>
    </Combobox>
  ),

  command: () => (
    <Command class="w-56 border border-border">
      <CommandInput placeholder="Search monitors..." class="h-9" />
      <CommandList>
        <CommandItem value="add" label="Add monitor" class="bg-muted">
          <PlusIcon />
          Add monitor
          <CommandShortcut>⌘N</CommandShortcut>
        </CommandItem>
        <CommandItem value="pause" label="Pause checks">
          <PauseIcon />
          Pause checks
          <CommandShortcut>⌘P</CommandShortcut>
        </CommandItem>
      </CommandList>
    </Command>
  ),

  "date-picker": () => (
    <DatePickerRoot inline defaultValue={[parseDate("2026-03-12")]} class="w-56">
      <DatePickerInline class="p-1.5">
        <DatePickerView view="day" class="gap-1">
          <DatePickerViewControl>
            <DatePickerPrevTrigger />
            <DatePickerViewTrigger>
              <DatePickerRangeText />
            </DatePickerViewTrigger>
            <DatePickerNextTrigger />
          </DatePickerViewControl>
          <DatePickerContext>
            {(api) => (
              <DatePickerTable>
                <DatePickerTableHead>
                  <DatePickerTableRow>
                    <Index each={api().weekDays}>
                      {(weekDay) => (
                        <DatePickerTableHeader class="h-5 w-7">
                          {weekDay().short}
                        </DatePickerTableHeader>
                      )}
                    </Index>
                  </DatePickerTableRow>
                </DatePickerTableHead>
                <DatePickerTableBody>
                  <Index each={api().weeks.slice(1, 3)}>
                    {(week) => (
                      <DatePickerTableRow>
                        <Index each={week()}>
                          {(day) => (
                            <DatePickerTableCell value={day()}>
                              <DatePickerTableCellTrigger class="h-6 w-7 text-xs">
                                {day().day}
                              </DatePickerTableCellTrigger>
                            </DatePickerTableCell>
                          )}
                        </Index>
                      </DatePickerTableRow>
                    )}
                  </Index>
                </DatePickerTableBody>
              </DatePickerTable>
            )}
          </DatePickerContext>
        </DatePickerView>
      </DatePickerInline>
    </DatePickerRoot>
  ),

  dialog: () => (
    <div class="relative grid w-56 gap-3 rounded-xl bg-popover p-3 text-sm text-foreground ring-1 ring-border">
      <DialogHeader class="gap-1.5">
        <div class="text-base leading-none font-medium">Delete monitor?</div>
        <div class="text-sm text-muted-foreground">Check history will be lost.</div>
      </DialogHeader>
      <DialogFooter class="-mx-3 -mb-3 flex-row justify-end p-2">
        <Button size="xs" variant="outline">
          Cancel
        </Button>
        <Button size="xs" variant="destructive">
          Delete
        </Button>
      </DialogFooter>
      <span class={`${closeIcon} top-1.5 right-1.5 size-6`}>
        <XIcon class="size-3.5" />
      </span>
    </div>
  ),

  drawer: () => (
    <div class={`${backdrop} items-end`}>
      <div class="relative flex w-full flex-col rounded-t-xl border-t border-border bg-popover text-sm text-foreground shadow-lg">
        <div class="flex h-6 w-full shrink-0 items-center justify-center">
          <div class="h-1.5 w-12 rounded-full bg-foreground/15" />
        </div>
        <div class="flex flex-col gap-1.5 px-3 pb-3 text-center">
          <div class="text-base leading-none font-medium">Incident details</div>
          <div class="text-sm text-muted-foreground">Billing API, down 4 minutes</div>
        </div>
      </div>
    </div>
  ),

  "dropdown-menu": () => (
    <div class="w-44 overflow-hidden rounded-lg border border-border bg-popover p-1 text-sm text-popover-foreground shadow-md">
      <div class={`${menuItem} bg-muted`}>
        <PencilIcon />
        Edit monitor
        <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
      </div>
      <div class={menuItem}>
        <PauseIcon />
        Pause checks
      </div>
      <div class="-mx-1 my-1 h-px bg-border" />
      <div class={`${menuItem} text-destructive [&_svg]:text-destructive`}>
        <TrashIcon />
        Delete
      </div>
    </div>
  ),

  editable: () => (
    <Editable defaultValue="API Healthcheck" class="w-52">
      <EditableLabel>Monitor name</EditableLabel>
      <div class="flex items-center gap-2">
        <EditableArea class="flex-1">
          <EditableInput />
          <EditablePreview />
        </EditableArea>
        <EditableControl />
      </div>
    </Editable>
  ),

  empty: () => (
    <Empty variant="outline" class="w-56 gap-2 p-3">
      <EmptyHeader class="gap-1">
        <EmptyMedia variant="icon" class="mb-1 size-8 [&_svg]:size-4">
          <InboxIcon />
        </EmptyMedia>
        <EmptyTitle class="text-sm">No incidents</EmptyTitle>
        <EmptyDescription class="text-xs">All monitors are operational.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),

  field: () => (
    <Field class="w-56">
      <FieldLabel>Monitor name</FieldLabel>
      <Input class="h-8" value="API Healthcheck" readOnly />
      <FieldDescription>Shown on your status page.</FieldDescription>
    </Field>
  ),

  fieldset: () => (
    <Fieldset class="w-56 gap-2">
      <FieldsetLegend class="mb-0 text-sm">Request</FieldsetLegend>
      <FieldsetHelperText class="text-xs">How each check is sent.</FieldsetHelperText>
      <div class="grid grid-cols-2 gap-2">
        <Field class="gap-1">
          <FieldLabel class="text-xs">Timeout</FieldLabel>
          <Input class="h-8" value="30s" readOnly />
        </Field>
        <Field class="gap-1">
          <FieldLabel class="text-xs">Retries</FieldLabel>
          <Input class="h-8" value="3" readOnly />
        </Field>
      </div>
    </Fieldset>
  ),

  "file-upload": () => (
    <FileUpload class="w-56">
      <FileUploadDropzone class="gap-1 px-4 py-4">
        <CloudUploadIcon class="size-5 text-muted-foreground" />
        <p class="text-sm font-medium">Drop files here</p>
        <p class="text-xs text-muted-foreground">or click to browse</p>
      </FileUploadDropzone>
    </FileUpload>
  ),

  "floating-panel": () => (
    <div class="w-56 rounded-lg bg-popover text-sm text-popover-foreground shadow-lg ring-1 ring-border">
      <div class="flex h-9 items-center gap-2 rounded-t-lg border-b border-border bg-muted/50 px-3 text-muted-foreground">
        <span class="mr-auto font-medium text-foreground">Incident notes</span>
        <MinusIcon class="size-3.5" />
        <Maximize2Icon class="size-3.5" />
        <XIcon class="size-3.5" />
      </div>
      <p class="p-3 text-muted-foreground">Checkout timed out at 14:02.</p>
    </div>
  ),

  "hover-card": () => (
    <div class="flex flex-col items-center gap-1.5">
      <span class="text-sm font-medium text-brand underline underline-offset-4">
        Ada Okafor
      </span>
      <div class="flex w-52 items-center gap-3 rounded-lg border border-border bg-popover p-3 text-sm text-popover-foreground shadow-md">
        <Avatar size="lg">
          <AvatarFallback>AO</AvatarFallback>
        </Avatar>
        <div class="flex min-w-0 flex-col gap-0.5">
          <span class="font-medium">Ada Okafor</span>
          <span class="text-xs text-muted-foreground">On call until Friday</span>
        </div>
      </div>
    </div>
  ),

  input: () => <Input class="w-52" value="api.example.com/health" readOnly />,

  "input-group": () => (
    <InputGroup class="w-56">
      <InputGroupAddon>https://</InputGroupAddon>
      <InputGroupInput value="api.example.com" readOnly />
    </InputGroup>
  ),

  "json-tree-view": () => (
    <JsonTreeView
      data={{ monitor: "api", up: true, ms: 182 }}
      defaultExpandedDepth={1}
      aria-label="Check result"
      class="w-56 text-xs"
    />
  ),

  kbd: () => (
    <div class="flex items-center gap-4">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
    </div>
  ),

  listbox: () => (
    <Listbox collection={monitors} defaultValue={["auth"]} class="w-52">
      <ListboxContent>
        <For each={monitors.items}>
          {(item) => <ListboxItem item={item}>{item.label}</ListboxItem>}
        </For>
      </ListboxContent>
    </Listbox>
  ),

  marker: () => (
    <div class="flex w-56 flex-col gap-2.5">
      <Marker variant="separator">
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <CircleAlertIcon />
        </MarkerIcon>
        <MarkerContent>Billing API went down</MarkerContent>
      </Marker>
      <Marker>
        <MarkerIcon>
          <CheckIcon />
        </MarkerIcon>
        <MarkerContent>Ada resolved the incident</MarkerContent>
      </Marker>
    </div>
  ),

  message: () => (
    <Message class="w-56">
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>AO</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent class="gap-1.5">
        <MessageHeader>Ada Okafor</MessageHeader>
        <Bubble variant="secondary">
          <BubbleContent>Auth Service is back up.</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  ),

  "number-input": () => (
    <NumberInput defaultValue="30" min={5} max={300} class="w-40">
      <NumberInputLabel>Timeout (seconds)</NumberInputLabel>
      <NumberInputControl />
    </NumberInput>
  ),

  pagination: () => <Pagination size="sm" count={50} pageSize={10} defaultPage={2} />,

  "password-input": () => (
    <PasswordInput class="w-52">
      <PasswordInputLabel>API key</PasswordInputLabel>
      <PasswordInputControl>
        <PasswordInputInput value="sk_live_51H8xQ2" readOnly />
        <PasswordInputVisibilityTrigger />
      </PasswordInputControl>
    </PasswordInput>
  ),

  "pin-input": () => (
    <PinInput defaultValue={["4", "8", "1", ""]}>
      <PinInputControl>
        <For each={[0, 1, 2, 3]}>{(index) => <PinInputInput index={index} />}</For>
      </PinInputControl>
      <PinInputHiddenInput />
    </PinInput>
  ),

  popover: () => (
    <div class="flex flex-col items-center gap-1.5">
      <Button size="sm" variant="outline">
        Interval
      </Button>
      <div class="w-52 rounded-lg border border-border bg-popover p-3 text-sm text-popover-foreground shadow-md">
        <PopoverHeader>
          <div class="leading-none font-medium">Check interval</div>
          <div class="text-muted-foreground">Ping every 30 seconds.</div>
        </PopoverHeader>
      </div>
    </div>
  ),

  progress: () => (
    <Progress defaultValue={64} class="w-52">
      <ProgressLabel>Running checks</ProgressLabel>
      <ProgressValueText />
      <ProgressTrack>
        <ProgressRange />
      </ProgressTrack>
    </Progress>
  ),

  "qr-code": () => (
    <QrCode value="https://status.example.com">
      <QrCodeFrame class="size-24" />
    </QrCode>
  ),

  "radio-group": () => (
    <RadioGroup defaultValue="1m" class="gap-2.5">
      <RadioGroupItem value="30s">Every 30 seconds</RadioGroupItem>
      <RadioGroupItem value="1m">Every minute</RadioGroupItem>
      <RadioGroupItem value="5m">Every 5 minutes</RadioGroupItem>
    </RadioGroup>
  ),

  "rating-group": () => (
    <RatingGroup defaultValue={4}>
      <RatingGroupLabel>Incident response</RatingGroupLabel>
      <RatingGroupControl />
    </RatingGroup>
  ),

  ring: () => <Ring defaultValue={72} size={72} stroke={7} tone="success" label />,

  "scroll-area": () => (
    <ScrollArea class="h-28 w-44 rounded-md border border-border **:data-[slot=scroll-area-scrollbar]:opacity-100">
      <div class="px-3 py-1 text-sm">
        <For each={regions}>
          {(region) => (
            <div class="border-b border-border py-1.5 last:border-b-0">{region}</div>
          )}
        </For>
      </div>
    </ScrollArea>
  ),

  "segment-group": () => (
    <SegmentGroup defaultValue="24h">
      <SegmentGroupItem value="1h">1h</SegmentGroupItem>
      <SegmentGroupItem value="24h">24h</SegmentGroupItem>
      <SegmentGroupItem value="7d">7d</SegmentGroupItem>
      <SegmentGroupItem value="30d">30d</SegmentGroupItem>
    </SegmentGroup>
  ),

  select: () => (
    <Select collection={intervals} defaultValue={["30s"]} class="flex w-52 flex-col">
      <SelectLabel>Check interval</SelectLabel>
      <SelectControl clearTrigger={false}>
        <SelectTrigger>
          <SelectValueText placeholder="Pick one" />
        </SelectTrigger>
      </SelectControl>
    </Select>
  ),

  separator: () => (
    <div class="w-52 text-sm">
      <div class="font-medium">API Healthcheck</div>
      <div class="text-muted-foreground">api.example.com/health</div>
      <Separator class="my-2.5" />
      <div class="flex h-5 items-center gap-3 text-muted-foreground">
        <span>Checks</span>
        <Separator orientation="vertical" />
        <span>Alerts</span>
        <Separator orientation="vertical" />
        <span>Logs</span>
      </div>
    </div>
  ),

  sheet: () => (
    <div class={`${backdrop} justify-end`}>
      <div class="relative flex h-full w-36 flex-col border-l border-border bg-popover text-foreground shadow-lg">
        <SheetHeader class="gap-1 p-2.5">
          <div class="text-sm leading-none font-medium">Edit monitor</div>
          <div class="text-xs text-muted-foreground">API Healthcheck</div>
        </SheetHeader>
        <SheetFooter class="flex-row justify-end p-2">
          <Button size="xs">Save</Button>
        </SheetFooter>
        <span class={`${closeIcon} top-1.5 right-1.5 size-6`}>
          <XIcon class="size-3.5" />
        </span>
      </div>
    </div>
  ),

  skeleton: () => (
    <div class="flex w-52 items-center gap-3">
      <Skeleton class="size-10 rounded-full" />
      <div class="flex flex-1 flex-col gap-2">
        <Skeleton class="h-3.5 w-3/4" />
        <Skeleton class="h-3.5 w-1/2" />
      </div>
    </div>
  ),

  slider: () => (
    <div class="w-52">
      <Slider defaultValue={[60]}>
        <div class="flex items-center justify-between">
          <SliderLabel>Alert threshold</SliderLabel>
          <SliderValueText />
        </div>
        <SliderControl>
          <SliderThumb index={0} />
        </SliderControl>
      </Slider>
    </div>
  ),

  spinner: () => (
    <div class="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner class="size-5" />
      Checking endpoint
    </div>
  ),

  splitter: () => (
    <div class="h-24 w-56 rounded-lg border border-border text-xs text-muted-foreground">
      <Splitter panels={[{ id: "list" }, { id: "detail" }]} defaultSize={[40, 60]}>
        <SplitterPanel id="list" class="flex items-center justify-center">
          Monitors
        </SplitterPanel>
        <SplitterResizeTrigger id="list:detail" withHandle />
        <SplitterPanel id="detail" class="flex items-center justify-center">
          Details
        </SplitterPanel>
      </Splitter>
    </div>
  ),

  steps: () => (
    <Steps count={3} defaultStep={1} class="w-52 gap-2">
      <StepsList>
        <For each={[0, 1, 2]}>
          {(index) => (
            <StepsItem index={index}>
              <StepsTrigger>
                <StepsIndicator index={index} />
              </StepsTrigger>
              <StepsSeparator />
            </StepsItem>
          )}
        </For>
      </StepsList>
      <div class="flex justify-between text-xs text-muted-foreground">
        <span>Endpoint</span>
        <span>Alerts</span>
        <span>Review</span>
      </div>
    </Steps>
  ),

  switch: () => (
    <div class="flex flex-col gap-2.5">
      <Switch defaultChecked>
        <SwitchLabel>Email alerts</SwitchLabel>
      </Switch>
      <Switch>
        <SwitchLabel>Weekly report</SwitchLabel>
      </Switch>
    </div>
  ),

  table: () => (
    <div class="w-60 overflow-hidden rounded-lg border border-border">
      <Table class="text-xs [&_td]:py-1.5 [&_th]:py-1.5">
        <TableHeader>
          <TableRow>
            <TableHead>Monitor</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <For each={statuses}>
            {(row) => (
              <TableRow>
                <TableCell class="font-medium">{row.monitor}</TableCell>
                <TableCell>
                  <span class="inline-flex items-center gap-1.5">
                    <BadgeDot variant={row.variant} />
                    {row.status}
                  </span>
                </TableCell>
              </TableRow>
            )}
          </For>
        </TableBody>
      </Table>
    </div>
  ),

  tabs: () => (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="checks">Checks</TabsTrigger>
        <TabsTrigger value="logs">Logs</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" class="px-1 text-xs text-muted-foreground">
        Last checked 30 seconds ago.
      </TabsContent>
    </Tabs>
  ),

  "tags-input": () => (
    <TagsInput
      defaultValue={["production", "api"]}
      placeholder="Add a tag"
      class="w-56"
    />
  ),

  toast: () => (
    <div class="relative flex w-60 items-start gap-3 rounded-lg border border-border bg-popover p-3 text-sm text-foreground shadow-md">
      <CircleCheckIcon class="size-4 shrink-0 text-success" />
      <div class="flex min-w-0 flex-1 flex-col gap-0.5">
        <div class="text-sm leading-tight font-medium">Monitor created</div>
        <div class="text-sm leading-snug text-muted-foreground">
          Checking every 30 seconds.
        </div>
      </div>
      <span class="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground">
        <XIcon class="size-3.5" />
      </span>
    </div>
  ),

  toggle: () => (
    <div class="flex items-center gap-2">
      <Toggle variant="outline" size="sm" defaultPressed>
        <BellOffIcon />
        Muted
      </Toggle>
      <Toggle variant="outline" size="sm">
        <PinIcon />
        Pin
      </Toggle>
    </div>
  ),

  "toggle-group": () => (
    <ToggleGroup variant="outline" defaultValue={["list"]}>
      <ToggleGroupItem value="list" aria-label="List view">
        <ListIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="grid" aria-label="Grid view">
        <LayoutGridIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="map" aria-label="Map view">
        <MapIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),

  tooltip: () => (
    <div class="flex flex-col items-center gap-1.5">
      <div
        data-slot="tooltip-content"
        class="flex items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1.5 text-xs text-popover shadow-md"
      >
        Pause checks
        <Kbd>P</Kbd>
      </div>
      <Button size="icon" variant="outline" aria-label="Pause checks">
        <PauseIcon />
      </Button>
    </div>
  ),

  "tree-view": () => (
    <TreeView
      collection={environments}
      defaultExpandedValue={["production"]}
      class="w-52 text-xs"
    >
      <TreeViewTree>
        <TreeViewNodes />
      </TreeViewTree>
    </TreeView>
  ),
};
