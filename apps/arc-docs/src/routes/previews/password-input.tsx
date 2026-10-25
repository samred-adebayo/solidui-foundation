import { createFileRoute } from "@tanstack/solid-router";

import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputInput,
  PasswordInputLabel,
  PasswordInputVisibilityTrigger,
} from "@/components/ui/password-input";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/previews/password-input")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="password-input">
      <Example title="Basic" class="max-w-xs">
        <PasswordInput>
          <PasswordInputLabel>Password</PasswordInputLabel>
          <PasswordInputControl>
            <PasswordInputInput placeholder="••••••••" autocomplete="current-password" />
            <PasswordInputVisibilityTrigger />
          </PasswordInputControl>
        </PasswordInput>
      </Example>

      <Example title="Visible by default" class="max-w-xs">
        <PasswordInput defaultVisible>
          <PasswordInputLabel>API key</PasswordInputLabel>
          <PasswordInputControl>
            <PasswordInputInput value="sk_live_51H8xQ2" readOnly />
            <PasswordInputVisibilityTrigger />
          </PasswordInputControl>
        </PasswordInput>
      </Example>

      <Example title="Invalid / disabled" class="max-w-xs flex-col">
        <PasswordInput invalid>
          <PasswordInputLabel>New password</PasswordInputLabel>
          <PasswordInputControl>
            <PasswordInputInput value="123" />
            <PasswordInputVisibilityTrigger />
          </PasswordInputControl>
        </PasswordInput>
        <PasswordInput disabled>
          <PasswordInputLabel>Disabled</PasswordInputLabel>
          <PasswordInputControl>
            <PasswordInputInput placeholder="••••••••" />
            <PasswordInputVisibilityTrigger />
          </PasswordInputControl>
        </PasswordInput>
      </Example>
    </PreviewPage>
  );
}
