"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { StepPolaroid } from "@/components/landing/step-polaroid";
import { StepCard, StepStack } from "@/components/landing/step-stack";
import { StepStudentCards } from "@/components/landing/step-student-cards";
import { StepTicket } from "@/components/landing/step-ticket";
import { useVisibility } from "@/hooks/use-visibility";
import { useI18n } from "@/i18n/client";
import { prefersReducedMotion } from "@/lib/motion";

const steps = [
  {
    key: "profile",
    place: "left",
    className:
      "bg-surface bg-[radial-gradient(var(--color-accent-soft)_1.5px,transparent_1.5px)] bg-[length:16px_16px]",
    Toy: StepPolaroid,
  },
  {
    key: "see",
    place: "middle",
    className: "bg-surface",
    Toy: StepStudentCards,
  },
  {
    key: "match",
    place: "right",
    className: "bg-surface",
    Toy: StepTicket,
  },
] as const;

// The three steps as three tilted cards, each holding something to play with.
// Side by side they take turns, so the row never moves all at once. In one
// column the card in the middle of the screen is the one that plays.
export function StepsSection() {
  const words = useI18n().t.steps;
  const [section, visible] = useVisibility<HTMLElement>(0.35);
  const [turn, setTurn] = useState(0);
  const [held, setHeld] = useState(false);
  const stacked = useStacked();

  useEffect(() => {
    if (!visible || held || stacked || prefersReducedMotion()) return;
    const timer = window.setTimeout(() => setTurn((turn + 1) % 3), 4600);
    return () => window.clearTimeout(timer);
  }, [visible, held, stacked, turn]);

  return (
    <section
      className="overflow-x-clip px-[var(--gutter)] py-[var(--section-space)] text-center"
      id="how-it-works"
      ref={section}
    >
      <h2 className="text-balance">{words.title}</h2>
      <StepStack>
        {steps.map(({ key, place, className, Toy }, index) => (
          <StepCard
            key={key}
            place={place}
            className={`items-center gap-4 p-7 text-center! max-[1199px]:px-5 ${className}`}
            onEnter={() => {
              setHeld(true);
              setTurn(index);
            }}
            onLeave={() => setHeld(false)}
          >
            <div>
              <h3 className="m-0 text-[26px] leading-[1.15] tracking-[-0.03em] max-[1199px]:text-[22px]">
                {words[key].title}
              </h3>
              <p className="mt-1.5 mb-0 text-balance text-[15px] leading-5 opacity-80">
                {words[key].line}
              </p>
            </div>
            <Stage turn={visible && turn === index} stacked={stacked}>
              {(active) => <Toy active={active} />}
            </Stage>
          </StepCard>
        ))}
      </StepStack>
    </section>
  );
}

function useStacked() {
  const [stacked, setStacked] = useState(false);
  useEffect(() => {
    const narrow = matchMedia("(max-width: 991px)");
    const read = () => setStacked(narrow.matches);
    read();
    narrow.addEventListener("change", read);
    return () => narrow.removeEventListener("change", read);
  }, []);
  return stacked;
}

function Stage({
  turn,
  stacked,
  children,
}: {
  turn: boolean;
  stacked: boolean;
  children: (active: boolean) => ReactNode;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [centred, setCentred] = useState(false);
  useEffect(() => {
    if (!stage.current) return;
    // A line across the middle of the screen: only one card can be on it.
    const observer = new IntersectionObserver(
      ([entry]) => setCentred(entry.isIntersecting),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="pointer-events-auto my-auto flex w-full flex-col items-center gap-3"
      ref={stage}
    >
      {children(stacked ? centred : turn)}
    </div>
  );
}
