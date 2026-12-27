"use client";
import Link from "next/link";
import {
  type ClipboardEvent,
  type DragEvent,
  Fragment,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import useSWR, { useSWRConfig } from "swr";
import { ApiError } from "@/lib/client";
import { dayName, fill, isoDay, planDay, time } from "@/lib/format";
import { prepare } from "@/lib/image";
import {
  call,
  campus,
  type Message,
  message,
  type Payload,
  type Person,
} from "@/lib/social";
import { type Room, usePerson, useRooms } from "../app/data";
import {
  Avatar,
  Bones,
  caption,
  Empty,
  Failed,
  Problem,
  round,
  Safety,
  Sheet,
  Stale,
  useApp,
  Waiting,
} from "../app/kit";
import { Back, Close, Down, ImagePlus, Loader, Send } from "../icons";
import { ProfileCard } from "../people/profile-card";
import { Attached, usePicture } from "../photo";
import { PlanPic } from "../plans/cover";
import { Button, link, pill } from "../ui";
import { said } from "./chats";
import { useLive } from "./live";
import { discard, draft, type Letter, resend, send, useOutbox } from "./outbox";
import { arrive, forget, useThread } from "./thread";

export function ChatRoom({ path }: { path: string }) {
  const { t } = useApp();
  const { rooms, ready, error, refresh } = useRooms(true);
  const room = rooms.find((r) => r.path === path);
  const { data: person } = usePerson(room?.partner);
  if (!room || (room.partner && person === null))
    return !ready && error ? (
      <Outside>
        <Failed error={error} retry={refresh} />
      </Outside>
    ) : !ready ? (
      <Outside>
        <Bubbles />
      </Outside>
    ) : (
      <Outside>
        <Gone />
      </Outside>
    );
  return (
    <Conversation
      room={room}
      ending={!ready && !error}
      person={person ?? undefined}
      title={
        room.plan?.title ??
        (person ? person.display_name || t.chatsMemberFallback : "")
      }
    />
  );
}
function BackToList() {
  const { t } = useApp();
  return (
    <Link href="/chats" aria-label={t.back} className={`${round} md:hidden`}>
      <Back />
    </Link>
  );
}
function Outside({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-dvh flex-col">
      <div className="p-4 md:hidden">
        <BackToList />
      </div>
      <div className="grid flex-1 content-center">{children}</div>
    </div>
  );
}
function Gone() {
  const { t } = useApp();
  return (
    <Empty
      title={t.conversationGoneTitle}
      body={t.profileGoneBody}
      art="love_letter"
    >
      <Link href="/chats" className={pill("secondary", true)}>
        {t.navChats}
      </Link>
    </Empty>
  );
}
function Bubbles() {
  return (
    <Waiting>
      <div className="mx-auto w-full max-w-[760px] space-y-3 px-5 py-6">
        {["w-48", "w-64 ml-auto", "w-56", "w-40", "w-52 ml-auto"].map((w) => (
          <Bones key={w} className={`h-11 rounded-[20px] ${w}`} />
        ))}
      </div>
    </Waiting>
  );
}

const lost = (e: unknown) =>
  e instanceof ApiError && [403, 404].includes(e.status);
const GAP = 5 * 60000;

function Conversation({
  room,
  person,
  title,
  ending,
}: {
  room: Room;
  /** Its last message is not known yet. */
  ending: boolean;
  person?: Person;
  title: string;
}) {
  const { me, t, lang } = useApp();
  const { path, plan } = room;
  const { mutate } = useSWRConfig();
  const [live, connected] = useState(false);
  const [about, show] = useState(false);
  const [low, sink] = useState(false);
  const [unseen, notice] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const bottom = useRef(true);
  const { thread, error, refresh, more, loading, cursor } = useThread(
    path,
    me.account_id,
    ending ? null : (room.summary?.last_message?.sequence ?? ""),
    live,
  );
  useLive(path, !!thread && !error, cursor, refresh, connected);
  const receipts = useSWR<Payload>(person ? `${path}/read` : null, {
    refreshInterval: 15000,
  });
  const seen = receipts.data?.receipts?.find(
    (r: { account_id: string }) => r.account_id === person?.account_id,
  )?.sequence;
  const outbox = useOutbox(path);
  const list = thread?.list ?? [];
  const last = list.at(-1);
  const first = list[0]?.id;

  const landed = (at: string, m: Message) => {
    arrive(at, m);
    if (at === path) void refresh();
    void mutate((k) => Array.isArray(k) && k[0] === "summaries");
  };
  function toEnd(smooth = false) {
    const el = scroller.current;
    el?.scrollTo({
      top: el.scrollHeight,
      behavior: smooth ? "smooth" : "instant",
    });
  }
  // Earlier messages load above what is being read, which must not move.
  const height = useRef(0),
    top = useRef<string>(undefined);
  useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    if (top.current && first && top.current !== first && !bottom.current)
      el.scrollTop += el.scrollHeight - height.current;
    top.current = first;
    height.current = el.scrollHeight;
  }, [first]);
  const sent = outbox.length;
  const lastId = last?.id;
  const mine = last?.sender_id === me.account_id;
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs when a message is added, not when what it reads changes.
  useLayoutEffect(() => {
    if (bottom.current || mine || sent) toEnd();
    else if (lastId) notice(true);
    if (scroller.current) height.current = scroller.current.scrollHeight;
  }, [lastId, sent]);
  // Read again once it is on screen, so the list's dot goes away.
  useEffect(() => {
    if (lastId) void mutate((k) => Array.isArray(k) && k[0] === "summaries");
  }, [lastId, mutate]);
  const again = useEffectEvent(() => {
    if (outbox.some((l) => l.failed)) resend(path, landed);
  });
  useEffect(() => {
    window.addEventListener("online", again);
    return () => window.removeEventListener("online", again);
  }, []);
  // biome-ignore lint/correctness/useExhaustiveDependencies: only reads the scroller.
  useEffect(() => {
    // The keyboard of a phone makes the chat shorter; stay with the last word.
    const el = scroller.current;
    if (!el) return;
    const watch = new ResizeObserver(() => {
      if (bottom.current) toEnd();
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  const people = [plan?.host, ...(plan?.members ?? [])];
  const who = (id: string) => people.find((p) => p?.account_id === id);
  const gone = lost(error);
  useEffect(() => {
    if (gone) forget(path);
  }, [gone, path]);
  const lines = plan
    ? [planDay(t, lang, plan.date), plan.place || t.planAnywhere].join(", ")
    : campus(person?.campus_id);
  const heading = (
    <>
      {plan ? (
        <PlanPic p={plan} size={44} />
      ) : (
        <Avatar person={person} size={44} />
      )}
      <span className="min-w-0 text-left">
        {title ? (
          <span className="block truncate text-lg leading-tight">{title}</span>
        ) : (
          <Bones className="h-5 w-32 rounded-full" />
        )}
        <span className={`${caption} block truncate`}>{lines}</span>
      </span>
    </>
  );
  const into =
    "flex min-w-0 flex-1 items-center gap-3 rounded-2xl py-1 pr-3 hover:opacity-80";
  return (
    <div className="flex h-dvh">
      <title>{`${title || t.navChats} · Simetry`}</title>
      <section
        aria-label={title}
        className="relative flex min-w-0 flex-1 flex-col"
      >
        <header className="flex h-[72px] shrink-0 items-center gap-3 border-b border-divider/70 bg-surface px-4 md:px-6">
          <BackToList />
          {plan ? (
            <Link
              href={`/friends/${plan.id}`}
              className={into}
              title={t.viewPlan}
            >
              {heading}
            </Link>
          ) : (
            <button
              type="button"
              className={`${into} min-[1360px]:pointer-events-none`}
              disabled={!person}
              title={t.navProfile}
              onClick={() => show(true)}
            >
              {heading}
            </button>
          )}
          {person && <Safety person={person} match={room.id} />}
        </header>
        {gone ? (
          <div className="grid flex-1 content-center">
            <Gone />
          </div>
        ) : (
          <>
            <div
              ref={scroller}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain [overflow-anchor:none]"
              onScroll={(e) => {
                const el = e.currentTarget;
                const left = el.scrollHeight - el.scrollTop - el.clientHeight;
                bottom.current = left < 80;
                sink(left > 400);
                if (bottom.current && unseen) notice(false);
                if (el.scrollTop < 300) void more();
              }}
            >
              <div className="mx-auto flex min-h-full w-full max-w-[760px] flex-col justify-end px-4 py-5 md:px-6">
                {!!thread && !!error && (
                  <Stale error={error} retry={() => refresh()} />
                )}
                {!thread ? (
                  error ? (
                    <div className="my-auto">
                      <Failed error={error} retry={() => refresh()} />
                    </div>
                  ) : (
                    <Bubbles />
                  )
                ) : (
                  <>
                    <p
                      className="pb-4 text-center text-sm text-foreground-muted"
                      aria-live="polite"
                    >
                      {loading ? (
                        t.chatEarlier
                      ) : !thread.start ? (
                        <button type="button" className={link} onClick={more}>
                          {t.more}
                        </button>
                      ) : list.length ? (
                        t.chatStart
                      ) : null}
                    </p>
                    {!list.length && !outbox.length && (
                      <Starters
                        person={person}
                        group={!!plan}
                        pick={(text) => send(path, text, landed)}
                      />
                    )}
                    <ol className="flex flex-col">
                      {list.map((m, i) => {
                        const before = list[i - 1],
                          next = list[i + 1];
                        const day = isoDay(new Date(m.sent_at));
                        const fresh =
                          !before || isoDay(new Date(before.sent_at)) !== day;
                        const joins = (a?: Message, b?: Message) =>
                          !!a &&
                          !!b &&
                          a.sender_id === b.sender_id &&
                          isoDay(new Date(a.sent_at)) ===
                            isoDay(new Date(b.sent_at)) &&
                          Math.abs(
                            Date.parse(b.sent_at) - Date.parse(a.sent_at),
                          ) < GAP;
                        const own = m.sender_id === me.account_id;
                        const starts = !joins(before, m),
                          ends = !joins(m, next);
                        const quoted = list.find(
                          (q) => q.id === m.reply_to_message_id,
                        );
                        return (
                          <Fragment key={m.id}>
                            {fresh && (
                              <li className="py-4 text-center text-sm text-foreground-muted">
                                {dayName(t, lang, m.sent_at)}
                              </li>
                            )}
                            <li
                              className={`flex flex-col ${own ? "items-end" : "items-start"} ${starts && !fresh ? "mt-3" : "mt-1"}`}
                            >
                              {plan && !own && starts && (
                                <span className="mb-1 flex items-center gap-2 text-sm text-foreground-muted">
                                  <Avatar person={who(m.sender_id)} size={22} />
                                  {who(m.sender_id)?.display_name ??
                                    t.groupFormerMember}
                                </span>
                              )}
                              <Bubble
                                own={own}
                                starts={starts}
                                ends={ends}
                                media={!!m.media_id && !m.body}
                              >
                                {m.is_reply && (
                                  <span
                                    className={`mb-1.5 block truncate border-l-2 pl-2 text-[15px] ${own ? "border-white/60 text-white/85" : "border-accent text-foreground-muted"}`}
                                  >
                                    {quoted ? said(t, quoted) : "…"}
                                  </span>
                                )}
                                {m.media_id && (
                                  <Media
                                    path={`${path}/media/${m.media_id}`}
                                    video={m.media_type?.startsWith("video/")}
                                  />
                                )}
                                {m.body && <Linked text={m.body} />}
                              </Bubble>
                              {ends && (
                                <span className="mt-1 px-1 text-xs text-foreground-muted">
                                  {time(lang, m.sent_at)}
                                  {own &&
                                    seen &&
                                    m.id === lastId &&
                                    BigInt(seen) >= BigInt(m.sequence) &&
                                    `, ${t.received}`}
                                </span>
                              )}
                            </li>
                          </Fragment>
                        );
                      })}
                      {outbox.map((l) => (
                        <Unsent
                          key={l.key}
                          letter={l}
                          retry={() => resend(path, landed)}
                          drop={() => discard(path, l.key)}
                        />
                      ))}
                    </ol>
                  </>
                )}
              </div>
            </div>
            {low && (
              <button
                type="button"
                className="absolute bottom-28 left-1/2 flex h-11 -translate-x-1/2 items-center gap-2 rounded-full bg-surface px-4 text-[15px] shadow-[0_4px_20px_rgb(24_28_37/16%)] motion-safe:animate-in motion-safe:fade-in"
                onClick={() => toEnd(true)}
              >
                <Down size={20} />
                {unseen ? t.chatNewBelow : t.chatLatest}
              </button>
            )}
            <Composer
              path={path}
              name={title}
              ready={!!thread}
              post={(body) => send(path, body, landed)}
            />
          </>
        )}
      </section>
      {person && !gone && (
        <aside
          aria-label={t.navProfile}
          className="hidden w-[340px] shrink-0 overflow-y-auto border-l border-divider/70 bg-surface p-5 min-[1360px]:block"
        >
          <ProfileCard person={person} compact />
        </aside>
      )}
      {about && person && (
        <Sheet title={title} close={() => show(false)}>
          <ProfileCard person={person} compact />
        </Sheet>
      )}
    </div>
  );
}

function Bubble({
  own,
  starts,
  ends,
  media,
  dim,
  children,
}: {
  own: boolean;
  starts?: boolean;
  ends?: boolean;
  media?: boolean;
  dim?: boolean;
  children: React.ReactNode;
}) {
  // A run of messages reads as one block: only its outer corners are round.
  const corners = own
    ? `${starts ? "" : "rounded-tr-md"} ${ends ? "" : "rounded-br-md"}`
    : `${starts ? "" : "rounded-tl-md"} ${ends ? "" : "rounded-bl-md"}`;
  return (
    <div
      className={`max-w-[82%] rounded-[20px] md:max-w-[min(78%,30rem)] ${corners} ${media ? "overflow-hidden" : "px-4 py-2.5"} ${own ? "bg-accent text-white" : "bg-surface text-foreground ring-1 ring-divider/60"} ${dim ? "opacity-60" : ""} min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]`}
    >
      {children}
    </div>
  );
}
/** Addresses open in a new tab; everything else stays text. */
function Linked({ text }: { text: string }) {
  return text.split(/(https?:\/\/[^\s<>"]+)/g).map((part, i) =>
    i % 2 ? (
      <a
        // biome-ignore lint/suspicious/noArrayIndexKey: the parts of one message never move.
        key={i}
        href={part}
        target="_blank"
        rel="noreferrer noopener nofollow ugc"
        className="underline underline-offset-2"
      >
        {part}
      </a>
    ) : (
      part
    ),
  );
}
function Media({ path, video }: { path: string; video?: boolean }) {
  const { t } = useApp();
  const [open, show] = useState(false);
  if (video) return <Clip path={path} />;
  return (
    <>
      <button
        type="button"
        aria-label={t.openPhoto}
        className="relative block aspect-[4/5] w-[min(60vw,240px)] -outline-offset-4!"
        onClick={() => show(true)}
      >
        <Attached path={path} />
      </button>
      {open && (
        <Sheet wide title={t.chatPhoto} close={() => show(false)}>
          <div className="relative h-[70dvh] overflow-hidden rounded-2xl">
            <Attached
              path={path}
              alt={t.chatPhoto}
              className="object-contain"
            />
          </div>
        </Sheet>
      )}
    </>
  );
}
function Clip({ path }: { path: string }) {
  const { t } = useApp();
  const [broken, fail] = useState(false);
  const { url, failed } = usePicture(path, () => call(path));
  return (
    <span className="relative grid aspect-[4/5] w-[min(60vw,240px)] place-items-center bg-surface-dark text-white">
      {broken || failed ? (
        <span className="p-4 text-center text-[15px]">
          {broken ? t.videoUnsupported : t.photoFailed}
        </span>
      ) : url ? (
        <video
          controls
          playsInline
          preload="metadata"
          className="absolute inset-0 size-full"
          src={url}
          onError={() => fail(true)}
        >
          <track kind="captions" />
        </video>
      ) : (
        <Loader className="motion-safe:animate-spin" />
      )}
    </span>
  );
}
function Unsent({
  letter,
  retry,
  drop,
}: {
  letter: Letter;
  retry: () => void;
  drop: () => void;
}) {
  const { t } = useApp();
  const { body, preview, failed } = letter;
  return (
    <li className="mt-1 flex flex-col items-end">
      <Bubble own dim={!failed} starts ends media={!!preview}>
        {typeof body === "string" ? (
          body
        ) : body.type.startsWith("video") ? (
          <span className="block px-4 py-2.5">{t.chatVideo}</span>
        ) : (
          // biome-ignore lint/performance/noImgElement: a file on this device.
          <img
            src={preview}
            alt={t.chatPhoto}
            className="block aspect-[4/5] w-[min(60vw,240px)] object-cover"
          />
        )}
      </Bubble>
      <span
        aria-live="polite"
        className={`mt-1 flex flex-wrap items-center justify-end gap-x-3 px-1 text-sm ${failed ? "text-destructive" : "text-foreground-muted"}`}
      >
        {failed ? (
          <>
            <span>
              {t.chatNotSent}. {message(t, failed)}
            </span>
            <button
              type="button"
              className="min-h-8 text-accent underline-offset-4 hover:underline"
              onClick={retry}
            >
              {t.retrySend}
            </button>
            <button
              type="button"
              className="min-h-8 text-foreground-muted underline-offset-4 hover:underline"
              onClick={drop}
            >
              {t.chatDiscard}
            </button>
          </>
        ) : (
          t.chatSending
        )}
      </span>
    </li>
  );
}
/** Openers built from the match's own answers, as in the app. */
function Starters({
  person,
  group,
  pick,
}: {
  person?: Person;
  group: boolean;
  pick: (text: string) => void;
}) {
  const { t } = useApp();
  const d = person?.details;
  const label = (id: string) =>
    ((t.choiceLabel as Record<string, string>)[id] ?? id).replace(
      /^\p{Extended_Pictographic}\uFE0F?\s*/u,
      "",
    );
  const lines = group
    ? []
    : [
        ...(d?.prompts?.[0]?.answer && d.prompts[0].answer.length < 90
          ? [fill(t.starterPrompt, { answer: d.prompts[0].answer })]
          : []),
        ...(d?.interests?.[0]
          ? [fill(t.starterInterest, { interest: label(d.interests[0]) })]
          : []),
        t.starterGeneric,
      ];
  return (
    <div className="my-auto pb-6">
      <Empty
        art="wave_hand"
        title={group ? t.groupEmptyTitle : t.startersTitle}
        body={group ? t.planSafetyTip : undefined}
      >
        {lines.map((line) => (
          <button
            key={line}
            type="button"
            className="w-full rounded-2xl border border-divider bg-surface px-4 py-3 text-left hover:border-accent"
            onClick={() => pick(line)}
          >
            {line}
          </button>
        ))}
      </Empty>
    </div>
  );
}

const VIDEO = 4194304;
function Composer({
  path,
  name,
  ready,
  post,
}: {
  path: string;
  name: string;
  ready: boolean;
  post: (body: string | Blob) => void;
}) {
  const { t } = useApp();
  const [text, write] = useState("");
  const [file, attach] = useState<{ blob: Blob; url: string }>();
  const [error, fail] = useState("");
  const [busy, set] = useState(false);
  const [over, hover] = useState(false);
  const box = useRef<HTMLTextAreaElement>(null);
  const type = (value: string) => {
    write(value);
    draft.write(path, value);
  };
  useEffect(() => write(draft.read(path)), [path]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: the box grows with its text.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight + 2, 168)}px`;
  }, [text]);
  useEffect(() => {
    // With a real keyboard the box is ready to type in; a phone would open its
    // keyboard over the chat.
    if (ready && matchMedia("(hover:hover) and (pointer:fine)").matches)
      box.current?.focus({ preventScroll: true });
  }, [ready]);
  async function take(input?: File | null) {
    if (!input || busy) return;
    fail("");
    set(true);
    try {
      const video =
        input.type.startsWith("video/") || /\.(mp4|mov|m4v)$/i.test(input.name);
      if (video && (!input.size || input.size > VIDEO))
        throw new ApiError("video", 413);
      const blob = video
        ? input.slice(
            0,
            input.size,
            /\.mov$/i.test(input.name) ? "video/quicktime" : "video/mp4",
          )
        : await prepare(input);
      drop();
      attach({ blob, url: URL.createObjectURL(blob) });
    } catch (e) {
      // Not a picture this browser can read counts as a wrong file.
      fail(message(t, e instanceof ApiError ? e : new ApiError("upload", 413)));
    } finally {
      set(false);
    }
  }
  function drop() {
    if (file) URL.revokeObjectURL(file.url);
    attach(undefined);
  }
  function submit() {
    const words = text.trim();
    // Written before the chat has loaded, it waits its turn like any other.
    if (busy || (!words && !file)) return;
    if (file) post(file.blob);
    if (words) post(words);
    drop();
    type("");
    fail("");
    box.current?.focus();
  }
  const files = (e: DragEvent) => e.dataTransfer.types.includes("Files");
  const lost = useEffectEvent(drop);
  useEffect(() => () => lost(), []);
  return (
    <form
      className="relative shrink-0 border-t border-divider/70 bg-surface px-3 pt-3 pb-[calc(.75rem+env(safe-area-inset-bottom))] md:px-6 md:pb-4"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      onDragOver={(e) => {
        if (!files(e)) return;
        e.preventDefault();
        hover(true);
      }}
      onDragLeave={() => hover(false)}
      onDrop={(e) => {
        if (!files(e)) return;
        e.preventDefault();
        hover(false);
        void take(e.dataTransfer.files[0]);
      }}
    >
      {over && (
        <p className="absolute inset-2 z-10 grid place-items-center rounded-2xl border-2 border-dashed border-accent bg-accent-soft text-accent-deep">
          {t.chatDrop}
        </p>
      )}
      <div className="mx-auto max-w-[712px] space-y-3">
        {error && <Problem>{error}</Problem>}
        {file && (
          <div className="flex items-center gap-3">
            {file.blob.type.startsWith("video") ? (
              // biome-ignore lint/a11y/useMediaCaption: the member's own clip, before it is sent.
              <video src={file.url} className="h-24 rounded-2xl" />
            ) : (
              // biome-ignore lint/performance/noImgElement: a file on this device.
              <img src={file.url} alt="" className="h-24 rounded-2xl" />
            )}
            <button
              type="button"
              className={round}
              aria-label={t.chatDiscard}
              onClick={drop}
            >
              <Close />
            </button>
          </div>
        )}
        <div className="flex items-end gap-2">
          <label
            title={`${t.chatAttach}. ${t.webVideoLimit}`}
            className={`${round} mb-0.5 cursor-pointer focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-accent`}
          >
            {busy ? (
              <Loader className="motion-safe:animate-spin" />
            ) : (
              <ImagePlus />
            )}
            <input
              type="file"
              aria-label={t.chatAttach}
              className="absolute inset-0 w-full cursor-pointer opacity-0"
              accept="image/jpeg,image/png,video/mp4,video/quicktime,.mov,.m4v"
              disabled={!ready || busy}
              onChange={(e) => {
                const input = e.currentTarget.files?.[0];
                void take(input);
                e.currentTarget.value = "";
              }}
            />
          </label>
          <textarea
            ref={box}
            rows={1}
            aria-label={name ? `${t.messageHint}: ${name}` : t.messageHint}
            title={t.chatHint}
            className="max-h-42 min-h-12 min-w-0 flex-1 resize-none rounded-3xl border border-divider bg-canvas px-4 py-[11px] text-base leading-6 placeholder:text-foreground-muted focus:border-accent focus:outline-1 focus:outline-offset-0 focus:outline-accent"
            value={text}
            onChange={(e) => type(e.target.value)}
            maxLength={2000}
            placeholder={t.messageHint}
            enterKeyHint="send"
            onKeyDown={(e) => {
              // Enter also picks a word in some keyboards; that is not sending.
              if (
                e.key === "Enter" &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing &&
                matchMedia("(hover:hover) and (pointer:fine)").matches
              ) {
                e.preventDefault();
                submit();
              }
            }}
            onPaste={(e: ClipboardEvent) => {
              const input = [...e.clipboardData.files][0];
              if (input) {
                e.preventDefault();
                void take(input);
              }
            }}
          />
          <Button
            type="submit"
            className="mb-0.5 size-11 min-h-11! shrink-0 px-0!"
            disabled={busy || (!text.trim() && !file)}
            aria-label={
              file
                ? file.blob.type.startsWith("video")
                  ? t.chatSendVideo
                  : t.chatSendPhoto
                : t.send
            }
          >
            <Send size={21} />
          </Button>
        </div>
        {text.length > 1800 && (
          <p className={`${caption} text-right`}>
            {fill(t.charsLeft, { count: 2000 - text.length })}
          </p>
        )}
      </div>
    </form>
  );
}
