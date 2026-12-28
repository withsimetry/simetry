import {
  type RefObject,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";

/** Makes the browser's Back button go one step back inside a page of steps,
 * instead of leaving it and losing the answers. */
export function useStepBack(back: (() => void) | undefined) {
  const [presses, count] = useState(0);
  const leave = useEffectEvent(() => {
    if (!back) return;
    back();
    count((n) => n + 1);
  });
  const deeper = !!back;
  // biome-ignore lint/correctness/useExhaustiveDependencies: each press uses up one history entry.
  useEffect(() => {
    if (deeper && !history.state?.step)
      history.pushState({ ...history.state, step: true }, "");
  }, [deeper, presses]);
  useEffect(() => {
    const listen = () => leave();
    window.addEventListener("popstate", listen);
    return () => window.removeEventListener("popstate", listen);
  }, []);
}
/** Starts each new step at its top, in its first field or else on its title.
 * Waits while the fields are locked, as a locked field cannot be focused. */
export function useStepFocus(
  ref: RefObject<HTMLElement | null>,
  step: string,
  locked = false,
) {
  const seen = useRef(step);
  useEffect(() => {
    if (locked || seen.current === step) return;
    seen.current = step;
    window.scrollTo(0, 0);
    ref.current?.scrollTo(0, 0);
    const to =
      ref.current?.querySelector<HTMLElement>("[data-focus]") ??
      ref.current?.querySelector<HTMLElement>("h1");
    to?.focus({ preventScroll: true });
  }, [step, locked, ref]);
}
