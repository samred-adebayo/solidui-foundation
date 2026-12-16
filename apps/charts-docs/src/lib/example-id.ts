/**
 * The anchor an example gets from its title: "Fill variants" → `example-fill-variants`.
 *
 * Shared by the Example component, which puts it on the page, and the docs
 * index, which lists it under "On this page", so the two cannot disagree. The
 * `example-` prefix keeps it clear of the ids rehype-slug gives a page's own
 * headings, where an example and a section may share a title.
 */
export function exampleId(title: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `example-${slug}`;
}
