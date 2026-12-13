/** Whether the visitor asked the OS for reduced motion. Browser-only. */
export function prefersReducedMotion() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}
