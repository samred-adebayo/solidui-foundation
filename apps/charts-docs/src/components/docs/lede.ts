/**
 * A docs page's one-line description, handed from the route (which has the
 * page's frontmatter) to the page's own `# heading`, which draws it underneath.
 * Outside a route, as in the tests that render a page on its own, there is none.
 */
import { createContext, useContext } from "solid-js";

const PageLede = createContext<() => string | undefined>(() => undefined);

export const PageLedeProvider = PageLede.Provider;

export function usePageLede(): () => string | undefined {
  return useContext(PageLede);
}
