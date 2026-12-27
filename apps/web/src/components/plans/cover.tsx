import Image from "next/image";
import { fill, planDay } from "@/lib/format";
import type { Category, Plan } from "@/lib/social";
import { Avatar, caption, useApp } from "../app/kit";
import { Plus } from "../icons";
import { Attached } from "../photo";

export const washes: Record<Category, string> = {
  concert: "bg-plan-concert",
  study: "bg-plan-study",
  sport: "bg-plan-sport",
  food: "bg-plan-food",
  trip: "bg-plan-trip",
  hangout: "bg-plan-hangout",
};
export const categories = Object.keys(washes) as Category[];
export const seatsLeft = (p: Plan) =>
  Math.max(0, p.spots - (p.members?.length ?? 0));

export function Cover({ p, sizes = "420px" }: { p: Plan; sizes?: string }) {
  if (p.has_cover) return <Attached path={`plans/${p.id}/cover`} />;
  const seed = `${p.host.account_id}/${p.title.trim()}`
    .split("")
    .reduce((sum, c) => sum + c.charCodeAt(0), 0);
  return (
    <Image
      fill
      sizes={sizes}
      className="object-cover"
      src={`/plans/plan_${categories.includes(p.category) ? p.category : "hangout"}_${(seed % 4) + 1}.jpg`}
      alt=""
    />
  );
}
export function PlanPic({ p, size = 52 }: { p: Plan; size?: number }) {
  return (
    <span
      style={{ width: size, height: size }}
      className="relative block shrink-0 overflow-hidden rounded-2xl"
    >
      <Cover p={p} sizes={`${size}px`} />
    </span>
  );
}
/** Who is in and how many places are open, seat by seat. */
export function Seats({ p, size = 32 }: { p: Plan; size?: number }) {
  const { t } = useApp();
  const open = seatsLeft(p);
  const inside = [p.host, ...(p.members ?? [])];
  const faces = inside.slice(0, 4),
    empty = Math.min(open, Math.max(0, 5 - faces.length));
  const hidden = inside.length - faces.length;
  return (
    <span className="flex items-center">
      {faces.map((person, i) => (
        <Avatar
          key={person.account_id}
          person={person}
          size={size}
          className={`ring-2 ring-surface ${i ? "-ml-2" : ""}`}
        />
      ))}
      {hidden > 0 && (
        <span className="ml-1.5 text-sm text-foreground-muted">+{hidden}</span>
      )}
      {(p.status ?? "open") === "open" &&
        Array.from({ length: empty }, (_, i) => (
          <span
            // biome-ignore lint/suspicious/noArrayIndexKey: open seats are all alike.
            key={i}
            style={{ width: size, height: size }}
            className="-ml-2 grid place-items-center rounded-full bg-accent-soft text-accent ring-2 ring-surface"
          >
            <Plus size={14} />
          </span>
        ))}
      <span className="ml-2.5 text-sm text-foreground-muted">
        {seatText(t, p)}
      </span>
    </span>
  );
}
export function seatText(t: ReturnType<typeof useApp>["t"], p: Plan) {
  if (p.status === "locked") return t.planLocked;
  if (p.status === "ended") return t.planEnded;
  if (p.status === "cancelled") return t.planClosed;
  const n = seatsLeft(p);
  return !n
    ? t.planFull
    : n === 1
      ? t.spotLeft
      : fill(t.spotsLeft, { count: n });
}
/** The card of a plan, also drawn live beside the form that makes one. */
export function PlanFace({ p, cover }: { p: Plan; cover?: string }) {
  const { t, lang } = useApp();
  return (
    <>
      <span className="relative block aspect-[1.6] overflow-hidden rounded-[18px] bg-surface-muted">
        {cover ? (
          // biome-ignore lint/performance/noImgElement: a file on this device.
          <img
            src={cover}
            alt=""
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <Cover
            p={p}
            sizes="(min-width:1280px) 360px, (min-width:640px) 45vw, 100vw"
          />
        )}
        <span
          className={`absolute bottom-2.5 left-2.5 rounded-full px-3 py-1.5 text-sm ${washes[p.category] ?? washes.hangout}`}
        >
          {t.planCategory[p.category] ?? t.planCategory.hangout}
        </span>
        {p.my_role === "requested" && (
          <span className="absolute top-2.5 right-2.5 rounded-full bg-surface px-3 py-1.5 text-sm">
            {t.planRequested}
          </span>
        )}
      </span>
      <span className="block px-2 pt-3.5 pb-2">
        <span className="line-clamp-2 min-h-[2.4em] text-xl leading-[1.2] tracking-[-.02em] [overflow-wrap:anywhere]">
          {p.title || t.planTitleHint}
        </span>
        <span className={`${caption} mt-1.5 block truncate`}>
          {planDay(t, lang, p.date)}, {p.place || t.planAnywhere}
        </span>
        <span className="mt-3.5 block">
          <Seats p={p} />
        </span>
      </span>
    </>
  );
}
