"use client";
import Image from "next/image";
import Link from "next/link";
import {
  type PointerEvent,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import useSWR, { useSWRConfig } from "swr";
import { ApiError, request } from "@/lib/client";
import { fill, time } from "@/lib/format";
import { picture } from "@/lib/photos";
import {
  type Match,
  type Payload,
  type Person,
  pageURL,
  social,
} from "@/lib/social";
import { useHydrated } from "../app/data";
import {
  Avatar,
  Bones,
  caption,
  Empty,
  Failed,
  Heading,
  round,
  Safety,
  Stale,
  useApp,
  Waiting,
} from "../app/kit";
import { Close, Filter, Heart, Undo } from "../icons";
import { usePlan } from "../profile/membership";
import { Button, pill } from "../ui";
import { Filters } from "./filters";
import { Facts, Name, Photos } from "./profile-card";

// Outlives the screen: coming back must not show the same people again.
const kept: { decided: string[]; left?: number } = { decided: [] };

type Decision = { person: Person; like: boolean };

export function DatePage() {
  const { t, me, lang, go, toast } = useApp();
  const { mutate } = useSWRConfig();
  const { tier } = usePlan();
  const [token, page] = useState("");
  const {
    data,
    error,
    isValidating,
    mutate: reload,
  } = useSWR<Payload>(me.visible ? pageURL("discovery", token) : null, {
    revalidateOnFocus: false,
    revalidateIfStale: false,
    keepPreviousData: true,
  });
  const filters = useSWR<Payload>(me.visible ? "discovery/filters" : null, {
    revalidateOnFocus: false,
  });
  const [decided, setDecided] = useState(kept.decided);
  const [remaining, setRemaining] = useState(kept.left);
  function settle(next: (ids: string[]) => string[]) {
    kept.decided = next(kept.decided);
    setDecided(kept.decided);
  }
  function limit(left?: number) {
    kept.left = left;
    setRemaining(left);
  }
  const hydrated = useHydrated();
  const [filtering, filter] = useState(false);
  const [match, meet] = useState<{ match: Match; person: Person }>();
  const [taking, take] = useState(false);
  const queue = useRef<Decision[]>([]),
    sending = useRef(false);
  const list = (data?.profiles ?? []).filter(
    (p) => !decided.includes(p.account_id),
  );
  const person = list[0];
  const left = remaining ?? data?.likes_remaining;
  const filtered = Object.values(filters.data?.filters ?? {}).some((v) =>
    Array.isArray(v) ? v.length : !!v,
  );

  // The next face is ready before the decision on this one.
  const upcoming = list
    .slice(1, 3)
    .flatMap((p) => p.photo_ids?.[0] ?? [])
    .join();
  useEffect(() => {
    const load = () => {
      for (const id of upcoming.split(",").filter(Boolean))
        picture(`photo/${id}`, () => request("photo", { id })).catch(() => {});
    };
    // Not before the photo that is on screen.
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, [upcoming]);
  // Runs out of this page: the next one takes over.
  const next = !person && data?.next_page_token;
  useEffect(() => {
    if (next && next !== token) page(next);
  }, [next, token]);

  /** The next person shows at once. Decisions travel in order behind it, and
   * one that fails brings its person back. */
  async function deliver() {
    if (sending.current) return;
    sending.current = true;
    for (;;) {
      const now = queue.current.shift();
      if (!now) break;
      try {
        const r = await social(now.like ? "likes" : "passes", "POST", {
          account_id: now.person.account_id,
        });
        if (r.likes_remaining != null) limit(r.likes_remaining);
        if (r.match?.id) {
          meet({ match: r.match, person: now.person });
          void mutate("rooms");
        }
        if (now.like) void mutate("likes/received");
      } catch (e) {
        // Someone who left meanwhile is not worth showing again.
        if (e instanceof ApiError && e.status === 404) continue;
        settle((ids) => ids.filter((id) => id !== now.person.account_id));
        if (e instanceof ApiError && e.status === 429 && now.like) {
          limit(0);
          toast(t.emptyLimit);
        } else
          toast(fill(t.decideFailed, { name: now.person.display_name ?? "" }));
      }
    }
    sending.current = false;
  }
  function decide(like: boolean) {
    if (!person || (like && left === 0)) return;
    if (like && left != null && left > 0 && left < 1000) limit(left - 1);
    settle((ids) => [...ids, person.account_id]);
    queue.current.push({ person, like });
    void deliver();
    window.scrollTo(0, 0);
  }
  function restart() {
    settle(() => []);
    limit(undefined);
    if (token) page("");
    else void reload();
  }
  async function rewind() {
    if (tier === "free") {
      go("profile/membership");
      return;
    }
    if (taking) return;
    take(true);
    try {
      await social("passes/rewind", "POST");
      restart();
    } catch (e) {
      toast(
        e instanceof ApiError && [404, 409, 422].includes(e.status)
          ? t.rewindNone
          : t.errorGeneric,
      );
    } finally {
      take(false);
    }
  }
  const actions = me.visible && (
    <>
      <button
        type="button"
        disabled={taking || !tier}
        className={round}
        aria-label={t.rewindLabel}
        title={t.rewindLabel}
        onClick={rewind}
      >
        <Undo />
      </button>
      <button
        type="button"
        className={round}
        aria-label={t.filters}
        title={t.filters}
        onClick={() => filter(true)}
      >
        <Filter />
        {filtered && (
          <span className="absolute top-0.5 right-0.5 size-2.5 rounded-full bg-accent ring-2 ring-surface" />
        )}
      </button>
    </>
  );
  return (
    <div className="mx-auto flex w-full max-w-[1080px] flex-col px-4 pb-6 sm:px-8 lg:h-dvh lg:pb-8 xl:px-10">
      <Heading title={t.navDiscover} actions={actions} />
      {filtering && (
        <Filters
          close={() => filter(false)}
          apply={() => {
            filter(false);
            void filters.mutate();
            restart();
          }}
        />
      )}
      {!me.visible ? (
        <Empty title={t.profileHidden} body={t.hiddenBody}>
          <Link href="/settings" className={pill("primary", true)}>
            {t.settings}
          </Link>
        </Empty>
      ) : person ? (
        <>
          {!!error && <Stale error={error} retry={() => reload()} />}
          <Stage
            key={person.account_id}
            person={person}
            decide={decide}
            still={!decided.length}
            busy={!!match || filtering}
            left={left}
            resets={
              hydrated && data?.likes_reset_at
                ? fill(t.likesResetAt, {
                    time: time(lang, data.likes_reset_at),
                  })
                : undefined
            }
          />
        </>
      ) : error && !data ? (
        <Failed error={error} retry={() => reload()} />
      ) : !data || isValidating || next ? (
        <Waiting>
          <div className="grid gap-6 lg:h-[min(720px,calc(100dvh-140px))] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
            <Bones className="h-[62dvh] rounded-[28px] lg:h-full" />
            <Bones className="hidden rounded-[28px] lg:block" />
          </div>
        </Waiting>
      ) : (
        <Empty
          title={filtered ? t.discoverFilteredEmptyTitle : t.discoverEmptyTitle}
          body={filtered ? t.discoverFilteredEmptyBody : t.discoverEmptyBody}
        >
          {filtered && (
            <Button small onClick={() => filter(true)}>
              {t.discoverFilteredEmptyAction}
            </Button>
          )}
          <Button small secondary onClick={restart}>
            {t.tryAgain}
          </Button>
        </Empty>
      )}
      {match && (
        <Matched
          {...match}
          close={() => meet(undefined)}
          talk={() => go(`chats/matches/${match.match.id}`)}
        />
      )}
    </div>
  );
}

/** One person fills the screen: the photo on one side, their words on the
 * other, and the decision always in reach. */
export function Stage({
  person,
  decide,
  left,
  resets,
  busy,
  still,
}: {
  person: Person;
  decide: (like: boolean) => void;
  left?: number;
  resets?: string;
  busy?: boolean;
  /** Already there when the page opened. */
  still?: boolean;
}) {
  const { t } = useApp();
  const [index, select] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; at: number } | null>(null);
  const [offset, move] = useState(0);
  const total = person.photo_ids?.length ?? 0;
  const out = left === 0;
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (
      busy ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.repeat ||
      document.querySelector("dialog[open]") ||
      (e.target instanceof Element &&
        e.target.closest("input,textarea,select,[contenteditable]"))
    )
      return;
    if (e.key === "ArrowLeft") decide(false);
    else if (e.key === "ArrowRight") decide(true);
    else if (e.key === "ArrowUp" && total > 1) select((index + 1) % total);
    else return;
    e.preventDefault();
  });
  useEffect(() => {
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const release = (e: PointerEvent) => {
    const from = drag.current;
    drag.current = null;
    move(0);
    if (!from || e.type === "pointercancel") return;
    const dx = e.clientX - from.x;
    const quick = Math.abs(dx) / Math.max(1, e.timeStamp - from.at) > 0.6;
    if (Math.abs(dx) > 110 || (quick && Math.abs(dx) > 45)) decide(dx > 0);
  };
  const buttons = (
    <div className="flex items-center justify-center gap-4">
      <button
        type="button"
        aria-label={t.pass}
        className="grid size-16 place-items-center rounded-full border border-divider bg-surface text-foreground shadow-[0_4px_16px_rgb(24_28_37/10%)] transition hover:bg-canvas active:scale-90"
        onClick={() => decide(false)}
      >
        <Close size={30} />
      </button>
      <button
        type="button"
        aria-label={t.like}
        disabled={out}
        className="grid size-16 place-items-center rounded-full bg-accent text-white shadow-[0_4px_16px_rgb(36_71_255/30%)] transition enabled:hover:bg-[#1c3be0] enabled:active:scale-90 disabled:bg-surface-muted disabled:text-foreground-muted disabled:shadow-none"
        onClick={() => decide(true)}
      >
        <Heart size={30} solid />
      </button>
    </div>
  );
  const note = out ? (
    <p className={`${caption} text-center`}>
      {t.emptyLimit} {resets}{" "}
      <Link href="/profile/membership" className="text-accent underline">
        {t.membership}
      </Link>
    </p>
  ) : left != null && left <= 5 ? (
    <p className={`${caption} text-center`}>
      {fill(t.likesLeft, { count: left })}
    </p>
  ) : null;
  return (
    <div
      className={`grid min-h-0 flex-1 gap-5 ${still ? "" : "motion-safe:animate-in motion-safe:fade-in duration-200"} lg:max-h-[760px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-0 lg:overflow-hidden lg:rounded-[28px] lg:bg-surface lg:ring-1 lg:ring-divider/60`}
    >
      <div
        ref={card}
        className="relative touch-pan-y select-none lg:h-full lg:min-h-0"
        style={{
          transform: offset
            ? `translateX(${offset}px) rotate(${offset / 26}deg)`
            : undefined,
          transition: offset ? "none" : "transform 220ms ease-out",
        }}
        onPointerDown={(e) => {
          if (e.isPrimary && e.button === 0)
            drag.current = { x: e.clientX, y: e.clientY, at: e.timeStamp };
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x;
          // A tap on the photo's side is still a tap until it travels.
          if (Math.abs(dx) > 8 && !card.current?.hasPointerCapture(e.pointerId))
            card.current?.setPointerCapture(e.pointerId);
          if (Math.abs(dx) > 8) move(dx);
        }}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <Photos
          person={person}
          index={index}
          select={select}
          className="h-[calc(100dvh-250px)] max-h-[680px] min-h-[320px] w-full rounded-[28px] lg:h-full lg:max-h-none lg:rounded-none"
        >
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-surface-dark/85 to-transparent px-6 pt-28 pb-14 text-white lg:hidden">
            <Name person={person} quiet="text-white/90" />
          </div>
          <div className="absolute top-8 right-3 lg:hidden">
            <Safety
              person={person}
              className="grid size-11 place-items-center rounded-full bg-surface/90 text-foreground"
            />
          </div>
          {Math.abs(offset) > 40 && (
            <span
              aria-hidden="true"
              className={`absolute top-14 rounded-full px-5 py-2.5 text-xl ${offset > 0 ? "left-5 bg-accent text-white" : "right-5 bg-surface text-foreground"}`}
            >
              {offset > 0 ? t.like : t.pass}
            </span>
          )}
        </Photos>
        <div className="absolute inset-x-0 -bottom-8 lg:hidden">{buttons}</div>
      </div>
      <div className="flex min-h-0 min-w-0 flex-col max-lg:pt-6">
        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain lg:px-9 lg:pt-9 lg:pb-6">
          <div className="hidden items-start gap-4 lg:flex">
            <div className="mr-auto min-w-0">
              <Name person={person} className="text-[36px]" />
            </div>
            <Safety person={person} />
          </div>
          <div className="lg:hidden">{note}</div>
          <Facts person={person} />
        </div>
        <div className="hidden space-y-3 border-t border-divider/60 px-9 py-5 lg:block">
          {buttons}
          {note ?? <p className={`${caption} text-center`}>{t.dateKeys}</p>}
        </div>
      </div>
    </div>
  );
}

/** The one loud moment: the app's blue, and the two of you. */
export function Matched({
  person,
  close,
  talk,
}: {
  person: Person;
  close: () => void;
  talk: () => void;
}) {
  const { t, me } = useApp();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    el?.showModal();
    return () => el?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={t.matchTitle}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-[radial-gradient(120%_90%_at_50%_0%,#4a68ff_0%,#2447ff_45%,#173499_100%)] text-white motion-safe:animate-in motion-safe:fade-in duration-300"
    >
      <div className="mx-auto flex min-h-full max-w-md flex-col items-center justify-center gap-6 px-6 py-10 text-center">
        <div className="relative flex motion-safe:animate-in motion-safe:zoom-in-90 duration-500">
          {[me, person].map((p, i) => (
            <span
              key={p.account_id}
              className={`rounded-[28px] bg-white p-2 pb-8 shadow-[0_18px_50px_rgb(17_21_27/30%)] ${i ? "-ml-5 rotate-6" : "z-1 -rotate-6"}`}
            >
              <Avatar person={p} size={148} className="rounded-[20px]!" />
            </span>
          ))}
          <Image
            src="/match_heart_still.png"
            alt=""
            width={96}
            height={96}
            className="absolute -bottom-8 left-1/2 z-2 -translate-x-1/2"
          />
        </div>
        <div className="mt-6">
          <h2 className="text-[44px] leading-none tracking-[-.04em]">
            {t.matchTitle}
          </h2>
          <p className="mt-3 text-lg text-white/90 [overflow-wrap:anywhere]">
            {fill(t.matchBody, { name: person.display_name ?? "" })}
          </p>
        </div>
        <div className="w-full space-y-2">
          <Button
            secondary
            className="w-full border-transparent"
            onClick={talk}
          >
            {t.matchSayHello}
          </Button>
          <button
            type="button"
            className="min-h-[52px] w-full rounded-full hover:bg-white/10 focus-visible:outline-white"
            onClick={close}
          >
            {t.matchKeepLooking}
          </button>
        </div>
      </div>
    </dialog>
  );
}
