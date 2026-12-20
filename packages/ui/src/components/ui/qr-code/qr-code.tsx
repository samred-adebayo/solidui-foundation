import { QrCode as QrCodePrimitive } from "@ark-ui/solid/qr-code";
import { type ComponentProps, createMemo, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

/**
 * Throws when the value is too long to encode: about 2,900 bytes, or 1,270 with
 * `ecc: "H"`. Limit the length of anything a user types.
 */
function QrCode(props: ComponentProps<typeof QrCodePrimitive.Root>) {
  const [local, rest] = splitProps(props, ["class", "encoding"]);
  // Scanners need a clear margin four modules wide; Ark's default is one.
  const encoding = createMemo(() => ({ border: 4, ...local.encoding }));
  return (
    <QrCodePrimitive.Root
      data-slot="qr-code"
      class={cn("flex w-fit flex-col items-center gap-3", local.class)}
      encoding={encoding()}
      {...rest}
    />
  );
}

/**
 * The code itself. Children are drawn over it, which is where `QrCodeOverlay` goes.
 * `class` sizes the box; other props go to the svg.
 */
function QrCodeFrame(
  props: Omit<ComponentProps<typeof QrCodePrimitive.Frame>, "color"> & {
    /** Color of the dark modules. A literal color, as a download can't read CSS variables. */
    color?: string;
    /** Color behind them. Keep it much lighter than `color`, or scanners fail. */
    background?: string;
  },
) {
  const [local, rest] = splitProps(props, ["class", "children", "color", "background"]);
  return (
    // Ark centers the overlay in its parent. This box keeps it on the code when
    // the root also holds a download button.
    <div
      data-slot="qr-code-frame"
      class={cn("relative size-40 shrink-0 overflow-hidden rounded-lg", local.class)}
    >
      <QrCodePrimitive.Frame
        role="img"
        aria-label="QR code"
        class="block size-full"
        {...rest}
      >
        {/* Colors are attributes because a download keeps no CSS. They stay dark
            on light in the dark theme, as many scanners can't read the reverse. */}
        <rect width="100%" height="100%" fill={local.background ?? "#fff"} />
        <QrCodePrimitive.Pattern
          data-slot="qr-code-pattern"
          fill={local.color ?? "#000"}
          shape-rendering="crispEdges"
        />
      </QrCodePrimitive.Frame>
      {local.children}
    </div>
  );
}

/**
 * A logo over the middle of the code. It hides part of it, so set
 * `encoding={{ ecc: "H" }}` on the root. Downloads include an `img` or `svg`, but not
 * text, nor an image from another site that doesn't allow CORS.
 */
function QrCodeOverlay(props: ComponentProps<typeof QrCodePrimitive.Overlay>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <QrCodePrimitive.Overlay
      data-slot="qr-code-overlay"
      // The gap around the logo is an outline because a download draws that but
      // ignores padding.
      class={cn(
        "flex size-1/5 items-center justify-center bg-white text-black outline-4 outline-white",
        "[&>img]:size-full [&>img]:object-contain [&>svg]:size-full",
        local.class,
      )}
      {...rest}
    />
  );
}

/** PNG and JPEG come out at the size on screen; use `image/svg+xml` for print. */
function QrCodeDownloadTrigger(
  props: ComponentProps<typeof QrCodePrimitive.DownloadTrigger>,
) {
  return (
    <QrCodePrimitive.DownloadTrigger data-slot="qr-code-download-trigger" {...props} />
  );
}

/** Pair with `useQrCode()` to control it from outside. Set `encoding.border` to 4 there. */
const QrCodeRootProvider = QrCodePrimitive.RootProvider;
const QrCodeContext = QrCodePrimitive.Context;

export {
  QrCode,
  QrCodeRootProvider,
  QrCodeFrame,
  QrCodeOverlay,
  QrCodeDownloadTrigger,
  QrCodeContext,
};
export { useQrCode, useQrCodeContext } from "@ark-ui/solid/qr-code";
