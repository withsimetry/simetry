"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MATCH_MS } from "@/components/landing/match/timeline";
import { prefersReducedMotion } from "@/lib/motion";

/** Runs the match once, as the app does; `reset` puts the page back. */
export function usePlay() {
  const [t, setT] = useState(0);
  const frame = useRef(0);

  const reset = useCallback(() => {
    cancelAnimationFrame(frame.current);
    setT(0);
  }, []);

  const play = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (prefersReducedMotion()) return setT(MATCH_MS);
    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const at = Math.min(MATCH_MS, now - start);
      setT(Math.max(1, at));
      if (at < MATCH_MS) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return { t, play, reset };
}
