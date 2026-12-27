import { ArrowLeft, Ellipsis, UserRound, X } from "lucide-react";
import Image from "next/image";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Language, Words } from "@/lib/client";
import {
  call,
  campus,
  message,
  type Person,
  randomKey,
  social,
} from "@/lib/social";
import { Photo } from "../setup";
import { Button, field, link } from "../ui";
export type Context = {
  me: Person;
  t: Words;
  lang: Language;
  go: (route: string) => void;
  refresh: () => void;
};
export const App = createContext<Context | null>(null);
export function useApp() {
  const value = useContext(App);
  if (!value) throw Error();
  return value;
}
export const tool =
  "size-10 shrink-0 rounded-full bg-surface-muted grid place-items-center hover:brightness-95 transition active:scale-95 disabled:opacity-50";
export const heading =
  "text-[28px] sm:text-[32px] leading-[1.12] tracking-[-.03em]";
export const caption = "text-sm text-foreground-muted";
export function Bar({
  brand,
  title,
  back,
  children,
}: {
  brand?: boolean;
  title: string;
  back?: () => void;
  children?: ReactNode;
}) {
  const { t } = useApp();
  return (
    <header className="flex items-center gap-3 mb-5 md:mb-6">
      <title>{title} · Simetry</title>
      {brand && (
        <Image
          className="md:hidden -mr-1"
          src="/mark.svg"
          alt="Simetry"
          width={26}
          height={26}
        />
      )}
      {back && (
        <button
          type="button"
          aria-label={t.back}
          className={tool}
          onClick={back}
        >
          <ArrowLeft />
        </button>
      )}
      <h1 className={`${heading} mr-auto min-w-0 [overflow-wrap:anywhere]`}>
        {title}
      </h1>
      {children}
    </header>
  );
}
export function useAction() {
  const { t } = useApp(),
    [busy, set] = useState(false),
    [error, fail] = useState(""),
    guard = useRef(false);
  async function run(action: () => Promise<void>) {
    if (guard.current) return;
    guard.current = true;
    set(true);
    fail("");
    try {
      await action();
    } catch (e) {
      fail(message(t, e));
    } finally {
      set(false);
      guard.current = false;
    }
  }
  return {
    busy,
    run,
    error: error ? (
      <p role="alert" className="my-3 text-sm text-red-700">
        {error}
      </p>
    ) : null,
  };
}
export function State({
  error,
  retry,
}: {
  error?: unknown;
  retry?: () => unknown;
}) {
  const { t } = useApp();
  return (
    <div className="p-6 text-center text-foreground-muted" aria-live="polite">
      {error ? (
        <>
          <p>{message(t, error)}</p>
          <button type="button" className={link} onClick={retry}>
            {t.tryAgain}
          </button>
        </>
      ) : (
        <span className="motion-safe:animate-pulse">{t.busy}</span>
      )}
    </div>
  );
}
export function Empty({
  title,
  body,
  art = "magnifier",
  children,
}: {
  title: string;
  body?: string;
  art?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-sm text-center py-12 md:py-[min(12vh,120px)] space-y-3">
      <Image
        src={`/${art}_still.png`}
        width={116}
        height={116}
        alt=""
        className="mx-auto"
      />
      <h2 className="text-[26px] tracking-tight leading-tight">{title}</h2>
      <p className="text-foreground-muted">{body}</p>
      {children}
    </div>
  );
}
export function Sheet({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useApp();
  useEffect(() => {
    const el = ref.current;
    el?.showModal();
    return () => el?.close();
  }, []);
  return (
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={close}
      className="backdrop:bg-black/35 rounded-t-3xl md:rounded-3xl w-full max-w-[490px] max-h-[90dvh] mx-auto mt-auto md:my-auto px-5 md:px-6 pb-6 space-y-5 outline-none overscroll-contain scroll-pt-24"
    >
      <header className="sticky top-0 z-10 bg-white pt-5 pb-3 flex gap-3 items-center justify-between">
        <h2 className="text-[26px] tracking-tight leading-tight">{title}</h2>
        <button
          type="button"
          aria-label={t.cancel}
          className={tool}
          onClick={close}
        >
          <X />
        </button>
      </header>
      {children}
    </dialog>
  );
}
export function Avatar({
  person,
  size = 48,
}: {
  person?: Person;
  size?: number;
}) {
  const { t } = useApp(),
    id = person?.photo_id || person?.photo_ids?.[0];
  return (
    <span
      style={{ width: size, height: size }}
      className="grid place-items-center shrink-0 rounded-full overflow-hidden relative bg-accent-soft text-accent"
    >
      {id ? <Photo key={id} id={id} t={t} thumbnail /> : <UserRound />}
    </span>
  );
}
export function Media({
  path,
  video = false,
  alt = "",
}: {
  path: string;
  video?: boolean;
  alt?: string;
}) {
  const [unsupported, fail] = useState(false);
  const [url, set] = useState(""),
    [retry, count] = useState(0),
    { t } = useApp();
  useEffect(() => {
    let active = true,
      src = "";
    if (retry) set("");
    call(path)
      .then((r) => r.blob())
      .then((b) => {
        if (active) {
          src = URL.createObjectURL(b);
          set(src);
        }
      })
      .catch(() => {
        if (active) set("failed");
      });
    return () => {
      active = false;
      if (src) URL.revokeObjectURL(src);
    };
  }, [path, retry]);
  if (url === "failed")
    return (
      <button
        type="button"
        className="absolute inset-0 m-auto p-2 text-sm bg-canvas"
        onClick={() => count(retry + 1)}
      >
        {t.tryAgain}
      </button>
    );
  if (!url)
    return <span className="absolute inset-0 bg-surface-muted animate-pulse" />;
  if (video && unsupported)
    return (
      <span role="alert" className="block p-3">
        {t.videoUnsupported}
      </span>
    );
  return video ? (
    <video
      controls
      playsInline
      onError={() => fail(true)}
      src={url}
      className="size-full"
    >
      <track kind="captions" />
    </video>
  ) : (
    <Image unoptimized src={url} alt={alt} fill className="object-cover" />
  );
}
export function Safety({ person, match }: { person: Person; match?: string }) {
  const { me, t, refresh, go } = useApp(),
    [step, show] = useState(""),
    [reason, choose] = useState("harassment"),
    action = useAction(),
    [id] = useState(randomKey);
  if (person.account_id === me.account_id) return null;
  return (
    <>
      <button
        type="button"
        aria-label={t.planMoreActions}
        className={tool}
        onClick={() => show("actions")}
      >
        <Ellipsis />
      </button>
      {step && (
        <Sheet
          title={person.display_name || t.navProfile}
          close={() => show("")}
        >
          {step === "actions" ? (
            [t.report, t.block, ...(match ? [t.unmatch] : [])].map((label) => (
              <Button key={label} secondary onClick={() => show(label)}>
                {label}
              </Button>
            ))
          ) : step === "done" ? (
            <p>{t.reportSent}</p>
          ) : (
            <>
              {step === t.report ? (
                <label className="grid gap-3">
                  {t.reportTitle}
                  <select
                    value={reason}
                    onChange={(e) => choose(e.target.value)}
                    className={field}
                  >
                    {Object.entries(t.reportReason).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <p>{step === t.block ? t.blockBody : `${t.unmatch}?`}</p>
              )}
              <Button
                busy={action.busy}
                onClick={() =>
                  action.run(async () => {
                    if (step === t.report) {
                      await social("reports", "POST", {
                        account_id: person.account_id,
                        reason:
                          reason === "inappropriateContent"
                            ? "inappropriate_content"
                            : reason,
                        idempotency_key: id,
                      });
                      show("done");
                      return;
                    }
                    if (step === t.block)
                      await social("blocks", "POST", {
                        account_id: person.account_id,
                      });
                    else await social(`matches/${match}`, "DELETE");
                    show("");
                    go(match ? "chats" : "friends");
                    refresh();
                  })
                }
              >
                {step}
              </Button>
              {action.error}
            </>
          )}
        </Sheet>
      )}
    </>
  );
}
export function PersonLine({ person }: { person: Person }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar person={person} />
      <div className="min-w-0 flex-1">
        <p className="truncate">{person.display_name}</p>
        <p className={caption}>{campus(person.campus_id)}</p>
      </div>
      <Safety person={person} />
    </div>
  );
}
