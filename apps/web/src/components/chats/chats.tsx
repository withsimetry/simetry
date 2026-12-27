"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useSWRConfig } from "swr";
import { ApiError } from "@/lib/client";
import { fill, when } from "@/lib/format";
import { type Message, type Person, social } from "@/lib/social";
import { type Room, usePerson, useRooms } from "../app/data";
import {
  Avatar,
  Bones,
  Empty,
  Failed,
  heading,
  Stale,
  useApp,
  Waiting,
} from "../app/kit";
import { Close, Search } from "../icons";
import { useNear } from "../photo";
import { PlanPic } from "../plans/cover";
import { Chip, field, pill } from "../ui";
import { draft, useOutbox } from "./outbox";

export function said(t: ReturnType<typeof useApp>["t"], m: Message) {
  if (m.body) return m.body;
  return m.media_type?.startsWith("video") ? t.chatVideo : t.chatPhoto;
}

/** Names are only read for the rows on screen. Looking for one reads the rest,
 * slowly enough to leave room for everything else in the gateway's minute. */
function useNames(rooms: Room[], wanted: boolean) {
  const { cache, mutate } = useSWRConfig();
  const [round, count] = useState({ n: 0, refused: false });
  const ids = rooms.flatMap((r) => (r.partner ? [r.partner] : []));
  const name = (id: string) =>
    cache.get(`profiles/${id}`)?.data as Person | null | undefined;
  const missing = ids.filter((id) => name(id) === undefined);
  const next = missing.slice(0, 4).join();
  useEffect(() => {
    if (!wanted || !next) return;
    let active = true;
    // A new round starts even if every name was refused, only later.
    const timer = setTimeout(
      async () => {
        let refused = false;
        await Promise.all(
          next.split(",").map(async (id) => {
            const person = await social(`profiles/${id}`)
              .then((r) => r.profile ?? null)
              .catch((e) =>
                e instanceof ApiError && e.status === 404 ? null : undefined,
              );
            if (person === undefined) refused = true;
            else await mutate(`profiles/${id}`, person, { revalidate: false });
          }),
        );
        if (active) count(({ n }) => ({ n: n + 1, refused }));
      },
      round.refused ? 15000 : 1500,
    );
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [wanted, next, mutate, round]);
  return { name, done: ids.length - missing.length, total: ids.length };
}

function Row({ room, here }: { room: Room; here: boolean }) {
  const { t, lang, me } = useApp();
  const box = useRef<HTMLLIElement>(null);
  const near = useNear(box, !room.partner);
  const { data: person } = usePerson(near ? room.partner : undefined);
  const unsent = useOutbox(room.path);
  if (room.partner && person === null) return null;
  const last = room.summary?.last_message;
  const words = here ? "" : draft.read(room.path);
  const unread =
    !here && (room.summary?.has_unread_incoming ?? room.summary?.unread);
  const name =
    room.plan?.title ??
    (person ? person.display_name || t.chatsMemberFallback : "");
  const sender = [room.plan?.host, ...(room.plan?.members ?? [])].find(
    (p) => p?.account_id === last?.sender_id,
  )?.display_name;
  return (
    <li ref={box}>
      <Link
        href={`/chats/${room.path}`}
        aria-current={here ? "page" : undefined}
        className="flex h-[76px] items-center gap-3 rounded-2xl px-3 transition-colors hover:bg-canvas aria-[current]:bg-accent-soft"
      >
        {room.plan ? (
          <PlanPic p={room.plan} />
        ) : (
          <Avatar person={person} size={52} />
        )}
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-3">
            {name ? (
              <span className="min-w-0 flex-1 truncate text-[17px]">
                {name}
              </span>
            ) : (
              <span className="min-w-0 flex-1">
                <Bones className="h-4 w-28 rounded-full" />
              </span>
            )}
            {last && (
              <time
                dateTime={last.sent_at}
                className={`shrink-0 text-xs ${unread ? "text-accent" : "text-foreground-muted"}`}
              >
                {when(t, lang, last.sent_at)}
              </time>
            )}
          </span>
          <span className="mt-0.5 flex items-center gap-2 text-[15px]">
            {unsent.some((l) => l.failed) ? (
              <span className="truncate text-destructive">{t.chatNotSent}</span>
            ) : words ? (
              <span className="truncate text-foreground-muted">
                <span className="text-accent">{t.chatDraft}:</span> {words}
              </span>
            ) : (
              <span
                className={`min-w-0 flex-1 truncate ${unread ? "text-foreground" : "text-foreground-muted"}`}
              >
                {!last
                  ? t.chatsNewMatchHint
                  : last.sender_id === me.account_id
                    ? fill(t.chatsYou, { message: said(t, last) })
                    : room.plan
                      ? fill(t.chatsGroupPreview, {
                          name: sender ?? t.groupFormerMember,
                          message: said(t, last),
                        })
                      : said(t, last)}
              </span>
            )}
            {unread && (
              <span className="ml-auto size-2.5 shrink-0 rounded-full bg-accent">
                <span className="sr-only">{t.unread}</span>
              </span>
            )}
          </span>
        </span>
      </Link>
    </li>
  );
}
function NewMatch({ room, here }: { room: Room; here: boolean }) {
  const { t } = useApp();
  const box = useRef<HTMLLIElement>(null);
  const { data: person } = usePerson(useNear(box) ? room.partner : undefined);
  if (person === null) return null;
  return (
    <li ref={box} className="w-[76px] shrink-0">
      <Link
        href={`/chats/${room.path}`}
        aria-current={here ? "page" : undefined}
        className="grid justify-items-center gap-1.5 rounded-2xl py-2 text-sm hover:bg-canvas aria-[current]:bg-accent-soft"
      >
        <Avatar
          person={person}
          size={60}
          className="ring-2 ring-accent ring-offset-2 ring-offset-surface"
        />
        <span className="mt-0.5 max-w-full truncate px-1">
          {person ? person.display_name || t.chatsMemberFallback : "…"}
        </span>
      </Link>
    </li>
  );
}

/** The list stays put beside whichever chat is open. */
export function Chats({ children }: { children: ReactNode }) {
  const { t, me } = useApp();
  const open = usePathname().replace(/^\/chats\/?/, "");
  const { rooms, ready, error, refresh } = useRooms(true);
  const [query, search] = useState("");
  const [kind, pick] = useState<"all" | "turn" | "groups">("all");
  const words = query.trim().toLowerCase();
  const names = useNames(rooms, !!words);
  const turn = (r: Room) => {
    const last = r.summary?.last_message;
    return !!last && last.sender_id !== me.account_id;
  };
  const list = rooms.filter(
    (r) =>
      (kind === "all" || (kind === "groups" ? r.plan : turn(r))) &&
      (!words ||
        (r.plan?.title ?? names.name(r.partner ?? "")?.display_name ?? "")
          .toLowerCase()
          .includes(words)),
  );
  const fresh = (r: Room) => !r.plan && !r.summary?.last_message;
  const hello = words || kind !== "all" ? [] : list.filter(fresh);
  const none = ready && !rooms.length && !open;
  const talks = list.filter((r) => !hello.includes(r));
  return (
    <div className="flex h-dvh">
      <title>{`${t.navChats} · Simetry`}</title>
      <section
        aria-label={t.navChats}
        className={`flex w-full min-w-0 flex-col bg-surface ${none ? "bg-canvas!" : "md:w-[320px] md:shrink-0 md:border-r md:border-divider/70 lg:w-[360px]"} ${open ? "max-md:hidden" : "max-md:pb-[calc(65px+env(safe-area-inset-bottom))]"}`}
      >
        <div className="space-y-3 px-5 pt-5 pb-3 md:pt-7">
          <h1 className="text-[28px] leading-[1.15] tracking-[-.03em] md:text-[32px]">
            {t.navChats}
          </h1>
          {!(ready && !rooms.length) && (
            <>
              <div className="relative">
                <Search
                  size={20}
                  className="pointer-events-none absolute top-3.5 left-4 text-foreground-muted"
                />
                <input
                  type="search"
                  className={`${field} pr-11 pl-11 [&::-webkit-search-cancel-button]:hidden`}
                  placeholder={t.chatsSearchHint}
                  aria-label={t.chatsSearchHint}
                  value={query}
                  maxLength={80}
                  onChange={(e) => search(e.target.value)}
                />
                {query && (
                  <button
                    type="button"
                    aria-label={t.planClearFilters}
                    className="absolute top-0 right-0 grid size-12 place-items-center text-foreground-muted"
                    onClick={() => search("")}
                  >
                    <Close size={18} />
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ["all", t.planAll],
                    ["turn", t.chatsFilterYourTurn],
                    ["groups", t.chatsFilterGroups],
                  ] as const
                ).map(([id, name]) => (
                  <Chip
                    key={id}
                    selected={kind === id}
                    onClick={() => pick(id)}
                  >
                    {name}
                  </Chip>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-4">
          {ready && !!error && (
            <div className="px-2">
              <Stale error={error} retry={refresh} />
            </div>
          )}
          {!ready ? (
            error ? (
              <Failed error={error} retry={refresh} />
            ) : (
              <Waiting>
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="flex h-[76px] items-center gap-3 px-3"
                  >
                    <Bones className="size-[52px] rounded-full" />
                    <span className="flex-1 space-y-2">
                      <Bones className="h-4 w-1/2 rounded-full" />
                      <Bones className="h-3.5 w-4/5 rounded-full" />
                    </span>
                  </div>
                ))}
              </Waiting>
            )
          ) : !rooms.length ? (
            <Empty
              title={t.chatsEmptyTitle}
              body={t.chatsEmptyBody}
              art="wave_hand"
            >
              <Link href="/date" className={pill("primary", true)}>
                {t.navDiscover}
              </Link>
              <Link href="/friends" className={pill("secondary", true)}>
                {t.navPlans}
              </Link>
            </Empty>
          ) : (
            <>
              {hello.length > 0 && (
                <>
                  <h2 className={`${heading} px-3 pt-2`}>
                    {t.chatsNewMatches}
                  </h2>
                  <ul className="flex gap-1 overflow-x-auto px-2 pt-2 pb-3 [scrollbar-width:thin]">
                    {hello.map((r) => (
                      <NewMatch key={r.id} room={r} here={open === r.path} />
                    ))}
                  </ul>
                </>
              )}
              {hello.length > 0 && talks.length > 0 && (
                <h2 className={`${heading} px-3 pt-2 pb-1`}>{t.chatsDirect}</h2>
              )}
              {hello.length > 0 && !talks.length && (
                <p className="px-3 text-foreground-muted">
                  {t.chatsSayHiPrompt}
                </p>
              )}
              <ul>
                {talks.map((r) => (
                  <Row key={r.id} room={r} here={open === r.path} />
                ))}
              </ul>
              {words && names.done < names.total ? (
                <p
                  aria-live="polite"
                  className="px-3 py-4 text-sm text-foreground-muted"
                >
                  {fill(t.chatsSearching, {
                    done: names.done,
                    total: names.total,
                  })}
                </p>
              ) : (
                !list.length && (
                  <p
                    aria-live="polite"
                    className="px-3 py-8 text-center text-foreground-muted"
                  >
                    {words
                      ? fill(t.chatsNoResults, { query: query.trim() })
                      : t.noResults}
                  </p>
                )
              )}
            </>
          )}
        </div>
      </section>
      <div
        className={`min-w-0 flex-1 ${none ? "hidden" : open ? "" : "max-md:hidden"}`}
      >
        {children}
      </div>
    </div>
  );
}
export function NoChat() {
  const { t } = useApp();
  const { rooms, ready } = useRooms(true);
  return ready && !rooms.length ? null : (
    <div className="grid h-full place-items-center">
      <Empty title={t.intro} body={t.chatPickBody} art="love_letter" />
    </div>
  );
}
