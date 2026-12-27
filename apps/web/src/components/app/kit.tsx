"use client";
import Image from "next/image";
import Link from "next/link";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { ApiError, type Language, type Words } from "@/lib/client";
import { fill } from "@/lib/format";
import { campus, message, type Person, randomKey, social } from "@/lib/social";
import { Back, Check, Close, More } from "../icons";
import { Photo } from "../photo";
import { Button, pill } from "../ui";

export type Context = {
  me: Person;
  t: Words;
  lang: Language;
  /** Opens a screen of the app: `go("chats/matches/1")`. */
  go: (route: string) => void;
  /** Goes to where they came from, or to `parent` after a direct visit. */
  back: (parent: string) => void;
  update: (profile: Partial<Person>) => void;
  /** Forgets what was read: after a block, a plan or a filter changes it. */
  refresh: () => void;
  toast: (text: string) => void;
  change: (lang: Language) => void;
  logout: () => void;
};
export const App = createContext<Context | null>(null);
export function useApp() {
  const value = useContext(App);
  if (!value) throw Error("Outside the app");
  return value;
}

export const round =
  "relative grid size-11 shrink-0 place-items-center rounded-full bg-surface-muted text-foreground transition hover:bg-divider/70 active:scale-95 disabled:text-foreground-muted disabled:hover:bg-surface-muted";
export const caption = "text-sm text-foreground-muted";
export const panel = "rounded-3xl bg-surface";
export const heading = "text-xl tracking-[-.015em]";

/** One frame for every screen: the same gutters, title and place for actions. */
const widths = {
  narrow: "max-w-[640px]",
  reading: "max-w-[1080px]",
  wide: "max-w-[1240px]",
};
export function Page({
  title,
  lead,
  back,
  actions,
  width = "wide",
  children,
}: {
  title: string;
  lead?: ReactNode;
  back?: string;
  actions?: ReactNode;
  width?: keyof typeof widths;
  children: ReactNode;
}) {
  return (
    <div
      className={`mx-auto w-full ${widths[width]} px-5 pb-10 sm:px-8 md:pb-16 xl:px-10`}
    >
      <Heading title={title} back={back} actions={actions}>
        {lead}
      </Heading>
      {children}
    </div>
  );
}
export function Heading({
  title,
  back,
  actions,
  children,
}: {
  title: string;
  back?: string;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  const { t, back: leave } = useApp();
  return (
    <header className="flex min-h-[72px] items-start gap-3 py-3.5 md:min-h-[104px] md:pt-8 md:pb-5">
      <title>{`${title} · Simetry`}</title>
      {back !== undefined && (
        <button
          type="button"
          aria-label={t.back}
          className={round}
          onClick={() => leave(back)}
        >
          <Back />
        </button>
      )}
      <div className="mr-auto flex min-h-11 min-w-0 flex-col justify-center">
        <h1 className="text-[28px] leading-[1.15] tracking-[-.03em] [overflow-wrap:anywhere] md:text-[32px]">
          {title}
        </h1>
        {children}
      </div>
      {actions}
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
    clear: () => fail(""),
    failed: !!error,
    error: error ? <Problem>{error}</Problem> : null,
  };
}
export function Problem({ children }: { children: ReactNode }) {
  return (
    <p
      role="alert"
      className="rounded-2xl bg-[#fdecea] px-4 py-3 text-[15px] text-destructive"
    >
      {children}
    </p>
  );
}
/** Over content that is still there but could not be refreshed. */
export function Stale({
  error,
  retry,
}: {
  error?: unknown;
  retry: () => unknown;
}) {
  const { t } = useApp();
  if (!error) return null;
  return (
    <div
      aria-live="polite"
      className="mb-4 flex flex-wrap items-center gap-x-4 rounded-2xl bg-accent-soft px-4 py-2 text-[15px] text-accent-deep"
    >
      <span className="mr-auto py-1">
        {error instanceof ApiError && error.status === 429
          ? t.waitNotice
          : t.staleNotice}
      </span>
      <button type="button" className="min-h-9 underline" onClick={retry}>
        {t.tryAgain}
      </button>
    </div>
  );
}
/** Nothing to show yet: says why, and what to do about it. */
export function Failed({
  error,
  retry,
}: {
  error: unknown;
  retry: () => unknown;
}) {
  const { t } = useApp();
  return (
    <Empty art="warning" title={t.loadFailedTitle} body={message(t, error)}>
      <Button small secondary onClick={() => void retry()}>
        {t.tryAgain}
      </Button>
    </Empty>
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
    <div className="mx-auto flex max-w-sm flex-col items-center gap-2 px-4 py-12 text-center md:py-20">
      <Image src={`/${art}_still.png`} width={112} height={112} alt="" />
      <h2 className="mt-2 text-2xl leading-tight tracking-[-.02em]">{title}</h2>
      {body && <p className="text-foreground-muted">{body}</p>}
      {children && (
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {children}
        </div>
      )}
    </div>
  );
}
export function Bones({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block bg-surface-muted motion-safe:animate-pulse ${className}`}
    />
  );
}
export function Waiting({ children }: { children: ReactNode }) {
  const { t } = useApp();
  return (
    <div aria-live="polite">
      <span className="sr-only">{t.loading}</span>
      {children}
    </div>
  );
}

export function Sheet({
  title,
  close,
  wide,
  children,
  footer,
}: {
  title: string;
  close: () => void;
  wide?: boolean;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useApp();
  useEffect(() => {
    const el = ref.current;
    const from = document.activeElement;
    el?.showModal();
    const scroll = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = scroll;
      el?.close();
      // It is already gone from the page here, so it cannot do this itself.
      if (from instanceof HTMLElement) from.focus({ preventScroll: true });
    };
  }, []);
  // In the body, because what opened it may be hidden when a tablet is turned,
  // and a dialog that is hidden with it would leave the page locked.
  return createPortal(
    // biome-ignore lint/a11y/useKeyWithClickEvents: Escape closes a dialog by itself.
    <dialog
      aria-label={title}
      ref={ref}
      onCancel={(e) => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
      className={`m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-3xl bg-surface p-0 text-foreground outline-none backdrop:bg-foreground/45 motion-safe:animate-in motion-safe:slide-in-from-bottom-6 motion-safe:fade-in duration-200 md:m-auto md:rounded-3xl md:motion-safe:slide-in-from-bottom-2 ${wide ? "md:max-w-[820px]" : "md:max-w-[480px]"}`}
    >
      <div className="flex max-h-[92dvh] flex-col">
        <header className="flex items-center justify-between gap-3 px-5 pt-4 pb-3 md:px-6 md:pt-5">
          <h2 className="min-w-0 text-2xl leading-tight tracking-[-.02em] [overflow-wrap:anywhere]">
            {title}
          </h2>
          <button
            type="button"
            aria-label={t.close}
            className={round}
            onClick={close}
          >
            <Close />
          </button>
        </header>
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 pt-1 pb-6 md:px-6">
          {children}
        </div>
        {footer && (
          <footer className="space-y-3 border-t border-divider/60 px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] md:px-6">
            {footer}
          </footer>
        )}
      </div>
    </dialog>,
    document.body,
  );
}
/** Asks once more before something that cannot be taken back. */
export function Confirm({
  title,
  body,
  action,
  keep,
  danger = true,
  close,
  run,
}: {
  title: string;
  body?: string;
  action: string;
  keep: string;
  danger?: boolean;
  close: () => void;
  run: () => Promise<void>;
}) {
  const a = useAction();
  return (
    <Sheet title={title} close={close}>
      {body && <p className="text-foreground-secondary">{body}</p>}
      {a.error}
      <div className="grid gap-2 sm:grid-cols-2">
        <Button secondary onClick={close}>
          {keep}
        </Button>
        <Button
          danger={danger}
          busy={a.busy}
          className="w-full sm:order-last max-sm:order-first"
          onClick={() => a.run(run)}
        >
          {action}
        </Button>
      </div>
    </Sheet>
  );
}

export function Avatar({
  person,
  size = 48,
  className = "",
}: {
  person?: Person | null;
  size?: number;
  className?: string;
}) {
  return (
    <span
      style={{ width: size, height: size }}
      className={`relative block shrink-0 overflow-hidden rounded-full ${className}`}
    >
      <Photo small id={person?.photo_id || person?.photo_ids?.[0]} />
    </span>
  );
}

export function Safety({
  person,
  match,
  children,
  className = round,
}: {
  person: Person;
  match?: string;
  /** More actions for the same person, above the ones that end contact. */
  children?: (close: () => void) => ReactNode;
  className?: string;
}) {
  const { me, t, refresh, go, toast } = useApp(),
    [step, show] = useState<"" | "menu" | "report" | "block" | "unmatch">(""),
    a = useAction(),
    [id, renew] = useState(randomKey);
  const name = person.display_name || t.chatsMemberFallback;
  if (person.account_id === me.account_id) return null;
  const close = () => {
    show("");
    a.clear();
  };
  const leave = () => {
    refresh();
    close();
    if (match) go("chats");
  };
  const row =
    "flex min-h-16 w-full flex-col justify-center rounded-2xl border border-divider px-4 py-3 text-left transition enabled:hover:bg-canvas disabled:text-foreground-muted";
  return (
    <>
      <button
        type="button"
        aria-label={`${t.planMoreActions}: ${name}`}
        className={className}
        onClick={() => show("menu")}
      >
        <More />
      </button>
      {step === "menu" && (
        <Sheet title={name} close={close}>
          <div className="space-y-2">
            {children?.(close)}
            {match && (
              <button
                type="button"
                className={row}
                onClick={() => show("unmatch")}
              >
                {t.unmatch}
                <span className={caption}>{t.unmatchHint}</span>
              </button>
            )}
            <button
              type="button"
              className={row}
              onClick={() => show("report")}
            >
              {t.report}
              <span className={caption}>{t.reportHint}</span>
            </button>
            <button
              type="button"
              className={`${row} text-destructive`}
              onClick={() => show("block")}
            >
              {t.block}
              <span className={caption}>{t.blockHint}</span>
            </button>
          </div>
        </Sheet>
      )}
      {step === "report" && (
        <Sheet title={t.reportTitle} close={close}>
          <p className="text-foreground-secondary">{t.reportBody}</p>
          <div className="space-y-2">
            {Object.entries(t.reportReason).map(([reason, label]) => (
              <button
                key={reason}
                type="button"
                disabled={a.busy}
                className={row}
                onClick={() =>
                  a.run(async () => {
                    await social("reports", "POST", {
                      account_id: person.account_id,
                      reason:
                        reason === "inappropriateContent"
                          ? "inappropriate_content"
                          : reason,
                      idempotency_key: id,
                    });
                    renew(randomKey());
                    close();
                    toast(t.reportSent);
                  })
                }
              >
                {label}
              </button>
            ))}
          </div>
          {a.error}
        </Sheet>
      )}
      {step === "block" && (
        <Confirm
          title={fill(t.blockTitle, { name })}
          body={t.blockBody}
          action={t.block}
          keep={t.cancel}
          close={close}
          run={async () => {
            await social("blocks", "POST", { account_id: person.account_id });
            leave();
          }}
        />
      )}
      {step === "unmatch" && (
        <Confirm
          title={`${t.unmatch} ${name}?`}
          body={t.unmatchHint}
          action={t.unmatch}
          keep={t.cancel}
          close={close}
          run={async () => {
            await social(`matches/${match}`, "DELETE");
            leave();
          }}
        />
      )}
    </>
  );
}
export function PersonLine({
  person,
  note,
  children,
}: {
  person: Person;
  note?: string;
  children?: (close: () => void) => ReactNode;
}) {
  return (
    <div className="flex items-center gap-3">
      <Avatar person={person} />
      <div className="min-w-0 flex-1">
        <p className="truncate">{person.display_name}</p>
        <p className={`${caption} truncate`}>
          {note ?? campus(person.campus_id)}
        </p>
      </div>
      <Safety person={person}>{children}</Safety>
    </div>
  );
}
export function Switch({
  label,
  body,
  checked,
  disabled,
  change,
}: {
  label: string;
  body?: string;
  checked: boolean;
  disabled?: boolean;
  change: (on: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-4 has-aria-disabled:cursor-default">
      <span className="mr-auto min-w-0">
        <span className="block">{label}</span>
        {body && <span className={`${caption} block`}>{body}</span>}
      </span>
      <input
        type="checkbox"
        role="switch"
        aria-checked={checked}
        className="peer sr-only"
        checked={checked}
        // A control that is really disabled loses the keyboard's place.
        aria-disabled={disabled}
        onChange={(e) => !disabled && change(e.target.checked)}
      />
      <span
        aria-hidden="true"
        className="relative h-8 w-[52px] shrink-0 rounded-full bg-divider transition-colors after:absolute after:top-1 after:left-1 after:size-6 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-accent peer-checked:after:translate-x-5 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent peer-aria-disabled:opacity-50"
      />
    </label>
  );
}
/** One small message at a time, read out and gone by itself. */
export function Toast({ text }: { text?: { id: number; body: string } }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-[calc(88px+env(safe-area-inset-bottom))] z-50 flex justify-center md:bottom-8"
    >
      {text && (
        <p
          key={text.id}
          className="flex items-center gap-2 rounded-full bg-foreground py-3 pr-5 pl-4 text-[15px] text-white motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3"
        >
          <Check size={20} />
          {text.body}
        </p>
      )}
    </div>
  );
}
export function NotHere({ title, body }: { title: string; body: string }) {
  const { t } = useApp();
  return (
    <Empty title={title} body={body}>
      <Link href="/friends" className={pill("secondary", true)}>
        {t.navPlans}
      </Link>
    </Empty>
  );
}
