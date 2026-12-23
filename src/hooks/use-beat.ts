import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** Counts 0 to `last` each time `playing` turns on, and otherwise rests on `last`. */
export function useBeat(playing: boolean, last: number, every: number) {
  const [beat, setBeat] = useState(last);
  useEffect(() => {
    if (!playing || prefersReducedMotion()) {
      setBeat(last);
      return;
    }
    let count = 0;
    setBeat(0);
    const timer = window.setInterval(() => {
      count += 1;
      setBeat(count);
      if (count >= last) window.clearInterval(timer);
    }, every);
    return () => window.clearInterval(timer);
  }, [playing, last, every]);
  return beat;
}
