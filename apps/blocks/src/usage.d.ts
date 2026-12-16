/** Provided by plugins/usage.ts, which exports the same shape as `Uses`. */
declare module "virtual:usage" {
  /** What each effect, block and page imports, keyed by its registry name. */
  export const USES: Record<
    string,
    { ui: string[]; effects: string[]; blocks: string[]; charts: string[] }
  >;
}
