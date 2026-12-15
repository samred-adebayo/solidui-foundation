import { currentTheme, setTheme } from "@solidui/tokens/theme";
import Moon from "lucide-solid/icons/moon";
import Sun from "lucide-solid/icons/sun";

import { Button } from "@/components/ui/button/button";

/**
 * Switches between light and dark. Both icons render and CSS shows the right
 * one, so the prerendered HTML matches whatever theme the head script picked
 * before paint, with nothing to correct on hydration.
 */
export function ThemeToggle() {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(currentTheme() === "dark" ? "light" : "dark")}
    >
      <Sun class="dark:hidden" />
      <Moon class="hidden dark:block" />
    </Button>
  );
}
