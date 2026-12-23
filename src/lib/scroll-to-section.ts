import Lenis from "lenis";
import type { MouseEvent } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** Smooth-scrolls to a section, for actions that are not links. */
export function scrollToId(id: string) {
  const section = document.getElementById(id);
  if (!section) return;
  Lenis.get(document.documentElement)?.scrollTo(section, {
    immediate: prefersReducedMotion(),
  });
}

/** Smooth-scrolls a fragment link to its section through Lenis and
 * updates the URL, leaving modified clicks to the browser. */
export function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const hash = event.currentTarget.hash;
  const section = document.getElementById(hash.slice(1));
  const scroller = Lenis.get(document.documentElement);
  if (!section || !scroller) return;
  event.preventDefault();
  if (location.hash !== hash) history.pushState(null, "", hash);
  scroller.scrollTo(section, {
    immediate: prefersReducedMotion(),
  });
}
