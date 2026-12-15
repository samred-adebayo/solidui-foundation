/**
 * What an effect's page needs beyond the catalog entry: its props, a live demo
 * that reads the page's controls, and the code for the demo as it stands.
 * One entry per effect in ./demos.tsx, keyed by the catalog name.
 */
import type { Accessor, JSX } from "solid-js";

export type Value = string | number | boolean;
export type Values = Record<string, Value>;

/** How the page lets a visitor change a prop. */
export type Control =
  | { kind: "select"; options: string[] }
  | { kind: "range"; min: number; max: number; step: number; unit?: string }
  | { kind: "toggle" };

export type PropDoc = {
  name: string;
  /** The type as the source writes it: `"dots" | "grid"`, `number`, `string[]`. */
  type: string;
  /** The default as code: `"dots"`, `24`, `true`. Left out when the prop is required. */
  default?: string;
  description: string;
  /** Set when the page should draw a control for this prop. */
  control?: Control;
  /**
   * Where the control starts, when the demo reads better away from the
   * default. Otherwise it starts at the default.
   */
  initial?: Value;
};

export type EffectDemo = {
  /** What to import from the effect's file, e.g. `["PatternBackground"]`. */
  imports: string[];
  /** Every prop of its own (not the HTML attributes it passes through). */
  props: PropDoc[];
  /**
   * The effect, running. It is drawn inside a `relative` box with a set height
   * and `overflow-hidden`, and must fill it: 280×160 as a tile on the index
   * (`size` is "tile", controls at their starting values) and up to 1100×460
   * on its own page (`size` is "stage").
   */
  demo: (values: Accessor<Values>, size: "tile" | "stage") => JSX.Element;
  /** The JSX for the demo with these values, as a visitor would write it. */
  code: (values: Values) => string;
};

/** The value a control starts at: `initial`, or the default read as a value. */
export function startingValue(prop: PropDoc): Value {
  if (prop.initial !== undefined) return prop.initial;
  const raw = prop.default ?? "";
  if (raw === "true" || raw === "false") return raw === "true";
  if (raw !== "" && !Number.isNaN(Number(raw))) return Number(raw);
  return raw.replace(/^"|"$/g, "");
}

/** Every controlled prop at its starting value. */
export function startingValues(docs: PropDoc[]): Values {
  return Object.fromEntries(
    docs.filter((prop) => prop.control).map((prop) => [prop.name, startingValue(prop)]),
  );
}

/** The default read as a value, to tell whether a prop needs writing out. */
function defaultValue(prop: PropDoc): Value {
  return startingValue({ ...prop, initial: undefined });
}

/**
 * The controlled props as JSX attributes, leaving out any still at its
 * default: ` variant="grid" size={48}`. Starts with a space when not empty.
 */
export function attrs(values: Values, docs: PropDoc[]): string {
  return docs
    .filter((prop) => prop.control && values[prop.name] !== defaultValue(prop))
    .map((prop) => {
      const value = values[prop.name];
      if (value === true) return ` ${prop.name}`;
      if (typeof value === "string") return ` ${prop.name}="${value}"`;
      return ` ${prop.name}={${String(value)}}`;
    })
    .join("");
}
