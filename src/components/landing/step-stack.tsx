"use client";

import type { ReactNode } from "react";
import { useVisibility } from "@/hooks/use-visibility";

// Three tilted cards that overlap and fan out of one stack. Pointing at one
// brings it forward: its neighbours make room first, then it takes the top,
// so no corner ever jumps from one card to the other.
export function StepStack({ children }: { children: ReactNode }) {
  const [row, visible] = useVisibility<HTMLOListElement>(0.3);
  return (
    <ol
      className="group/row mx-auto mt-16 mb-0 grid max-w-[1112px] list-none grid-cols-3 items-center gap-2 p-0 max-[991px]:max-w-[420px] max-[991px]:grid-cols-1 max-[991px]:gap-5 max-[767px]:mt-9"
      data-shown={visible}
      ref={row}
    >
      {children}
    </ol>
  );
}

const places = {
  left: "min-[992px]:translate-y-3 min-[992px]:-rotate-6 max-[991px]:-rotate-2 min-[992px]:group-has-[li:nth-child(2):hover]/row:-translate-x-6 min-[992px]:group-has-[li:nth-child(3):hover]/row:-translate-x-2 min-[992px]:motion-safe:group-data-[shown=false]/row:translate-x-[104%]",
  middle:
    "max-[991px]:rotate-2 min-[992px]:group-has-[li:nth-child(1):hover]/row:translate-x-6 min-[992px]:group-has-[li:nth-child(3):hover]/row:-translate-x-6",
  right:
    "min-[992px]:translate-y-3 min-[992px]:rotate-6 max-[991px]:-rotate-2 min-[992px]:group-has-[li:nth-child(2):hover]/row:translate-x-6 min-[992px]:group-has-[li:nth-child(1):hover]/row:translate-x-2 min-[992px]:motion-safe:group-data-[shown=false]/row:-translate-x-[104%]",
} as const;

export function StepCard({
  place,
  className,
  children,
  onEnter,
  onLeave,
}: {
  place: keyof typeof places;
  onEnter?: () => void;
  onLeave?: () => void;
  className: string;
  children: ReactNode;
}) {
  return (
    // The list item never moves and alone takes the pointer, so a card that
    // lifts or turns cannot slip from under it and start flickering.
    <li
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      className={`group/card relative flex transition-[z-index] duration-0 min-[992px]:hover:z-[2] min-[992px]:hover:delay-200 ${place === "middle" ? "z-[1]" : "z-0"}`}
    >
      <div
        className={`pointer-events-none flex min-h-[460px] w-full flex-col overflow-hidden rounded-[32px] text-left shadow-[var(--glass-shadow)] transition-[translate,rotate,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] min-[992px]:group-hover/card:-translate-y-3 min-[992px]:group-hover/card:rotate-0 min-[992px]:group-hover/card:scale-[1.02] min-[992px]:motion-safe:group-data-[shown=false]/row:scale-95 min-[992px]:motion-safe:group-data-[shown=false]/row:rotate-0 max-[991px]:min-h-[420px] ${place === "middle" ? "min-[992px]:min-h-[500px]" : ""} ${places[place]} ${className}`}
      >
        {children}
      </div>
    </li>
  );
}
