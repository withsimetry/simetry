/* biome-ignore-all lint/performance/noImgElement: The supplied images are already sized and encoded for the site. */
"use client";

import { BadgeCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useBeat } from "@/hooks/use-beat";
import { useI18n } from "@/i18n/client";
import { prefersReducedMotion } from "@/lib/motion";

const students = [
  {
    name: "Maya",
    major: "psychology",
    campus: "UI",
    file: "step-maya",
    crop: "object-[50%_50%]",
  },
  {
    name: "Ethan",
    major: "architecture",
    campus: "ITB",
    file: "step-ethan",
    crop: "object-[50%_50%]",
  },
  {
    name: "Chloe",
    major: "communication",
    campus: "UGM",
    file: "step-chloe",
    crop: "object-[50%_58%]",
  },
] as const;

// A pile of student cards. A new one is dealt when the card's turn starts, until
// the visitor takes over.
export function StepStudentCards({ active }: { active: boolean }) {
  const { t } = useI18n();
  const [top, setTop] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const beat = useBeat(active, 2, 650);
  const taken = useRef(false);

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => {
      setTop((value) => (value + 1) % students.length);
      setLeaving(false);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  useEffect(() => {
    if (active && !taken.current && !prefersReducedMotion()) setLeaving(true);
  }, [active]);

  return (
    <>
      <button
        type="button"
        aria-label={t.steps.nextStudent}
        onPointerDown={() => {
          taken.current = true;
        }}
        onClick={() => {
          taken.current = true;
          setLeaving(true);
        }}
        className="relative mb-4 h-[264px] w-[190px] cursor-pointer border-0 bg-transparent p-0"
      >
        {students.map((student, index) => {
          const depth = (index - top + students.length) % students.length;
          const out = depth === 0 && leaving;
          return (
            <span
              key={student.name}
              className="absolute inset-0 flex flex-col items-center rounded-[20px] border border-accent-soft bg-surface px-3 pt-2.5 text-foreground shadow-[var(--glass-shadow)] transition-[translate,rotate] duration-500 ease-[var(--ease-spring)]"
              style={{
                zIndex: students.length - depth,
                translate: out
                  ? "150px -10px"
                  : `${depth * 5}px ${depth * 7}px`,
                rotate: out ? "16deg" : `${[0, 4, -5][depth]}deg`,
              }}
            >
              <span className="h-2 w-12 rounded-full bg-surface-muted" />
              <span className="mt-2 flex w-full justify-between text-[11px] leading-4 tracking-[0.08em] uppercase">
                <span>{t.steps.studentCard}</span>
                <span>{student.campus}</span>
              </span>
              <img
                className={`mt-2 h-[128px] w-full rounded-xl object-cover ${student.crop}`}
                src={`/good-times/${student.file}.webp`}
                alt=""
                loading="lazy"
                draggable={false}
              />
              <span className="mt-2 text-lg leading-6">{student.name}</span>
              <span className="text-xs leading-4 opacity-70">
                {t.majors[student.major]}
              </span>
              <span className="mt-2 h-5 w-full bg-[repeating-linear-gradient(90deg,var(--color-foreground)_0_2px,transparent_2px_5px,var(--color-foreground)_5px_6px,transparent_6px_9px)] opacity-60" />
              <span
                className={`absolute top-[142px] -right-4 flex -rotate-12 items-center gap-1 rounded-lg border-2 border-accent bg-surface/90 px-2 py-0.5 text-[13px] leading-5 text-accent transition-[scale,opacity] duration-300 ease-[var(--ease-spring)] ${depth === 0 && beat >= 1 && !leaving ? "scale-100 opacity-100" : "scale-[2.2] opacity-0"}`}
              >
                <BadgeCheck className="size-4" />
                {t.steps.verified}
              </span>
            </span>
          );
        })}
      </button>
      <p className="m-0 text-[13px] leading-5 opacity-60">{t.steps.tapNext}</p>
    </>
  );
}
