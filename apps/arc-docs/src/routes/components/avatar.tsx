import { createFileRoute } from "@tanstack/solid-router";
import PlusIcon from "lucide-solid/icons/plus";
import { For } from "solid-js";

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/avatar")({
  component: RouteComponent,
});

const AVATARS = [
  {
    src: "https://i.pravatar.cc/300?u=sarah",
    name: "Sarah Chen",
    initials: "SC",
  },
  {
    src: "https://i.pravatar.cc/300?u=alex",
    name: "Alex Rivera",
    initials: "AR",
  },
  {
    src: "https://i.pravatar.cc/300?u=jordan",
    name: "Jordan Lee",
    initials: "JL",
  },
  {
    src: "https://i.pravatar.cc/300?u=morgan",
    name: "Morgan Kim",
    initials: "MK",
  },
];

function RouteComponent() {
  return (
    <PreviewPage name="avatar">
      <Example class="flex flex-wrap items-center gap-3" title="Basic">
        <Avatar>
          <AvatarImage src="https://i.pravatar.cc/300?u=sarah" alt="Sarah Chen" />
          <AvatarFallback>SC</AvatarFallback>
        </Avatar>
        {/* Broken src — shows fallback */}
        <Avatar>
          <AvatarImage src="/broken.jpg" alt="Broken" />
          <AvatarFallback>AR</AvatarFallback>
        </Avatar>
        {/* No image — shows fallback immediately */}
        <Avatar>
          <AvatarFallback>JL</AvatarFallback>
        </Avatar>
      </Example>

      <Example class="flex flex-wrap items-center gap-3" title="Sizes">
        <Avatar size="sm">
          <AvatarImage src="https://i.pravatar.cc/300?u=sarah" alt="Sarah Chen" />
          <AvatarFallback>SC</AvatarFallback>
        </Avatar>
        <Avatar size="default">
          <AvatarImage src="https://i.pravatar.cc/300?u=sarah" alt="Sarah Chen" />
          <AvatarFallback>SC</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarImage src="https://i.pravatar.cc/300?u=sarah" alt="Sarah Chen" />
          <AvatarFallback>SC</AvatarFallback>
        </Avatar>
      </Example>

      <Example class="flex flex-wrap items-center gap-3" title="Fallback sizes">
        <Avatar size="sm">
          <AvatarFallback>SC</AvatarFallback>
        </Avatar>
        <Avatar size="default">
          <AvatarFallback>SC</AvatarFallback>
        </Avatar>
        <Avatar size="lg">
          <AvatarFallback>SC</AvatarFallback>
        </Avatar>
      </Example>

      <Example class="flex flex-wrap items-center gap-3" title="With badge (presence)">
        <Avatar>
          <AvatarImage src="https://i.pravatar.cc/300?u=sarah" alt="Online" />
          <AvatarFallback>SC</AvatarFallback>
          <AvatarBadge>
            <PlusIcon />
          </AvatarBadge>
        </Avatar>
        <Avatar>
          <AvatarImage src="https://i.pravatar.cc/300?u=alex" alt="Away" />
          <AvatarFallback>AR</AvatarFallback>
          <AvatarBadge class="bg-warning" />
        </Avatar>
        <Avatar>
          <AvatarImage src="https://i.pravatar.cc/300?u=jordan" alt="Busy" />
          <AvatarFallback>JL</AvatarFallback>
          <AvatarBadge class="bg-destructive" />
        </Avatar>
        <Avatar>
          <AvatarFallback>MK</AvatarFallback>
          <AvatarBadge class="bg-muted-foreground" />
        </Avatar>
      </Example>

      <Example class="flex flex-wrap items-center gap-3" title="Badge — all sizes">
        <Avatar size="sm">
          <AvatarImage src="https://i.pravatar.cc/300?u=sarah" alt="Sarah" />
          <AvatarFallback>SC</AvatarFallback>
          <AvatarBadge />
        </Avatar>
        <Avatar size="default">
          <AvatarImage src="https://i.pravatar.cc/300?u=sarah" alt="Sarah" />
          <AvatarFallback>SC</AvatarFallback>
          <AvatarBadge />
        </Avatar>
        <Avatar size="lg">
          <AvatarImage src="https://i.pravatar.cc/300?u=sarah" alt="Sarah" />
          <AvatarFallback>SC</AvatarFallback>
          <AvatarBadge>
            <PlusIcon />
          </AvatarBadge>
        </Avatar>
      </Example>

      <Example class="flex flex-wrap items-center gap-3" title="Group">
        <AvatarGroup>
          <For each={AVATARS.slice(0, 3)}>
            {(a) => (
              <Avatar>
                <AvatarImage src={a.src} alt={a.name} />
                <AvatarFallback>{a.initials}</AvatarFallback>
              </Avatar>
            )}
          </For>
        </AvatarGroup>

        <AvatarGroup>
          <For each={AVATARS.slice(0, 3)}>
            {(a) => (
              <Avatar size="sm">
                <AvatarImage src={a.src} alt={a.name} />
                <AvatarFallback>{a.initials}</AvatarFallback>
              </Avatar>
            )}
          </For>
        </AvatarGroup>

        <AvatarGroup>
          <For each={AVATARS.slice(0, 3)}>
            {(a) => (
              <Avatar size="lg">
                <AvatarImage src={a.src} alt={a.name} />
                <AvatarFallback>{a.initials}</AvatarFallback>
              </Avatar>
            )}
          </For>
        </AvatarGroup>
      </Example>

      <Example class="flex flex-wrap items-center gap-3" title="Group with count">
        <AvatarGroup>
          <For each={AVATARS.slice(0, 3)}>
            {(a) => (
              <Avatar>
                <AvatarImage src={a.src} alt={a.name} />
                <AvatarFallback>{a.initials}</AvatarFallback>
              </Avatar>
            )}
          </For>
          <AvatarGroupCount>+9</AvatarGroupCount>
        </AvatarGroup>

        <AvatarGroup>
          <For each={AVATARS.slice(0, 3)}>
            {(a) => (
              <Avatar size="sm">
                <AvatarImage src={a.src} alt={a.name} />
                <AvatarFallback>{a.initials}</AvatarFallback>
              </Avatar>
            )}
          </For>
          <AvatarGroupCount>+9</AvatarGroupCount>
        </AvatarGroup>

        <AvatarGroup>
          <For each={AVATARS.slice(0, 3)}>
            {(a) => (
              <Avatar size="lg">
                <AvatarImage src={a.src} alt={a.name} />
                <AvatarFallback>{a.initials}</AvatarFallback>
              </Avatar>
            )}
          </For>
          <AvatarGroupCount>
            <PlusIcon />
          </AvatarGroupCount>
        </AvatarGroup>
      </Example>
    </PreviewPage>
  );
}
