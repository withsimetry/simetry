import { ArrowLeft, ImagePlus, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import useSWR from "swr";
import { ApiError } from "@/lib/client";
import {
  type Message,
  type Person,
  type Plan,
  pages,
  randomKey,
  type Summary,
  social,
} from "@/lib/social";
import { prepare } from "../setup";
import { field, link } from "../ui";
import { useLive } from "./live";
import { Portrait } from "./people";
import { PlanPic } from "./plans";
import {
  Avatar,
  Bar,
  caption,
  Empty,
  Media,
  Safety,
  Sheet,
  State,
  tool,
  useAction,
  useApp,
} from "./shared";

type Room = {
  id: string;
  path: string;
  plan?: Plan;
  person?: Person;
  summary?: Summary;
};
async function inbox() {
  const [matches, plans] = await Promise.all([
    pages("matches?page_size=50", (r) => r.matches),
    pages("plans?mine=true&page_size=50", (r) => r.plans),
  ]);
  const rooms: Room[] = plans
    .filter(
      (p) =>
        p.status === "locked" &&
        (p.my_role === "member" || p.my_role === "host"),
    )
    .map((plan) => ({ plan, path: `plans/${plan.id}`, id: plan.id }));
  for (let i = 0; i < matches.length; i += 6) {
    const batch = await Promise.all(
      matches.slice(i, i + 6).map(async (m) => {
        try {
          const person = (await social(`profiles/${m.partner_id}`)).profile;
          return {
            person: person ?? { account_id: m.partner_id },
            path: `matches/${m.id}`,
            id: m.id,
          };
        } catch (e) {
          if (e instanceof ApiError && e.status === 404) return null;
          throw e;
        }
      }),
    );
    for (const r of batch) if (r) rooms.push(r);
  }
  return rooms;
}
const label = (r: Room) => r.plan?.title || r.person?.display_name;
function Picture({ room }: { room: Room }) {
  return room.plan ? (
    <PlanPic p={room.plan} />
  ) : (
    <Avatar person={room.person} />
  );
}
export function Chats({ path }: { path: string }) {
  const { t, go } = useApp();
  const [query, search] = useState("");
  const { data, error, mutate } = useSWR("inbox", inbox, {
    refreshInterval: 60000,
    revalidateOnMount: true,
  });
  const summaries = useSWR(
    data?.length ? ["summaries", data.map((r) => r.path)] : null,
    async () => {
      const map = new Map<string, Summary>();
      for (let i = 0; data && i < data.length; i += 50) {
        const chunk = data.slice(i, i + 50);
        const out = await social("conversations/summaries", "POST", {
          match_ids: chunk.filter((r) => !r.plan).map((r) => r.id),
          plan_ids: chunk.filter((r) => r.plan).map((r) => r.id),
        });
        for (const item of out.conversations ?? []) map.set(item.room_id, item);
      }
      return map;
    },
    { refreshInterval: 15000 },
  );
  const rooms =
    data
      ?.map((r) => ({ ...r, summary: summaries.data?.get(r.id) }))
      .sort((a, b) =>
        (b.summary?.last_message?.sent_at ?? "").localeCompare(
          a.summary?.last_message?.sent_at ?? "",
        ),
      ) ?? [];
  const active = rooms.find((room) => room.path === path);
  const list = rooms.filter((r) =>
    (label(r) ?? t.chatsMemberFallback)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const newMatches = list.filter(
    (r) => !r.plan && summaries.data && !r.summary?.last_message,
  );
  return (
    <div className="md:grid md:grid-cols-[clamp(248px,31%,348px)_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)] h-[calc(100dvh-89px-env(safe-area-inset-bottom))] md:h-[calc(100dvh-121px)]">
      <div
        className={`overflow-y-auto md:pr-5 lg:pr-7 md:border-r border-black/10 h-full ${path ? "max-md:hidden" : ""}`}
      >
        <Bar title={t.navChats} />
        <input
          type="search"
          className={field}
          placeholder={t.chatsSearchHint}
          aria-label={t.chatsSearchHint}
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        {error || !data ? (
          <State error={error} retry={mutate} />
        ) : !rooms.length ? (
          <Empty
            title={t.chatsEmptyTitle}
            body={t.chatsEmptyBody}
            art="wave_hand"
          />
        ) : !list.length ? (
          <Empty title={t.noResults} />
        ) : (
          <>
            {summaries.error && (
              <State error={summaries.error} retry={summaries.mutate} />
            )}
            {!!newMatches.length && (
              <>
                <h2 className="mt-6 mb-3 text-lg">{t.chatsNewMatches}</h2>
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {newMatches.map((r) => (
                    <button
                      type="button"
                      className="grid justify-items-center gap-2 shrink-0 text-sm"
                      key={r.path}
                      onClick={() => go(`chats/${r.path}`)}
                    >
                      <Avatar person={r.person} size={64} />
                      <span className="max-w-20 truncate">
                        {label(r) || t.chatsMemberFallback}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
            {list.some((r) => !newMatches.includes(r)) && (
              <h2 className="mt-6 mb-3 text-lg">{t.chatsDirect}</h2>
            )}
            {list
              .filter((r) => !newMatches.includes(r))
              .map((r) => {
                const last = r.summary?.last_message;
                return (
                  <button
                    type="button"
                    key={r.path}
                    className="w-full flex gap-3 items-center py-3 md:px-2 rounded-2xl text-left hover:bg-canvas aria-[current=page]:bg-accent-soft"
                    aria-current={path === r.path ? "page" : undefined}
                    onClick={() => go(`chats/${r.path}`)}
                  >
                    <Picture room={r} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">
                        {label(r) || t.chatsMemberFallback}
                      </span>
                      <span className={`${caption} block truncate`}>
                        {last?.body ||
                          (last?.media_id
                            ? last.media_type?.startsWith("video")
                              ? t.chatVideo
                              : t.chatPhoto
                            : t.chatsNewMatchHint)}
                      </span>
                    </span>
                    {r.summary?.unread && path !== r.path && (
                      <span className="size-2 rounded-full bg-accent" />
                    )}
                  </button>
                );
              })}
          </>
        )}
      </div>
      <div
        className={`h-full md:pl-5 lg:pl-7 min-w-0 ${!path ? "max-md:hidden" : ""}`}
      >
        {path ? (
          active && !error ? (
            <Thread key={active.path} room={active} />
          ) : (
            <>
              <button
                type="button"
                className={tool}
                aria-label={t.back}
                onClick={() => go("chats")}
              >
                <ArrowLeft />
              </button>
              {!data || error ? (
                <State error={error} retry={mutate} />
              ) : (
                <Empty title={t.missing}>
                  <button
                    className={link}
                    type="button"
                    onClick={() => mutate()}
                  >
                    {t.tryAgain}
                  </button>
                </Empty>
              )}
            </>
          )
        ) : (
          <div className="grid h-full place-items-center bg-canvas rounded-3xl">
            <Empty title={t.intro} art="love_letter" />
          </div>
        )}
      </div>
    </div>
  );
}

function Thread({ room }: { room: Room }) {
  const { me, t, lang, go } = useApp(),
    a = useAction();
  const { path, person, plan } = room;
  const [open, show] = useState(false),
    [text, write] = useState("");
  const [pending, hold] = useState<{ body: string | Blob; key: string }>();
  const cursor = useRef(""),
    read = useRef(""),
    history = useRef<Message[]>([]),
    scroller = useRef<HTMLDivElement>(null),
    bottom = useRef(true);
  const [live, connected] = useState(false);
  const { data, error, mutate } = useSWR(
    ["thread", path],
    async () => {
      const after = cursor.current;
      const batch = await pages(
        `${path}/messages?page_size=50`,
        (r) => r.messages,
        after,
      );
      const latest = batch.at(-1)?.sequence;
      if (latest) {
        if (!cursor.current || BigInt(cursor.current) < BigInt(latest))
          cursor.current = latest;
        history.current = [
          ...new Map(
            [...history.current, ...batch].map((m) => [m.id, m]),
          ).values(),
        ].sort((a, b) => Number(BigInt(a.sequence) - BigInt(b.sequence)));
      }
      if (
        !document.hidden &&
        cursor.current &&
        read.current !== cursor.current
      ) {
        const seq = cursor.current;
        try {
          await social(`${path}/read`, "PUT", { sequence: seq });
          read.current = seq;
        } catch (e) {
          if (e instanceof ApiError && [401, 403, 404].includes(e.status))
            throw e;
        }
      }
      return history.current;
    },
    {
      refreshInterval: live ? 30000 : 3500,
      dedupingInterval: 500,
      revalidateOnMount: true,
      shouldRetryOnError: (e: unknown) =>
        !(e instanceof ApiError && [401, 403, 404].includes(e.status)),
      errorRetryCount: 3,
    },
  );
  useLive(path, !!data && !error, cursor, mutate, connected);
  const receipts = useSWR(
    person ? `${path}/read` : null,
    (s: string) => social(s),
    { refreshInterval: 9000 },
  );
  const seen = receipts.data?.receipts?.find(
    (r) => r.account_id === person?.account_id,
  )?.sequence;
  const last = data?.at(-1)?.id;
  useEffect(() => {
    const el = scroller.current;
    if (last && el && bottom.current) el.scrollTop = el.scrollHeight;
  }, [last]);
  const people = [plan?.host, ...(plan?.members ?? [])];
  async function deliver(item: { body: string | Blob; key: string }) {
    hold(item);
    if (typeof item.body === "string")
      await social(`${path}/messages`, "POST", {
        body: item.body,
        idempotency_key: item.key,
      });
    else await social(`${path}/media`, "POST", item.body, item.key);
    hold(undefined);
    write("");
    bottom.current = true;
    await mutate();
  }
  return (
    <div className="h-full flex flex-col gap-3">
      <header className="flex gap-3 items-center">
        <button
          type="button"
          className={`${tool} md:hidden`}
          aria-label={t.back}
          onClick={() => go("chats")}
        >
          <ArrowLeft />
        </button>
        <button
          type="button"
          className="flex flex-1 min-w-0 items-center gap-3"
          onClick={() => (plan ? go(`friends/${plan.id}`) : show(true))}
        >
          <Picture room={room} />
          <span className="truncate text-lg">
            {label(room) || t.chatsMemberFallback}
          </span>
        </button>
        {person && <Safety person={person} match={room.id} />}
      </header>
      {open && person && (
        <Sheet
          title={label(room) || t.chatsMemberFallback}
          close={() => show(false)}
        >
          <Portrait person={person} />
        </Sheet>
      )}
      <div
        className="flex-1 min-h-0 p-3 md:p-6 bg-canvas rounded-3xl overflow-y-auto space-y-2"
        ref={scroller}
        onScroll={(e) => {
          const el = e.currentTarget;
          bottom.current =
            el.scrollHeight - el.scrollTop - el.clientHeight < 90;
        }}
      >
        {!data || error ? (
          <State error={error} retry={mutate} />
        ) : !data.length ? (
          <Empty title={t.chatsNewMatchHint} art="wave_hand" />
        ) : (
          data.map((m) => {
            const mine = m.sender_id === me.account_id;
            const video = m.media_type?.startsWith("video/");
            return (
              <div
                key={m.id}
                className={`flex flex-col ${mine ? "items-end" : "items-start"}`}
              >
                {plan && !mine && (
                  <span className={caption}>
                    {people.find((p) => p?.account_id === m.sender_id)
                      ?.display_name ?? t.chatsMemberFallback}
                  </span>
                )}
                <div
                  className={`max-w-[82%] md:max-w-[min(78%,32rem)] rounded-2xl px-4 py-2.5 whitespace-pre-wrap [overflow-wrap:anywhere] ${mine ? "bg-accent text-white" : "bg-white"}`}
                >
                  {m.media_id && (
                    <div className="relative rounded-xl overflow-hidden w-[min(45vw,235px)] aspect-square">
                      <Media
                        path={`${path}/media/${m.media_id}`}
                        video={video}
                      />
                    </div>
                  )}
                  {m.body}
                </div>
                <span className="mt-1 text-xs text-foreground-muted">
                  {new Date(m.sent_at).toLocaleTimeString(lang, {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  {mine &&
                  seen &&
                  last === m.id &&
                  BigInt(seen) >= BigInt(m.sequence)
                    ? ` · ${t.received}`
                    : ""}
                </span>
              </div>
            );
          })
        )}
      </div>
      {a.error}
      {pending && !a.busy && (
        <div className="flex justify-between">
          <button
            type="button"
            className={link}
            onClick={() => a.run(() => deliver(pending))}
          >
            {t.retrySend}
          </button>
          <button type="button" onClick={() => hold(undefined)}>
            {t.cancel}
          </button>
        </div>
      )}
      <form
        className="flex gap-2 items-center"
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim() && !pending)
            a.run(() => deliver({ body: text.trim(), key: randomKey() }));
        }}
      >
        <label className={`${tool} relative focus-within:ring-2 ring-accent`}>
          <ImagePlus size={20} />
          <input
            type="file"
            aria-label={t.chatAttach}
            title={t.webVideoLimit}
            className="absolute inset-0 opacity-0 w-full"
            accept="image/jpeg,image/png,video/mp4,video/quicktime,.mov,.m4v"
            disabled={!!pending || a.busy || !!error || !!text}
            onChange={(e) => {
              const file = e.currentTarget.files?.[0];
              e.currentTarget.value = "";
              if (file)
                a.run(async () => {
                  const video =
                    file.type.startsWith("video/") ||
                    /\.(mp4|mov|m4v)$/i.test(file.name);
                  if (video && (!file.size || file.size > 4194304))
                    throw new ApiError("video", 413);
                  const body = video
                    ? file.slice(
                        0,
                        file.size,
                        /\.mov$/i.test(file.name)
                          ? "video/quicktime"
                          : "video/mp4",
                      )
                    : await prepare(file);
                  await deliver({ body, key: randomKey() });
                });
            }}
          />
        </label>
        <input
          aria-label={t.messageHint}
          className={`${field} flex-1`}
          value={text}
          onChange={(e) => write(e.target.value)}
          maxLength={2000}
          placeholder={t.messageHint}
          disabled={!!pending || a.busy || !!error}
        />
        <button
          type="submit"
          className="size-11 rounded-full bg-accent text-white grid place-items-center disabled:opacity-40"
          disabled={!text.trim() || !!pending || a.busy || !!error}
          aria-label={t.send}
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}
