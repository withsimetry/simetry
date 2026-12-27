import { Heart, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import Image from "next/image";
import { type ReactNode, useRef, useState } from "react";
import useSWR, { useSWRConfig } from "swr";
import directory from "@/lib/campuses.json";
import { campus, type Person, pageURL, social } from "@/lib/social";
import { goals, interests, Photo } from "../setup";
import { Button, Chip, field, Label, link } from "../ui";
import { usePlan } from "./membership";
import {
  Bar,
  caption,
  Empty,
  Safety,
  Sheet,
  State,
  tool,
  useAction,
  useApp,
} from "./shared";

function Filters({ close, apply }: { close: () => void; apply: () => void }) {
  const { t } = useApp(),
    a = useAction();
  const { data, error, mutate } = useSWR("discovery/filters", (s: string) =>
    social(s),
  );
  const { tier } = usePlan();
  const plus = tier === "prime" || tier === "plus";
  const [heights, change] = useState<Record<string, number>>({});
  const [edits, edit] = useState<Record<string, string[]>>({});
  const low =
    heights.min_height_cm ?? Number(data?.filters?.min_height_cm ?? 0);
  const high =
    heights.max_height_cm ?? Number(data?.filters?.max_height_cm ?? 0);
  const invalid =
    plus &&
    ([low, high].some(
      (n) => n !== 0 && (!Number.isInteger(n) || n < 90 || n > 250),
    ) ||
      (low > 0 && high > 0 && low > high));
  return (
    <Sheet title={t.filters} close={close}>
      {data && !error ? (
        <>
          {(["looking_for", "interests"] as const).map((key) => {
            const values =
              edits[key] ?? (data.filters?.[key] as string[] | undefined) ?? [];
            return (
              <div key={key} className="space-y-3">
                <h3>
                  {key === "interests"
                    ? t.profileInterests
                    : t.onboardingGoalTitle}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    ...new Set([
                      ...(key === "interests" ? interests : goals),
                      ...values,
                    ]),
                  ].map((id) => (
                    <Chip
                      key={id}
                      selected={values.includes(id)}
                      onClick={() =>
                        edit({
                          ...edits,
                          [key]: values.includes(id)
                            ? values.filter((v) => v !== id)
                            : [...values, id],
                        })
                      }
                    >
                      {(t.choiceLabel as Record<string, string>)[id] ?? id}
                    </Chip>
                  ))}
                </div>
              </div>
            );
          })}
          {plus && (
            <>
              <Label title={t.universityFilter}>
                <select
                  multiple
                  size={5}
                  className="w-full bg-canvas p-3 rounded-2xl"
                  value={edits.campus_ids ?? data.filters?.campus_ids ?? []}
                  onChange={(e) =>
                    edit({
                      ...edits,
                      campus_ids: Array.from(
                        e.target.selectedOptions,
                        (o) => o.value,
                      ),
                    })
                  }
                >
                  {Object.entries(directory).map(([id, name]) => (
                    <option key={id} className="p-2 rounded-xl" value={id}>
                      {name}
                    </option>
                  ))}
                </select>
              </Label>
              <div className="grid grid-cols-2 gap-3">
                {["min_height_cm", "max_height_cm"].map((k, i) => (
                  <Label key={k} title={i ? t.heightTo : t.heightFrom}>
                    <input
                      className={field}
                      type="number"
                      min={90}
                      max={250}
                      value={(heights[k] ?? Number(data.filters?.[k])) || ""}
                      onChange={(e) =>
                        change({ ...heights, [k]: Number(e.target.value) })
                      }
                    />
                  </Label>
                ))}
              </div>
            </>
          )}
          <button
            type="button"
            className={link}
            onClick={() => {
              edit({
                looking_for: [],
                interests: [],
                ...(plus ? { campus_ids: [] } : {}),
              });
              change(plus ? { min_height_cm: 0, max_height_cm: 0 } : {});
            }}
          >
            {t.planClearFilters}
          </button>
          {invalid && (
            <p role="alert" className="text-red-700">
              {t.invalid}
            </p>
          )}
          {a.error}
          <Button
            disabled={invalid}
            busy={a.busy}
            onClick={() =>
              a.run(async () => {
                await social("discovery/filters", "PUT", {
                  filters: plus
                    ? { ...data.filters, ...edits, ...heights }
                    : {
                        ...data.filters,
                        looking_for:
                          edits.looking_for ?? data.filters?.looking_for,
                        interests: edits.interests ?? data.filters?.interests,
                      },
                });
                await mutate();
                apply();
              })
            }
          >
            {t.save}
          </Button>
        </>
      ) : (
        <State error={error} retry={mutate} />
      )}
    </Sheet>
  );
}
export function Portrait({
  person,
  decide,
  extra,
  actions,
}: {
  extra?: ReactNode;
  actions?: ReactNode;
  person: Person;
  decide?: (like: boolean) => void;
}) {
  const { t } = useApp(),
    [index, select] = useState(0),
    [offset, move] = useState(0),
    start = useRef<number | null>(null);
  const ids = person.photo_ids ?? [],
    details = person.details;
  const identity = (
    <>
      <h2 className="text-[34px] @min-[640px]:text-[38px] leading-tight tracking-tight [overflow-wrap:anywhere]">
        {person.display_name}
      </h2>
      <p className="@min-[640px]:text-foreground-muted">
        {campus(person.campus_id)}
      </p>
    </>
  );
  return (
    <div className="@container">
      <div className="grid @min-[640px]:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] gap-5 @min-[640px]:gap-9 @min-[840px]:gap-12">
        <div className="min-w-0 self-start @min-[640px]:sticky @min-[640px]:top-24">
          <div
            className="relative overflow-hidden rounded-[28px] bg-surface-muted aspect-[4/5] max-h-[min(58svh,550px)] @min-[640px]:max-h-[clamp(330px,calc(100svh-300px),620px)] w-full touch-pan-y select-none motion-safe:transition-transform duration-100"
            style={{
              transform: `translateX(${offset}px) rotate(${offset / 22}deg)`,
            }}
            onPointerDown={(e) => {
              if (
                decide &&
                e.isPrimary &&
                e.button === 0 &&
                !(e.target instanceof Element && e.target.closest("button"))
              ) {
                start.current = e.clientX;
                e.currentTarget.setPointerCapture(e.pointerId);
              }
            }}
            onPointerMove={(e) => {
              if (start.current !== null)
                move(Math.min(140, Math.max(-140, e.clientX - start.current)));
            }}
            onPointerCancel={() => {
              start.current = null;
              move(0);
            }}
            onPointerUp={(e) => {
              if (start.current === null) return;
              const delta = e.clientX - start.current;
              start.current = null;
              move(0);
              if (Math.abs(delta) > 90) decide?.(delta > 0);
            }}
          >
            {ids[index] && (
              <div className="absolute inset-0 pointer-events-none">
                <Photo key={ids[index]} id={ids[index]} t={t} />
              </div>
            )}
            <div className="absolute inset-0 bg-linear-to-t from-black/75 @min-[640px]:from-transparent via-transparent to-black/20 pointer-events-none" />
            {ids.length > 1 && (
              <div className="absolute top-2 inset-x-3 flex gap-1">
                {ids.map((id, i) => (
                  <button
                    key={id}
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    aria-label={`${t.slide} ${i + 1}`}
                    className="flex-1 py-3"
                    onClick={() => select(i)}
                  >
                    <span
                      className={`block h-1 rounded-full ${i === index ? "bg-white" : "bg-white/40"}`}
                    />
                  </button>
                ))}
              </div>
            )}
            <div
              className={`absolute right-4 ${ids.length > 1 ? "top-12" : "top-4"}`}
              onPointerDown={(e) => e.stopPropagation()}
            >
              <Safety person={person} />
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none @min-[640px]:hidden">
              {identity}
            </div>
            {Math.abs(offset) > 35 && (
              <span className="absolute left-5 top-12 bg-white text-accent rounded-full p-3">
                {offset > 0 ? t.like : t.pass}
              </span>
            )}
          </div>
          {actions}
        </div>
        <div className="space-y-6 @min-[640px]:py-4 min-w-0 [overflow-wrap:anywhere]">
          <div className="hidden @min-[640px]:block space-y-1">{identity}</div>
          {person.bio && (
            <p className="text-xl @min-[640px]:text-[22px] leading-snug whitespace-pre-wrap tracking-tight">
              {person.bio}
            </p>
          )}
          {[details?.looking_for, details?.interests].map((values, i) =>
            values?.length ? (
              <div key={i ? t.profileInterests : t.onboardingGoalTitle}>
                <h3 className={`${caption} mb-3`}>
                  {i ? t.profileInterests : t.onboardingGoalTitle}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {values.map((value) => (
                    <span
                      key={value}
                      className="text-[15px] px-4 py-2.5 rounded-full bg-surface-muted"
                    >
                      {(t.choiceLabel as Record<string, string>)[value] ??
                        value}
                    </span>
                  ))}
                </div>
              </div>
            ) : null,
          )}
          {details?.prompts?.map((p) => (
            <div
              key={p.prompt_id}
              className="bg-canvas p-5 rounded-3xl space-y-2"
            >
              <p className={caption}>
                {(t.promptQuestion as Record<string, string>)[p.prompt_id]}
              </p>
              <p className="text-xl">{p.answer}</p>
            </div>
          ))}
          {extra}
          {ids.length > 1 && (
            <div className="flex gap-2 flex-wrap">
              {ids.map((id, i) => (
                <button
                  type="button"
                  key={id}
                  aria-label={`${t.slide} ${i + 1}`}
                  aria-pressed={i === index}
                  onClick={() => select(i)}
                  className="relative size-14 rounded-2xl overflow-hidden aria-pressed:ring-2 ring-accent ring-offset-2"
                >
                  <Photo thumbnail id={id} t={t} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
export function People({ likes }: { likes: boolean }) {
  const { t, go, me } = useApp(),
    a = useAction();
  const { mutate: refresh } = useSWRConfig();
  const { tier } = usePlan();
  const [hidden, hide] = useState<string[]>([]),
    [chosen, choose] = useState<Person>(),
    [filters, filter] = useState(false),
    [match, show] = useState(""),
    [token, page] = useState(""),
    [remaining, limit] = useState<number>();
  const path = likes ? "likes/received" : pageURL("discovery", token);
  const { data, error, mutate } = useSWR(
    likes || me.visible ? path : null,
    (s: string) => social(s),
    {
      revalidateOnFocus: false,
      revalidateOnMount: true,
    },
  );
  const list = (likes && !data?.revealed ? [] : (data?.profiles ?? [])).filter(
    (p) => !hidden.includes(p.account_id),
  );
  const person = likes
    ? list.find((p) => p.account_id === chosen?.account_id)
    : list[0];
  const left = remaining ?? data?.likes_remaining;
  function decide(like: boolean) {
    if (!person || a.busy || (like && left === 0)) return;
    a.run(async () => {
      const r = await social(like ? "likes" : "passes", "POST", {
        account_id: person.account_id,
      });
      if (r.likes_remaining != null) limit(r.likes_remaining);
      hide([...hidden, person.account_id]);
      window.scrollTo(0, 0);
      choose(undefined);
      if (r.match?.id) show(r.match.id);
      if (!likes) void refresh("likes/received");
      if (likes) void mutate();
      else if (list.length === 1 && data?.next_page_token)
        page(data.next_page_token);
    });
  }
  const reset = () => {
    page("");
    filter(false);
    hide([]);
    limit(undefined);
    if (!token) void mutate();
  };
  return (
    <>
      <Bar
        title={likes ? t.navLikedYou : t.navDiscover}
        back={likes && person ? () => choose(undefined) : undefined}
      >
        {!likes && (
          <>
            <button
              type="button"
              disabled={a.busy}
              className={tool}
              aria-label={t.rewindLabel}
              title={t.rewindLabel}
              onClick={() =>
                a.run(async () => {
                  if (tier === "free") {
                    go("profile/membership");
                    return;
                  }
                  await social("passes/rewind", "POST");
                  reset();
                })
              }
            >
              <RotateCcw size={20} />
            </button>
            <button
              type="button"
              className={tool}
              aria-label={t.filters}
              onClick={() => filter(true)}
            >
              <SlidersHorizontal size={20} />
            </button>
          </>
        )}
      </Bar>
      {filters && <Filters close={() => filter(false)} apply={reset} />}
      {a.error}
      {!me.visible && !likes ? (
        <Empty title={t.profileHidden}>
          <Button onClick={() => go("profile/edit")}>{t.profileEdit}</Button>
        </Empty>
      ) : error || !data ? (
        <State error={error} retry={mutate} />
      ) : likes && !data.revealed && data.total ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {data.previews?.map((preview, i) => (
              <div
                key={preview.slice(-32) + String(i)}
                className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-canvas"
              >
                <Image
                  unoptimized
                  src={`data:image/jpeg;base64,${preview}`}
                  fill
                  alt=""
                  className="object-cover blur-xl scale-125"
                />
              </div>
            ))}
          </div>
          <Empty
            art="match_heart"
            title={`${t.likesUnlockTitle} · ${data.total}`}
            body={t.hiddenLikes}
          >
            <Button onClick={() => go("profile/membership")}>
              {t.membership}
            </Button>
          </Empty>
        </>
      ) : !list.length ? (
        <Empty
          title={likes ? t.likesEmptyTitle : t.discoverEmptyTitle}
          body={likes ? t.likesEmptyBody : t.discoverEmptyBody}
        >
          <Button
            secondary
            onClick={() =>
              data.next_page_token ? page(data.next_page_token ?? "") : reset()
            }
          >
            {data.next_page_token ? t.more : t.tryAgain}
          </Button>
        </Empty>
      ) : likes && !person ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {list.map((p) => (
            <button
              type="button"
              className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface-muted"
              aria-label={p.display_name}
              key={p.account_id}
              onClick={() => choose(p)}
            >
              {p.photo_ids?.[0] && (
                <Photo t={t} thumbnail id={p.photo_ids[0]} />
              )}
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent pt-10 px-3 pb-4 text-lg text-white truncate">
                {p.display_name}
              </span>
            </button>
          ))}
        </div>
      ) : person ? (
        <Portrait
          key={person.account_id}
          person={person}
          decide={decide}
          actions={
            <div className="pt-4">
              {left === 0 && (
                <p className={`${caption} text-center mb-2`}>{t.emptyLimit}</p>
              )}
              <div className="flex gap-6 justify-center">
                {[false, true].map((like) => (
                  <button
                    type="button"
                    aria-label={like ? t.like : t.pass}
                    key={String(like)}
                    className={`grid size-14 md:size-16 place-items-center rounded-full transition motion-safe:hover:scale-105 active:scale-90 shadow-sm disabled:opacity-50 ${like ? "bg-accent text-white" : "bg-white border border-black/10"}`}
                    disabled={a.busy || (like && left === 0)}
                    onClick={() => decide(like)}
                  >
                    {like ? (
                      <Heart size={30} fill="currentColor" />
                    ) : (
                      <X size={30} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          }
        />
      ) : null}
      {match && (
        <Sheet title={t.matchTitle} close={() => show("")}>
          <Image
            src="/match_heart_still.png"
            alt=""
            width={140}
            height={140}
            className="mx-auto"
          />
          <Button onClick={() => go(`chats/matches/${match}`)}>
            {t.matchSayHello}
          </Button>
          <Button secondary onClick={() => show("")}>
            {t.matchKeepLooking}
          </Button>
        </Sheet>
      )}
    </>
  );
}
