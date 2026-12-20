import { createFileRoute } from "@tanstack/solid-router";
import DownloadIcon from "lucide-solid/icons/download";
import { createSignal, For } from "solid-js";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  QrCode,
  QrCodeDownloadTrigger,
  QrCodeFrame,
  QrCodeOverlay,
  QrCodeRootProvider,
  useQrCode,
} from "@/components/ui/qr-code";
import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/qr-code")({
  component: RouteComponent,
});

type ErrorLevel = "L" | "M" | "Q" | "H";
const levels: ErrorLevel[] = ["L", "M", "Q", "H"];

const url = "https://status.example.com/incidents/142";

function RouteComponent() {
  const [value, setValue] = createSignal(url);
  const [level, setLevel] = createSignal<ErrorLevel>("L");
  const qrCode = useQrCode({ defaultValue: url, encoding: { border: 4 } });

  return (
    <PreviewPage name="qr-code">
      <Example title="Basic">
        <QrCode value={url}>
          <QrCodeFrame />
        </QrCode>
      </Example>

      <Example
        title="With a logo"
        description="The logo hides part of the code, so raise the error correction to H."
      >
        <QrCode value={url} encoding={{ ecc: "H" }}>
          <QrCodeFrame>
            <QrCodeOverlay>
              <img src="/favicon.png" alt="" />
            </QrCodeOverlay>
          </QrCodeFrame>
        </QrCode>
      </Example>

      <Example
        title="Download"
        description="PNG is saved at the size on screen. SVG stays sharp at any size."
      >
        <QrCode value={url} encoding={{ ecc: "H" }}>
          <QrCodeFrame>
            <QrCodeOverlay>
              <img src="/favicon.png" alt="" />
            </QrCodeOverlay>
          </QrCodeFrame>
          <div class="flex gap-2">
            <QrCodeDownloadTrigger
              fileName="incident-142.png"
              mimeType="image/png"
              asChild={(p) => (
                <Button variant="outline" size="sm" {...p()}>
                  <DownloadIcon />
                  PNG
                </Button>
              )}
            />
            <QrCodeDownloadTrigger
              fileName="incident-142.svg"
              mimeType="image/svg+xml"
              asChild={(p) => (
                <Button variant="outline" size="sm" {...p()}>
                  <DownloadIcon />
                  SVG
                </Button>
              )}
            />
          </div>
        </QrCode>
      </Example>

      <Example
        title="Live value"
        description="A value too long to encode throws, so limit what can be typed."
      >
        <QrCode value={value()}>
          <QrCodeFrame />
          <Input
            aria-label="Value to encode"
            class="w-64"
            maxLength={200}
            value={value()}
            onInput={(event) => setValue(event.currentTarget.value)}
          />
        </QrCode>
      </Example>

      <Example
        title="Error correction"
        description="From L to H, more of the code can be damaged or covered, and it gets denser."
      >
        <QrCode value={url} encoding={{ ecc: level() }}>
          <QrCodeFrame />
          <SegmentGroup
            aria-label="Error correction"
            value={level()}
            onValueChange={(details) => setLevel(details.value as ErrorLevel)}
          >
            <For each={levels}>
              {(item) => <SegmentGroupItem value={item}>{item}</SegmentGroupItem>}
            </For>
          </SegmentGroup>
        </QrCode>
      </Example>

      <Example
        title="Size and color"
        description="Keep the code dark and its background light, or it may not scan."
      >
        <QrCode value={url}>
          <QrCodeFrame class="size-48" color="#1e3a8a" background="#eff6ff" />
        </QrCode>
      </Example>

      <Example title="Controlled from outside" description="Pair it with useQrCode().">
        <div class="flex flex-col items-center gap-3">
          <QrCodeRootProvider value={qrCode}>
            <QrCodeFrame />
          </QrCodeRootProvider>
          <Button
            variant="outline"
            size="sm"
            onClick={() => qrCode().setValue("https://status.example.com")}
          >
            Link to the status page
          </Button>
          <output class="text-sm text-muted-foreground">{qrCode().value}</output>
        </div>
      </Example>
    </PreviewPage>
  );
}
