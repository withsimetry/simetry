"use client";
import {
  type KeyboardEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { Language, Words } from "@/lib/client";
import { fill } from "@/lib/format";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** A list that turns under a fixed bar, as in the mobile app. The wheel of a
 * mouse, a finger, a click, the arrow keys and typing a number all work. */
export function Wheel({
  label,
  items,
  index,
  change,
  row,
  rows,
  focus,
  className = "",
}: {
  label: string;
  items: string[];
  index: number;
  change: (index: number) => void;
  /** The height of an item in pixels, and how many are in sight. */
  row: number;
  rows: number;
  focus?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const goal = useRef(index);
  const typed = useRef({ text: "", at: 0 });
  const told = useRef(-1);
  // Follows a value set elsewhere, like a day that this month does not have.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || told.current === index) return;
    told.current = index;
    goal.current = index;
    el.scrollTop = index * row;
  }, [index, row]);
  const turn = (to: number, smooth = true) => {
    goal.current = Math.max(0, Math.min(items.length - 1, to));
    ref.current?.scrollTo({
      top: goal.current * row,
      behavior: smooth && !calm() ? "smooth" : "instant",
    });
  };
  function keys(e: KeyboardEvent) {
    const steps: Record<string, number> = {
      ArrowUp: goal.current - 1,
      ArrowDown: goal.current + 1,
      PageUp: goal.current - rows,
      PageDown: goal.current + rows,
      Home: 0,
      End: items.length - 1,
    };
    if (e.key === " ") {
      e.preventDefault();
      change(index);
    } else if (e.key in steps) {
      e.preventDefault();
      turn(steps[e.key]);
    } else if (/^\d$/.test(e.key)) {
      const now = Date.now();
      const last = typed.current;
      const before = now - last.at < 1200 ? last.text : "";
      // A digit that cannot follow the last ones starts a new number.
      for (const text of before ? [before + e.key, e.key] : [e.key]) {
        const same = items.findIndex((v) => Number.parseInt(v, 10) === +text);
        const found =
          same < 0 ? items.findIndex((v) => v.startsWith(text)) : same;
        if (found < 0) continue;
        typed.current = { text, at: now };
        turn(found, false);
        break;
      }
    }
  }
  return (
    <div
      ref={ref}
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={items.length - 1}
      aria-valuenow={index}
      aria-valuetext={items[index]}
      data-focus={focus || undefined}
      onKeyDown={keys}
      onScroll={(e) => {
        const at = Math.round(e.currentTarget.scrollTop / row);
        if (at === told.current || items[at] === undefined) return;
        told.current = at;
        change(at);
      }}
      onPointerDown={() => {
        goal.current = index;
      }}
      className={`relative snap-y snap-mandatory overflow-y-auto overscroll-contain rounded-2xl [scrollbar-width:none] focus-visible:-outline-offset-4 [&::-webkit-scrollbar]:hidden ${className}`}
      style={{ height: row * rows, paddingBlock: (row * (rows - 1)) / 2 }}
    >
      {items.map((text, i) => (
        // biome-ignore lint/a11y/noStaticElementInteractions lint/a11y/useKeyWithClickEvents: the wheel itself takes the keys.
        <div
          key={text}
          onClick={() => (i === index ? change(i) : turn(i))}
          className={`grid cursor-pointer snap-center place-items-center whitespace-nowrap tracking-[-.02em] transition-[color,font-size] duration-150 ${i === index ? "text-[22px] text-foreground" : "text-lg text-foreground-muted/75"}`}
          style={{ height: row }}
        >
          {text}
        </div>
      ))}
    </div>
  );
}

const span = 80;
/** The day someone was born. It starts somewhere, so it has to be moved on
 * purpose before `change` is told a date. */
export function DateWheel({
  t,
  lang,
  change,
}: {
  t: Words;
  lang: Language;
  change: (day: string) => void;
}) {
  const [now] = useState(() => new Date());
  const latest = now.getFullYear();
  const [at, set] = useState({ day: 0, month: 0, year: span - 20 });
  const [chosen, choose] = useState(false);
  const year = latest - span + at.year;
  const days = new Date(year, at.month + 1, 0).getDate();
  const day = Math.min(at.day, days - 1);
  const two = (n: number) => String(n).padStart(2, "0");
  const iso = `${year}-${two(at.month + 1)}-${two(day + 1)}`;
  const age =
    latest -
    year -
    (iso.slice(5) > `${two(now.getMonth() + 1)}-${two(now.getDate())}` ? 1 : 0);
  // biome-ignore lint/correctness/useExhaustiveDependencies: only when the date moves.
  useEffect(() => {
    if (chosen) change(iso);
  }, [chosen, iso]);
  const move = (next: Partial<typeof at>) => {
    set((was) => {
      const to = { ...was, ...next };
      // 31 January turned to February becomes its last day.
      const last = new Date(latest - span + to.year, to.month + 1, 0).getDate();
      return { ...to, day: Math.min(to.day, last - 1) };
    });
    choose(true);
  };
  const [months] = useState(() =>
    Array.from({ length: 12 }, (_, i) =>
      new Intl.DateTimeFormat(lang, { month: "long", timeZone: "UTC" }).format(
        Date.UTC(2000, i),
      ),
    ),
  );
  const shape = { row: 52, rows: 5 };
  return (
    <div>
      <div className="relative rounded-[32px] border border-foreground/12 bg-surface px-2 shadow-[0_4px_16px_rgb(11_11_11/6%)]">
        <div className="absolute inset-x-2 top-1/2 h-[52px] -translate-y-1/2 rounded-2xl bg-surface-muted" />
        <div className="relative grid grid-cols-[2fr_4fr_3fr]">
          <Wheel
            {...shape}
            focus
            label={t.birthDay}
            items={Array.from({ length: days }, (_, i) => String(i + 1))}
            index={day}
            change={(i) => move({ day: i })}
          />
          <Wheel
            {...shape}
            label={t.birthMonth}
            items={months}
            index={at.month}
            change={(i) => move({ month: i })}
          />
          <Wheel
            {...shape}
            label={t.birthYear}
            items={Array.from({ length: span + 1 }, (_, i) =>
              String(latest - span + i),
            )}
            index={at.year}
            change={(i) => move({ year: i })}
          />
        </div>
      </div>
      <p aria-live="polite" className="mt-6 text-center">
        {chosen ? (
          <span
            className={`inline-block rounded-full px-5 py-2 ${age < 18 ? "bg-[#fdecea] text-destructive" : "bg-accent-soft text-accent-deep"}`}
          >
            {fill(t.ageLine, { age })}
          </span>
        ) : (
          <span className="inline-block py-2">{t.birthdayHint}</span>
        )}
      </p>
    </div>
  );
}
