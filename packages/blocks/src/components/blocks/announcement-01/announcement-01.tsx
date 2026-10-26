/**
 * Announcement 01 — a thin bar above the navbar for one piece of news, set in
 * spaced mono capitals, the whole bar one link.
 *
 * Inverted colours (foreground background), so it reads as a strip in both
 * themes. Change `message` and `href`; placeholder news for a made-up product.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";

export type Announcement01Props = {
  message?: string;
  href?: string;
};

export function Announcement01(props: Announcement01Props) {
  return (
    <a
      href={props.href ?? "#changelog"}
      class="group flex h-9 items-center justify-center gap-2 bg-foreground px-4 font-mono text-[11px] tracking-[0.18em] text-background uppercase"
    >
      <span class="truncate">
        {props.message ?? "Shellwork 3.0 — agents now run in your CI"}
      </span>
      <ArrowRight class="size-3 shrink-0 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}
