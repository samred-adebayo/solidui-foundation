/**
 * A live, scaled-down render of a block for the catalog grid.
 *
 * The iframe is laid out at 4× the card's size (a desktop-width viewport) and
 * scaled to a quarter, so the block renders at its real breakpoint rather than
 * as a squashed mobile layout. It is inert: no pointer events, no tab stop,
 * hidden from assistive tech (the card's own text names the block).
 */
export function BlockThumbnail(props: { name: string; title: string }) {
  return (
    <div class="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-background">
      <iframe
        src={`/view/${props.name}`}
        title={`${props.title} preview`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        class="pointer-events-none absolute top-0 left-0 h-[400%] w-[400%] origin-top-left scale-25"
      />
    </div>
  );
}
