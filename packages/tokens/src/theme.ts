/**
 * Light/dark switching for any app built on @solidui/tokens.
 *
 * The theme is the `dark` class on <html>. THEME_SCRIPT sets it before the
 * page paints (render it inline in <head>), from the saved choice if there is
 * one, otherwise from the OS setting, and keeps following the OS until the
 * user picks. It also listens for the `storage` event, so every same-origin
 * document follows a change made in another one, including block previews in
 * iframes.
 */

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "solidui-theme";

export const THEME_SCRIPT = `(function () {
  var key = ${JSON.stringify(THEME_STORAGE_KEY)};
  var root = document.documentElement;
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  function saved() {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function apply(theme) {
    root.classList.toggle("dark", theme === "dark");
  }
  apply(saved() || (media.matches ? "dark" : "light"));
  media.addEventListener("change", function (e) {
    if (!saved()) apply(e.matches ? "dark" : "light");
  });
  window.addEventListener("storage", function (e) {
    if (e.key === key) apply(e.newValue || (media.matches ? "dark" : "light"));
  });
})();`;

/** The theme the page is showing now. */
export function currentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

/** Show `theme` and remember it for this site. */
export function setTheme(theme: Theme): void {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked (private mode, sandboxed frames); the class still applies.
  }
}
