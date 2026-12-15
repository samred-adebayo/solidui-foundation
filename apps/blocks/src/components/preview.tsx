/**
 * Live previews of blocks and pages. Each is the item's bare /view page in an
 * iframe, so it lays out against a real viewport width and its styles cannot
 * leak into the page around it.
 *
 * Both previews lay the iframe out at a set width and scale it to the space
 * there is, so a block shows its desktop layout even in a small card.
 */
import { ToggleGroup, ToggleGroupItem } from "@solidui/ui/toggle-group";
import Monitor from "lucide-solid/icons/monitor";
import Smartphone from "lucide-solid/icons/smartphone";
import Tablet from "lucide-solid/icons/tablet";
import { For, Show, createSignal, onCleanup, onMount } from "solid-js";

import { cn } from "@/lib/utils";

/** Follows an element's size. Undefined until it has been measured. */
function createSize(element: () => HTMLElement) {
  const [size, setSize] = createSignal<{ width: number; height: number }>();
  onMount(() => {
    const measure = () =>
      setSize({ width: element().clientWidth, height: element().clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element());
    onCleanup(() => observer.disconnect());
  });
  return size;
}

// ─── Thumbnail ────────────────────────────────────────────────────────────────

/**
 * A live, scaled-down render for a card. `class` sets the card's shape (an
 * aspect ratio or a height). The iframe is only created once the card is near
 * the window, so a long index does not load every block at once. It is inert:
 * no pointer events, no tab stop, hidden from assistive tech (the card's own
 * text names the block).
 */
export function Thumbnail(props: {
  name: string;
  title: string;
  class?: string;
  /** The width the block is laid out at before scaling. */
  width?: number;
}) {
  let box!: HTMLDivElement;
  const size = createSize(() => box);
  const [near, setNear] = createSignal(false);
  const [loaded, setLoaded] = createSignal(false);

  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "400px" },
    );
    observer.observe(box);
    onCleanup(() => observer.disconnect());
  });

  const width = () => props.width ?? 1440;
  const scale = () => (size()?.width ?? 0) / width();
  /** How much of the block's height the card can show, in the block's own pixels. */
  const room = () => (size()?.height ?? 0) / scale();

  // A block shorter than the card (a logo row, a stats band) would sit at the
  // top with blank space under it. Once it has loaded, the frame takes the
  // block's own height and sits in the middle of the card instead.
  const [content, setContent] = createSignal<number>();
  const height = () => Math.min(room(), content() ?? room());

  return (
    <div ref={box} class={cn("relative overflow-hidden bg-muted/40", props.class)}>
      <Show when={near() && scale() > 0}>
        <iframe
          src={`/view/${props.name}`}
          title={`${props.title} preview`}
          tabIndex={-1}
          aria-hidden="true"
          onLoad={(e) => {
            // Same origin, so the block's document can be measured.
            setContent(e.currentTarget.contentDocument?.body.scrollHeight || undefined);
            setLoaded(true);
          }}
          class={cn(
            "pointer-events-none absolute left-0 origin-top-left bg-background transition-opacity duration-300",
            !loaded() && "opacity-0",
          )}
          style={{
            top: `${((room() - height()) * scale()) / 2}px`,
            width: `${width()}px`,
            height: `${height()}px`,
            transform: `scale(${scale()})`,
          }}
        />
      </Show>
    </div>
  );
}

// ─── Stage ────────────────────────────────────────────────────────────────────

export const VIEWPORTS = [
  { id: "desktop", label: "Desktop", width: 1280, icon: Monitor },
  { id: "tablet", label: "Tablet", width: 768, icon: Tablet },
  { id: "mobile", label: "Mobile", width: 390, icon: Smartphone },
] as const;

export type ViewportId = (typeof VIEWPORTS)[number]["id"];

/** Picks the width a stage shows its block at. */
export function ViewportToggle(props: {
  value: ViewportId;
  onChange: (id: ViewportId) => void;
}) {
  return (
    <ToggleGroup
      size="sm"
      aria-label="Preview width"
      value={[props.value]}
      // Pressing the current width again would leave none chosen.
      onValueChange={(e) => props.onChange((e.value[0] as ViewportId) ?? props.value)}
    >
      <For each={VIEWPORTS}>
        {(viewport) => (
          <ToggleGroupItem value={viewport.id} aria-label={viewport.label}>
            <viewport.icon />
          </ToggleGroupItem>
        )}
      </For>
    </ToggleGroup>
  );
}

/**
 * A block or page you can use, at a chosen screen width. Desktop is at least
 * 1280px wide and is scaled down when the stage is narrower, so it stays a
 * desktop layout; tablet and mobile are shown at their real size when they
 * fit. `class` sets the stage's height.
 */
export function PreviewStage(props: {
  name: string;
  title: string;
  viewport: ViewportId;
  class?: string;
}) {
  let stage!: HTMLDivElement;
  const size = createSize(() => stage);

  const frame = () => {
    const measured = size();
    // Before the stage is measured (and in the prerendered page): fill it.
    if (!measured) return undefined;
    const viewport = VIEWPORTS.find((v) => v.id === props.viewport) ?? VIEWPORTS[0];
    const width =
      viewport.id === "desktop"
        ? Math.max(measured.width, viewport.width)
        : viewport.width;
    const scale = Math.min(1, measured.width / width);
    return { width, scale, height: measured.height / scale };
  };

  return (
    <div
      ref={stage}
      class={cn("relative flex justify-center overflow-hidden bg-muted/50", props.class)}
    >
      <div
        class="relative h-full shrink-0"
        style={{ width: frame() ? `${frame()!.width * frame()!.scale}px` : "100%" }}
      >
        <iframe
          src={`/view/${props.name}`}
          title={`${props.title} preview`}
          class="absolute top-0 left-0 origin-top-left bg-background"
          style={
            frame()
              ? {
                  width: `${frame()!.width}px`,
                  height: `${frame()!.height}px`,
                  transform: `scale(${frame()!.scale})`,
                }
              : { width: "100%", height: "100%" }
          }
        />
      </div>
    </div>
  );
}
