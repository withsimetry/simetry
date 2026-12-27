"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import useSWR from "swr";
import useSWRInfinite from "swr/infinite";
import { isoDay, planDay } from "@/lib/format";
import { type Payload, type Plan, pageURL } from "@/lib/social";
import { useHydrated } from "../app/data";
import {
  Bones,
  Empty,
  Failed,
  heading,
  Page,
  Stale,
  useApp,
  Waiting,
} from "../app/kit";
import { CalendarDays, Close, Plus, Search } from "../icons";
import { Button, Chip, field, link, pill } from "../ui";
import { Cover, categories, PlanFace } from "./cover";

const grid = "grid gap-4 sm:grid-cols-2 xl:grid-cols-3 xl:gap-5";
export function PlanCard({ p }: { p: Plan }) {
  return (
    <Link
      href={`/friends/${p.id}`}
      className="block min-w-0 rounded-3xl bg-surface p-2.5 ring-1 ring-divider/60 transition hover:ring-foreground-muted/50"
    >
      <PlanFace p={p} />
    </Link>
  );
}
function TodayCard({ p }: { p: Plan }) {
  const { t } = useApp();
  return (
    <Link
      href={`/friends/${p.id}`}
      className="relative block h-[300px] w-[240px] shrink-0 snap-start overflow-hidden rounded-3xl"
    >
      <Cover p={p} sizes="240px" />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-surface-dark/90 via-surface-dark/55 to-transparent px-4 pt-20 pb-4 text-white">
        <span className="line-clamp-3 text-[22px] leading-[1.15] tracking-[-.02em] [overflow-wrap:anywhere]">
          {p.title}
        </span>
        <span className="mt-1.5 block truncate text-[15px] text-white/90">
          {p.place || t.planAnywhere}
        </span>
      </span>
    </Link>
  );
}

function days() {
  const now = new Date(),
    add = (n: number) => {
      const d = new Date(now);
      d.setDate(now.getDate() + n);
      return isoDay(d);
    };
  const sunday = (7 - now.getDay()) % 7;
  return {
    today: [add(0), add(0)],
    tomorrow: [add(1), add(1)],
    week: [add(0), add(sunday)],
    weekend: [add(Math.max(0, sunday - 1)), add(sunday)],
  };
}

/** What is being looked for lives in the address, so back, reload and a copied
 * link all show the same plans. */
export function PlansPage() {
  const { t, lang } = useApp();
  const params = useSearchParams();
  const mine = params.get("view") === "mine",
    query = params.get("q") ?? "",
    category = params.get("category") ?? "",
    from = params.get("from") ?? "",
    to = params.get("to") ?? from;
  const [draft, type] = useState(query);
  function set(next: Record<string, string>) {
    const now = new URLSearchParams(params);
    for (const [k, v] of Object.entries(next))
      v ? now.set(k, v) : now.delete(k);
    window.history.replaceState(
      null,
      "",
      now.size ? `/friends?${now}` : "/friends",
    );
  }
  const search = new URLSearchParams({
    page_size: mine ? "50" : "24",
    ...(mine
      ? { mine: "true" }
      : {
          ...(query ? { query } : {}),
          ...(category ? { categories: category } : {}),
          ...(from ? { date_from: from, date_to: to } : {}),
        }),
  });
  const hydrated = useHydrated();
  const {
    data: read,
    error,
    mutate,
    size,
    setSize,
    isValidating,
  } = useSWRInfinite<Payload>(
    (i, prev) =>
      i && !prev?.next_page_token
        ? null
        : pageURL(`plans?${search}`, prev?.next_page_token ?? ""),
    { revalidateFirstPage: true, revalidateOnFocus: false },
  );
  const data = hydrated ? read : undefined;
  const seen = new Set<string>();
  const list = (data ?? [])
    .flatMap((page) => page.plans ?? [])
    .filter((p) => !seen.has(p.id) && seen.add(p.id));
  const more = !!data?.at(-1)?.next_page_token;
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = end.current;
    if (!el || !more || isValidating || error) return;
    const watch = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setSize(size + 1),
      { rootMargin: "500px" },
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, [more, isValidating, error, size, setSize]);
  // The box waits for a pause before it searches.
  const typed = draft.trim();
  // biome-ignore lint/correctness/useExhaustiveDependencies: only typing starts a search.
  useEffect(() => {
    if (typed === query) return;
    const timer = setTimeout(() => set({ q: typed }), 350);
    return () => clearTimeout(timer);
  }, [typed]);
  const filtered = !!(query || category || from);
  const today = isoDay(new Date());
  // Asked for by itself: the newest plans come first in the list, so one posted
  // last week for today would be pages away.
  const shelf = useSWR<Payload>(
    mine || filtered
      ? null
      : `plans?page_size=24&date_from=${today}&date_to=${today}`,
    { revalidateOnFocus: false },
  );
  const now = mine || filtered ? [] : (shelf.data?.plans ?? []);
  const rest = list.filter((p) => !now.some((n) => n.id === p.id));
  const span = days();
  const clear = () => {
    type("");
    set({ q: "", category: "", from: "", to: "" });
  };
  const past = (p: Plan) =>
    p.status === "ended" ||
    p.status === "cancelled" ||
    (!!p.date && p.date < today);
  const needs = (p: Plan) =>
    !past(p) &&
    p.my_role === "host" &&
    p.status !== "locked" &&
    !!p.requests?.length;
  const groups = [
    { title: t.planNeedsYou, plans: list.filter(needs) },
    { title: t.planComingUp, plans: list.filter((p) => !past(p) && !needs(p)) },
    { title: t.planPast, plans: list.filter(past) },
  ];
  return (
    <Page
      title={t.navPlans}
      actions={
        <Link href="/friends/new" className={pill("primary", true)}>
          <Plus size={20} />
          {t.planNew}
        </Link>
      }
    >
      <div className="mb-5 flex gap-6 border-b border-divider">
        {[t.planExplore, t.planYours].map((title, i) => (
          <button
            type="button"
            key={title}
            aria-pressed={mine === !!i}
            onClick={() => set({ view: i ? "mine" : "" })}
            className="-mb-px min-h-12 border-b-[3px] border-transparent text-[17px] text-foreground-muted hover:text-foreground aria-pressed:border-accent aria-pressed:text-foreground"
          >
            {title}
          </button>
        ))}
      </div>
      {!mine && (
        <div className="mb-7 space-y-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative lg:w-80">
              <Search
                size={20}
                className="pointer-events-none absolute top-3.5 left-4 text-foreground-muted"
              />
              <input
                className={`${field} pr-11 pl-11 [&::-webkit-search-cancel-button]:hidden`}
                value={draft}
                type="search"
                maxLength={80}
                placeholder={t.planSearch}
                aria-label={t.planSearch}
                onChange={(e) => type(e.target.value)}
              />
              {draft && (
                <button
                  type="button"
                  aria-label={t.planClearFilters}
                  className="absolute top-0 right-0 grid size-12 place-items-center text-foreground-muted"
                  onClick={() => type("")}
                >
                  <Close size={18} />
                </button>
              )}
            </div>
            <fieldset
              aria-label={t.planWhenTitle}
              className="-mx-5 flex min-w-0 items-center gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
            >
              {(
                [
                  ["today", t.planToday],
                  ["tomorrow", t.planTomorrow],
                  ["week", t.planThisWeek],
                  ["weekend", t.planThisWeekend],
                ] as const
              ).map(([id, name]) => {
                const on =
                  !!from &&
                  span[id][0] === from &&
                  span[id][1] === to &&
                  (id === "today" || from !== to || id === "tomorrow");
                return (
                  <Chip
                    key={id}
                    selected={on}
                    onClick={() =>
                      set(
                        on
                          ? { from: "", to: "" }
                          : { from: span[id][0], to: span[id][1] },
                      )
                    }
                  >
                    {name}
                  </Chip>
                );
              })}
              <DateChip
                value={
                  from &&
                  from === to &&
                  from !== span.today[0] &&
                  from !== span.tomorrow[0]
                    ? from
                    : ""
                }
                label={(v) => (v ? planDay(t, lang, v) : t.planWhenTitle)}
                pick={(v) => set({ from: v, to: v })}
              />
            </fieldset>
          </div>
          <fieldset
            aria-label={t.planCategoryTitle}
            className="-mx-5 flex min-w-0 gap-2 overflow-x-auto px-5 py-1 whitespace-nowrap [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
          >
            <Chip selected={!category} onClick={() => set({ category: "" })}>
              {t.planAll}
            </Chip>
            {categories.map((c) => (
              <Chip
                key={c}
                selected={category === c}
                onClick={() => set({ category: category === c ? "" : c })}
              >
                {t.planCategory[c]}
              </Chip>
            ))}
          </fieldset>
        </div>
      )}
      {!!data && <Stale error={error} retry={() => mutate()} />}
      {!data || (shelf.isLoading && !shelf.data) ? (
        error ? (
          <Failed error={error} retry={() => mutate()} />
        ) : (
          <Waiting>
            <div className={grid}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="rounded-3xl bg-surface p-2.5 ring-1 ring-divider/60"
                >
                  <Bones className="aspect-[1.6] rounded-[18px]" />
                  <Bones className="mx-2 mt-4 h-5 w-3/4 rounded-full" />
                  <Bones className="mx-2 mt-3 mb-14 h-4 w-1/2 rounded-full" />
                </div>
              ))}
            </div>
          </Waiting>
        )
      ) : !list.length ? (
        <Empty
          art={filtered && !mine ? "magnifier" : "plan_hangout"}
          title={
            mine
              ? t.planEmptyTitle
              : filtered
                ? t.planNoMatches
                : t.planExploreEmpty
          }
          body={filtered && !mine ? t.planNoMatchesBody : t.planEmptyBody}
        >
          {filtered && !mine ? (
            <Button small secondary onClick={clear}>
              {t.planClearFilters}
            </Button>
          ) : (
            <Link href="/friends/new" className={pill("primary", true)}>
              {t.planNew}
            </Link>
          )}
        </Empty>
      ) : mine ? (
        <div className="space-y-10">
          {groups.map(({ title, plans }) =>
            plans.length ? (
              <section key={title}>
                <h2 className={`${heading} mb-4`}>{title}</h2>
                <div className={grid}>
                  {plans.map((p) => (
                    <PlanCard key={p.id} p={p} />
                  ))}
                </div>
              </section>
            ) : null,
          )}
        </div>
      ) : (
        <>
          {now.length > 0 && (
            <section className="mb-9">
              <h2 className={`${heading} mb-4`}>{t.planHappeningToday}</h2>
              <div className="-mx-5 flex snap-x gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:thin] sm:mx-0 sm:scroll-px-0 sm:px-0">
                {now.map((p) => (
                  <TodayCard key={p.id} p={p} />
                ))}
              </div>
            </section>
          )}
          {rest.length > 0 && (
            <section>
              {now.length > 0 && (
                <h2 className={`${heading} mb-4`}>{t.planOtherDays}</h2>
              )}
              {filtered && (
                <button
                  type="button"
                  className={`${link} mb-4`}
                  onClick={clear}
                >
                  {t.planClearFilters}
                </button>
              )}
              <div className={grid}>
                {rest.map((p) => (
                  <PlanCard key={p.id} p={p} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
      {more && (
        <div ref={end} className="flex justify-center pt-8">
          <Button
            small
            secondary
            busy={isValidating}
            onClick={() => setSize(size + 1)}
          >
            {t.more}
          </Button>
        </div>
      )}
    </Page>
  );
}
function DateChip({
  value,
  label,
  pick,
}: {
  value: string;
  label: (value: string) => string;
  pick: (value: string) => void;
}) {
  const { t } = useApp();
  return (
    <span className="relative inline-flex">
      <span
        className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-[15px] whitespace-nowrap ${value ? "border-accent bg-accent-soft text-accent-deep" : "border-divider bg-surface"}`}
      >
        <CalendarDays size={18} />
        {label(value)}
      </span>
      <input
        type="date"
        aria-label={t.planWhenTitle}
        min={isoDay(new Date())}
        className="peer absolute inset-0 w-full cursor-pointer opacity-0"
        value={value}
        onClick={(e) => {
          try {
            e.currentTarget.showPicker?.();
          } catch {}
        }}
        onChange={(e) => pick(e.target.value)}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full outline-offset-4 outline-accent peer-focus-visible:outline-3"
      />
    </span>
  );
}
