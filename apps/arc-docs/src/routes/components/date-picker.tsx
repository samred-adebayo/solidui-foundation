import type { DateValue } from "@ark-ui/solid/date-picker";
import { createFileRoute } from "@tanstack/solid-router";
import { createSignal } from "solid-js";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DatePicker,
  DatePickerAllViews,
  DatePickerClearTrigger,
  DatePickerContext,
  DatePickerControl,
  DatePickerDayView,
  DatePickerInline,
  DatePickerInput,
  DatePickerLabel,
  DatePickerContent,
  DatePickerPresetTrigger,
  DatePickerRoot,
  DatePickerTrigger,
  parseDate,
} from "@/components/ui/date-picker";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/date-picker")({
  component: RouteComponent,
});

// Disable weekends for the "unavailable" example.
const isWeekend = (date: DateValue) => {
  const day = date.toDate("UTC").getDay();
  return day === 0 || day === 6;
};

function RouteComponent() {
  // Controlled example
  const [value, setValue] = createSignal<DateValue[]>([parseDate("2025-12-15")]);
  // Form submission demo
  const [submitted, setSubmitted] = createSignal<string | null>(null);

  return (
    <PreviewPage name="date-picker">
      {/* ─── Basic ────────────────────────────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Basic"
        description="One-liner. Single date, typed input + calendar popover."
      >
        <DatePicker label="Pick a date" placeholder="mm/dd/yyyy" />
      </Example>

      {/* ─── With default value ─────────────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Default value"
        description="Pre-fill with parseDate(). Useful for forms where you have an existing record."
      >
        <DatePicker label="Created on" defaultValue={[parseDate("2025-12-15")]} />
      </Example>

      {/* ─── Controlled ─────────────────────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Controlled"
        description="Drive the value from a signal — the same pattern you'd use with TanStack Form."
      >
        <div class="flex flex-col gap-3">
          <DatePicker
            label="Controlled"
            value={value()}
            onValueChange={(d) => setValue(d.value)}
            showClear
          />
          <div class="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setValue([parseDate("2026-01-01")])}
            >
              Jump to Jan 1
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setValue([])}>
              Clear from outside
            </Button>
          </div>
          <p class="text-xs text-muted-foreground">
            Current value:{" "}
            <code class="rounded bg-muted px-1.5 py-0.5">
              {value()[0]?.toString() ?? "—"}
            </code>
          </p>
        </div>
      </Example>

      {/* ─── Range ──────────────────────────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Range"
        description="selectionMode='range' renders two inputs and a single calendar that paints the range."
      >
        <DatePicker label="Date range" selectionMode="range" placeholder="mm/dd/yyyy" />
      </Example>

      {/* ─── Min / Max ──────────────────────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Min and max"
        description="Restrict the calendar to a window. Dates outside are unselectable."
      >
        <DatePicker
          label="Pick a date in Dec 2025"
          min={parseDate("2025-12-01")}
          max={parseDate("2025-12-31")}
          defaultValue={[parseDate("2025-12-15")]}
        />
      </Example>

      {/* ─── Unavailable dates ──────────────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Unavailable dates"
        description="Pass isDateUnavailable to gray out specific days. Weekends here."
      >
        <DatePicker label="Weekdays only" isDateUnavailable={isWeekend} />
      </Example>

      {/* ─── Presets (compound) ─────────────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Presets (range)"
        description="Drops to compound parts because the convenience wrapper doesn't render preset triggers."
      >
        <DatePickerRoot selectionMode="range">
          <DatePickerLabel>Date range</DatePickerLabel>
          <DatePickerControl>
            <DatePickerInput index={0} />
            <DatePickerInput index={1} />
            <DatePickerTrigger />
            <DatePickerClearTrigger>Clear</DatePickerClearTrigger>
          </DatePickerControl>
          <div class="flex flex-wrap gap-1.5">
            <DatePickerPresetTrigger value="last7Days">
              Last 7 days
            </DatePickerPresetTrigger>
            <DatePickerPresetTrigger value="last14Days">
              Last 14 days
            </DatePickerPresetTrigger>
            <DatePickerPresetTrigger value="last30Days">
              Last 30 days
            </DatePickerPresetTrigger>
            <DatePickerPresetTrigger value="thisMonth">
              This month
            </DatePickerPresetTrigger>
            <DatePickerPresetTrigger value="lastMonth">
              Last month
            </DatePickerPresetTrigger>
          </div>
          <DatePickerContent>
            <DatePickerAllViews />
          </DatePickerContent>
        </DatePickerRoot>
      </Example>

      {/* ─── Inline ─────────────────────────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Inline"
        description="Skip the popover — render the calendar directly. Good for dashboards / filter sidebars."
      >
        <DatePicker inline defaultValue={[parseDate("2025-12-15")]} />
      </Example>

      {/* ─── Month picker ───────────────────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Month picker"
        description="defaultView='month' + minView='month' restricts the picker to month/year only."
      >
        <DatePicker
          label="Billing month"
          placeholder="mm/yyyy"
          defaultView="month"
          minView="month"
        />
      </Example>

      {/* ─── Custom trigger via Context ────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Custom trigger (no input)"
        description="Skip DatePickerInput and use DatePickerContext to render the value inside the trigger. shadcn-style."
      >
        <DatePickerRoot>
          <DatePickerControl>
            <DatePickerTrigger class="w-64 justify-between gap-2 px-3 text-sm">
              <DatePickerContext>
                {(api) => (
                  <span class="text-foreground">
                    {api().valueAsString[0] || (
                      <span class="text-muted-foreground">Pick a date</span>
                    )}
                  </span>
                )}
              </DatePickerContext>
            </DatePickerTrigger>
          </DatePickerControl>
          <DatePickerContent>
            <DatePickerDayView />
          </DatePickerContent>
        </DatePickerRoot>
      </Example>

      {/* ─── In a card layout ───────────────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="In a card"
        description="A panel that filters monitors by the date they were created."
      >
        <Card class="w-80 gap-4 p-4">
          <div class="flex flex-col gap-1">
            <p class="text-sm font-medium">Filter monitors</p>
            <p class="text-xs text-muted-foreground">
              Show monitors created in this range.
            </p>
          </div>
          <DatePicker
            selectionMode="range"
            defaultValue={[parseDate("2025-12-01"), parseDate("2025-12-15")]}
            showClear
          />
          <Button size="sm" class="self-start">
            Apply filter
          </Button>
        </Card>
      </Example>

      {/* ─── Native form integration ────────────────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Native form"
        description="Pass name= and Ark submits the value as a form field. No glue code."
      >
        <form
          class="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const appointment = new FormData(e.currentTarget).get("appointment");
            setSubmitted(typeof appointment === "string" ? appointment : "(none)");
          }}
        >
          <DatePicker
            label="Appointment date"
            name="appointment"
            isDateUnavailable={isWeekend}
          />
          <Button type="submit" size="sm" class="self-start">
            Submit
          </Button>
          {submitted() !== null && (
            <p class="text-xs text-muted-foreground">
              Submitted: <code class="rounded bg-muted px-1.5 py-0.5">{submitted()}</code>
            </p>
          )}
        </form>
      </Example>

      {/* ─── Inline compound (just the calendar) ────────────────────── */}
      <Example
        class="flex flex-wrap items-start gap-4"
        title="Inline — day view only"
        description="If you don't want the year/month drill-down, render just DatePickerDayView."
      >
        <DatePickerRoot inline>
          <DatePickerInline>
            <DatePickerDayView />
          </DatePickerInline>
        </DatePickerRoot>
      </Example>
    </PreviewPage>
  );
}
