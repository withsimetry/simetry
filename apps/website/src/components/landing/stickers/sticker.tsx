"use client";

import { useEffect, useRef } from "react";
import { type Icon, type Palette, type Player, play } from "./fun";

// One fun-isometric sticker on a canvas. Decorative: the words beside it say
// what it shows. It starts its motion over each time `active` turns on.
export function Sticker({
  icon,
  palette,
  active,
  className,
}: {
  icon: Icon;
  palette?: Partial<Palette>;
  active: boolean;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const player = useRef<Player | null>(null);

  useEffect(() => {
    if (!canvas.current) return;
    const running = play(canvas.current, icon, { palette });
    player.current = running;
    return () => running.stop();
  }, [icon, palette]);

  useEffect(() => {
    if (active) player.current?.replay();
  }, [active]);

  // biome-ignore lint/a11y/noAriaHiddenOnFocusable: This canvas has no tabindex, so it cannot take focus.
  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}
