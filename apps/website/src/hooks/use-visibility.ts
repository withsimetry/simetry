import { useEffect, useRef, useState } from "react";

/** Tracks whether the returned ref's element is in the viewport. */
export function useVisibility<T extends HTMLElement>(threshold = 0) {
  const element = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!element.current) return;
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[0].isIntersecting),
      { threshold },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [element, visible] as const;
}
