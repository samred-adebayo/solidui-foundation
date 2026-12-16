import { createFileRoute } from "@tanstack/solid-router";
import ChartNoAxesColumnIcon from "lucide-solid/icons/chart-no-axes-column";
import InboxIcon from "lucide-solid/icons/inbox";
import PlusIcon from "lucide-solid/icons/plus";
import SearchIcon from "lucide-solid/icons/search";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/empty")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage
      name="empty"
      intro={
        <>
          A centered empty state. Compose with header (media, title, description) and
          content (actions, inputs).
        </>
      }
    >
      {/* ── Default (icon) ────────────────────────────────────────────────── */}
      <Example fill title="Default">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>No monitors yet</EmptyTitle>
            <EmptyDescription>
              Add your first URL to start tracking uptime.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>
              <PlusIcon />
              Add monitor
            </Button>
          </EmptyContent>
        </Empty>
      </Example>

      {/* ── Outline ───────────────────────────────────────────────────────── */}
      <Example
        fill
        title="Outline"
        description="Pass variant='outline' to wrap in a dashed-feel border container."
      >
        <Empty variant="outline">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ChartNoAxesColumnIcon />
            </EmptyMedia>
            <EmptyTitle>No data to display</EmptyTitle>
            <EmptyDescription>
              Once your monitors start collecting checks, you'll see charts here.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </Example>

      {/* ── With avatar ───────────────────────────────────────────────────── */}
      <Example
        fill
        title="With avatar"
        description="EmptyMedia without 'icon' variant just renders its children — drop in an Avatar, group, illustration, anything."
      >
        <Empty variant="outline">
          <EmptyHeader>
            <EmptyMedia>
              <Avatar class="size-16">
                <AvatarFallback>SB</AvatarFallback>
              </Avatar>
            </EmptyMedia>
            <EmptyTitle>Welcome, Samuel</EmptyTitle>
            <EmptyDescription>
              Your team has no shared monitors yet. Create one or invite a teammate to get
              started.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <div class="flex gap-2">
              <Button>Create monitor</Button>
              <Button variant="outline">Invite team</Button>
            </div>
          </EmptyContent>
        </Empty>
      </Example>

      {/* ── With search input ─────────────────────────────────────────────── */}
      <Example
        fill
        title="With input"
        description="EmptyContent can hold any UI — including an input group for inline search/jump."
      >
        <Empty variant="outline">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchIcon />
            </EmptyMedia>
            <EmptyTitle>No results found</EmptyTitle>
            <EmptyDescription>Try searching for something else.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <InputGroup>
              <InputGroupAddon>
                <SearchIcon class="size-4" />
              </InputGroupAddon>
              <InputGroupInput placeholder="Search monitors..." />
            </InputGroup>
          </EmptyContent>
        </Empty>
      </Example>

      {/* ── Minimal ───────────────────────────────────────────────────────── */}
      <Example
        fill
        title="Minimal"
        description="Header is optional — drop directly into Empty."
      >
        <Empty>
          <EmptyMedia variant="icon">
            <InboxIcon />
          </EmptyMedia>
          <EmptyTitle>Inbox zero</EmptyTitle>
        </Empty>
      </Example>
    </PreviewPage>
  );
}
