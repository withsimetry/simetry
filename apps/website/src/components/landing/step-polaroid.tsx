/* biome-ignore-all lint/performance/noImgElement: The supplied images are already sized and encoded for the site. */
"use client";

import { type PointerEvent, useRef, useState } from "react";
import { useBeat } from "@/hooks/use-beat";
import { useI18n } from "@/i18n/client";
import { fill } from "@/i18n/fill";
import { clamp } from "@/lib/math";

const stickers = [
  { file: "sport", x: 0, y: 0, turn: -12 },
  { file: "concert", x: 68, y: 0, turn: 10 },
  { file: "study", x: 70, y: 30, turn: 8 },
  { file: "trip", x: 0, y: 46, turn: -8 },
  { file: "food", x: 70, y: 56, turn: -4 },
] as const;

// A profile photo that the interest stickers land on, and can be moved around.
export function StepPolaroid({ active }: { active: boolean }) {
  const words = useI18n().t.steps;
  const board = useRef<HTMLDivElement>(null);
  const [spots, setSpots] = useState<{ x: number; y: number }[]>(() =>
    stickers.map(({ x, y }) => ({ x, y })),
  );
  const [holding, setHolding] = useState<number | null>(null);
  const [touched, setTouched] = useState(false);
  const beat = useBeat(active && !touched, stickers.length, 420);

  const move = (index: number, event: PointerEvent) => {
    const box = board.current?.getBoundingClientRect();
    if (!box) return;
    const x = clamp((event.clientX - box.left - 36) / box.width, 0, 0.69) * 100;
    const y = clamp((event.clientY - box.top - 36) / box.height, 0, 0.74) * 100;
    setSpots((all) => all.map((spot, i) => (i === index ? { x, y } : spot)));
  };

  return (
    <>
      <div className="relative h-[282px] w-[232px]" ref={board}>
        <div className="absolute top-4 left-1/2 w-[172px] -translate-x-1/2 -rotate-3 rounded-md bg-surface p-2.5 pb-2 shadow-[0_10px_30px_rgb(var(--shadow-rgb)/18%)]">
          <img
            className="h-[190px] w-full rounded-sm object-cover"
            src="/good-times/step-chloe.webp"
            alt={words.photoAlt}
            loading="lazy"
            draggable={false}
          />
          <p className="mt-2 mb-0 text-base leading-6 text-foreground">
            Chloe, 21
          </p>
          <p className="m-0 text-xs leading-4 text-foreground opacity-60">
            {words.lookingFor}
          </p>
        </div>
        {stickers.map((sticker, index) => {
          const on = touched || index < beat;
          return (
            // Moving a sticker is play for a pointer, with nothing to reach by keyboard.
            <button
              key={sticker.file}
              type="button"
              tabIndex={-1}
              aria-label={fill(words.sticker, {
                name: words.stickers[sticker.file],
              })}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                setTouched(true);
                setHolding(index);
              }}
              onPointerMove={(event) => {
                if (holding === index) move(index, event);
              }}
              onPointerUp={() => setHolding(null)}
              onPointerCancel={() => setHolding(null)}
              className={`absolute size-[72px] cursor-grab touch-none border-0 bg-transparent p-0 drop-shadow-[0_4px_6px_rgb(var(--shadow-rgb)/22%)] select-none active:cursor-grabbing ${holding === index ? "" : "transition-[scale,opacity,rotate] duration-500 ease-[var(--ease-spring)]"} ${on ? "opacity-100" : "opacity-0"}`}
              style={{
                left: `${spots[index].x}%`,
                top: `${spots[index].y}%`,
                rotate: `${holding === index ? 0 : sticker.turn}deg`,
                scale: holding === index ? "1.25" : on ? "1" : "1.9",
                zIndex: holding === index ? 2 : 1,
              }}
            >
              <img
                className="size-full"
                src={`/good-times/step-sticker-${sticker.file}.webp`}
                alt=""
                loading="lazy"
                draggable={false}
              />
            </button>
          );
        })}
      </div>
      <p className="m-0 text-[13px] leading-5 opacity-60">{words.drag}</p>
    </>
  );
}
