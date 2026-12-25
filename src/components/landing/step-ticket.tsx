/* biome-ignore-all lint/performance/noImgElement: The supplied images are already sized and encoded for the site. */
"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { useBeat } from "@/hooks/use-beat";
import { useI18n } from "@/i18n/client";

const times = [
  { day: "thursday", place: "cafe" },
  { day: "friday", place: "canteen" },
] as const;

// A date ticket in two halves: they meet, it is a match, then the time prints.
export function StepTicket({ active }: { active: boolean }) {
  const words = useI18n().t.steps;
  const [picked, setPicked] = useState<number | null>(null);
  const beat = useBeat(active && picked === null, 3, 700);
  const time = picked ?? 0;
  const joined = beat >= 1;

  return (
    <>
      <div className="relative w-[220px] max-w-full">
        <div className="flex justify-center">
          {["step-face-maya", "step-face-ethan"].map((file, index) => (
            <div
              key={file}
              className={`flex w-1/2 flex-col items-center py-3 text-foreground-on-dark transition-[translate,rotate] duration-700 ease-[var(--ease-spring)] ${index ? "rounded-tr-[20px] border-l-2 border-dashed border-surface/70 bg-accent" : "rounded-tl-[20px] bg-yellow"} ${joined ? "translate-x-0 rotate-0" : index ? "translate-x-5 rotate-6" : "-translate-x-5 -rotate-6"}`}
            >
              <img
                className="size-[68px] rounded-full border-[3px] border-surface object-cover"
                src={`/good-times/${file}.webp`}
                alt=""
                loading="lazy"
                draggable={false}
              />
              <span className="mt-1 text-sm leading-5">
                {index ? "Ethan" : "Maya"}
              </span>
            </div>
          ))}
        </div>
        <div className="rounded-b-[20px] bg-accent-soft px-3 pt-3 pb-4 text-accent-deep">
          <p className="m-0 text-[11px] leading-4 tracking-[0.08em] uppercase">
            {words.firstDate}
          </p>
          <p
            className={`mt-1 mb-0 text-[22px] leading-7 transition-opacity ${beat >= 3 ? "opacity-100" : "opacity-0"}`}
          >
            {words.times[times[time].day]}
          </p>
          <p
            className={`m-0 text-sm leading-5 transition-opacity ${beat >= 3 ? "opacity-80" : "opacity-0"}`}
          >
            {words.times[times[time].place]}
          </p>
        </div>
        <span
          className={`absolute -top-4 left-1/2 flex -translate-x-1/2 -rotate-6 items-center gap-1 rounded-full border-2 border-surface bg-surface-dark px-3 py-1 text-sm leading-5 whitespace-nowrap text-foreground-on-dark transition-[scale,opacity] duration-300 ease-[var(--ease-spring)] ${beat >= 2 ? "scale-100 opacity-100" : "scale-[2.4] opacity-0"}`}
        >
          <Heart className="size-4" fill="currentColor" />
          {words.itsAMatch}
        </span>
      </div>
      <div className="flex gap-2">
        {times.map((option, index) => (
          <button
            key={option.day}
            type="button"
            aria-pressed={time === index}
            onClick={() => setPicked(index)}
            className={`h-10 cursor-pointer rounded-full border px-4 text-[13px] leading-5 transition-[background-color,color,scale] active:scale-95 ${time === index ? "border-accent bg-accent text-foreground-on-dark" : "border-accent-soft bg-surface text-foreground"}`}
          >
            {words.times[option.day]}
          </button>
        ))}
      </div>
    </>
  );
}
