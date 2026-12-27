import type { Language, Words } from "./client";

const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const isoDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parseDay = (iso: string) =>
  new Date(`${iso.slice(0, 10)}T12:00:00`);
const daysFromNow = (d: Date) =>
  Math.round((day(d).getTime() - day(new Date()).getTime()) / 86400000);

export function time(lang: Language, at: string | Date) {
  return new Date(at).toLocaleTimeString(lang, {
    hour: "2-digit",
    minute: "2-digit",
  });
}
/** Today, yesterday, a weekday this week, else the date. */
export function dayName(t: Words, lang: Language, at: string | Date) {
  const d = new Date(at),
    away = daysFromNow(d);
  if (away === 0) return t.today;
  if (away === -1) return t.yesterday;
  if (away < 0 && away > -7)
    return d.toLocaleDateString(lang, { weekday: "long" });
  return d.toLocaleDateString(lang, {
    day: "numeric",
    month: "short",
    ...(d.getFullYear() === new Date().getFullYear()
      ? {}
      : { year: "numeric" }),
  });
}
export function when(t: Words, lang: Language, at: string) {
  return daysFromNow(new Date(at)) === 0
    ? time(lang, at)
    : dayName(t, lang, at);
}
export function planDay(t: Words, lang: Language, iso?: string) {
  if (!iso) return t.planAnyDay;
  const d = parseDay(iso),
    away = daysFromNow(d);
  if (away === 0) return t.planToday;
  if (away === 1) return t.planTomorrow;
  return d.toLocaleDateString(lang, {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (all, key) => String(values[key] ?? all));
