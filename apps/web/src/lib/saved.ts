import { useEffect, useState } from "react";

/** A form that outlives a reload or a wrong turn in this tab. Signing out
 * clears it. `restored` says the words on screen come from an earlier visit. */
export function useSaved<T extends object>(name: string, initial: T) {
  const [value, set] = useState<T>(initial);
  const [ready, open] = useState(false);
  const [restored, restore] = useState(false);
  // biome-ignore lint/correctness/useExhaustiveDependencies: read once, on arrival.
  useEffect(() => {
    try {
      const kept = JSON.parse(sessionStorage.getItem(name) ?? "null");
      if (kept) {
        set({ ...initial, ...kept });
        restore(true);
      }
    } catch {}
    open(true);
  }, []);
  function change(next: Partial<T>) {
    const now = { ...value, ...next };
    set(now);
    try {
      sessionStorage.setItem(name, JSON.stringify(now));
    } catch {}
  }
  function clear(back?: T) {
    if (back) set(back);
    restore(false);
    try {
      sessionStorage.removeItem(name);
    } catch {}
  }
  return { value, change, clear, restored, ready };
}
