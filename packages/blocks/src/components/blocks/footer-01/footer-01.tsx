/**
 * Footer 01 — a link directory: the brand and a newsletter signup on the left,
 * four link columns on the right, and a bottom bar with the copyright, a live
 * status line and social links.
 *
 * Edit COLUMNS for the directory and SOCIALS for the profiles (text links;
 * swap in your own brand icons). The brand is props, so a page can reuse the
 * footer under its own name: `name`, `logo` and `tagline`, defaulting to the
 * made-up product Relay. The form only prevents its default submit; wire it to
 * your newsletter provider.
 */
import { For, type JSX } from "solid-js";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const COLUMNS = [
  {
    title: "Product",
    links: ["Analytics", "Automations", "Integrations", "Pricing", "Changelog"],
  },
  { title: "Company", links: ["About", "Customers", "Careers", "Press"] },
  { title: "Resources", links: ["Docs", "Guides", "API reference", "Status", "Support"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "DPA"] },
];

const SOCIALS = ["GitHub", "X", "LinkedIn", "YouTube"];

const slug = (text: string) => `#${text.toLowerCase().replace(/\s+/g, "-")}`;

function RelayMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      class="size-6 text-brand"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2 22 7v10l-10 5L2 17V7Z" opacity="0.25" />
      <path d="M12 2 22 7l-10 5L2 7Z" />
    </svg>
  );
}

export type Footer01Props = {
  /** Product or company name, shown by the logo and in the copyright line. */
  name?: string;
  /** The mark beside the name. */
  logo?: JSX.Element;
  /** One line under the brand. */
  tagline?: string;
};

export function Footer01(props: Footer01Props) {
  const name = () => props.name ?? "Relay";
  return (
    <footer class="border-t border-border bg-background">
      <div class="mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <a
            href="#top"
            class="flex items-center gap-2 font-semibold tracking-tight text-foreground"
          >
            {props.logo ?? <RelayMark />}
            {name()}
          </a>
          <p class="mt-4 max-w-xs text-sm text-muted-foreground">
            {props.tagline ??
              "The backend for product teams who would rather be shipping."}
          </p>
          <form
            class="mt-6 flex max-w-sm gap-2"
            onSubmit={(event) => event.preventDefault()}
          >
            <label for="footer-01-email" class="sr-only">
              Email address
            </label>
            <Input
              id="footer-01-email"
              type="email"
              required
              placeholder="you@company.com"
            />
            <Button type="submit" variant="default">
              Subscribe
            </Button>
          </form>
          <p class="mt-2 text-xs text-muted-foreground">One email a month. No spam.</p>
        </div>

        <nav class="grid grid-cols-2 gap-8 sm:grid-cols-4" aria-label="Footer">
          <For each={COLUMNS}>
            {(column) => (
              <div>
                <h3 class="text-sm font-semibold text-foreground">{column.title}</h3>
                <ul class="mt-4 flex flex-col gap-2.5">
                  <For each={column.links}>
                    {(link) => (
                      <li>
                        <a
                          href={slug(link)}
                          class="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link}
                        </a>
                      </li>
                    )}
                  </For>
                </ul>
              </div>
            )}
          </For>
        </nav>
      </div>

      <div class="border-t border-border">
        <div class="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 {name()}, Inc.</p>
          <a href="#status" class="flex items-center gap-2 hover:text-foreground sm:ml-6">
            <span class="relative flex size-2">
              <span class="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
              <span class="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            All systems normal
          </a>
          <ul class="flex gap-5 sm:ml-auto">
            <For each={SOCIALS}>
              {(social) => (
                <li>
                  <a href={slug(social)} class="hover:text-foreground">
                    {social}
                  </a>
                </li>
              )}
            </For>
          </ul>
        </div>
      </div>
    </footer>
  );
}
