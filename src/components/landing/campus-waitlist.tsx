"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import Lenis from "lenis";
import { XIcon } from "lucide-react";
import Image from "next/image";
import {
  type FormEvent,
  useEffect,
  useRef,
  useState,
  useTransition,
} from "react";
import { MovingLabel } from "@/components/common/moving-label";
import { RingLoader } from "@/components/common/ring-loader";
import { VerifiedSeal } from "@/components/landing/match/verified-seal";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useI18n } from "@/i18n/client";
import { fill } from "@/i18n/fill";
import { actionClass } from "@/lib/action-class";
import {
  joinCampusWaitlist,
  type WaitlistResult,
} from "./join-campus-waitlist";

const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const domainShape = /^@?[^\s@.]+(\.[^\s@.]+)+$/;

type Problem = { field: "email" | "domain" | "form"; message: string };

const focus = (node: HTMLElement | null) => node?.focus();

// A sheet from the bottom on a phone, as in the app; a card with the photo
// beside the form from 768px.
const popupLook =
  "fixed inset-x-0 bottom-0 z-50 max-h-[92svh] overflow-y-auto overscroll-contain rounded-t-[32px] bg-surface text-left text-foreground shadow-[0_32px_80px_-24px_rgb(var(--shadow-rgb)/35%)] outline-none transition-[translate,opacity] duration-500 ease-[var(--ease-roll)] data-starting-style:translate-y-full data-ending-style:translate-y-full motion-reduce:transition-none md:inset-x-auto md:top-1/2 md:bottom-auto md:left-1/2 md:grid md:max-h-[calc(100svh-48px)] md:w-[900px] md:max-w-[calc(100%-48px)] md:-translate-x-1/2 md:-translate-y-1/2 md:grid-cols-[46%_minmax(0,1fr)] md:rounded-[32px] md:data-starting-style:-translate-y-[calc(50%-32px)] md:data-starting-style:opacity-0 md:data-ending-style:-translate-y-[calc(50%-32px)] md:data-ending-style:opacity-0";

/** Under the campus list: a short question and a text link to the request. */
export function CampusWaitlist() {
  const { locale, t, path } = useI18n();
  const words = t.campuses.waitlist;
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [domain, setDomain] = useState("");
  const [problem, setProblem] = useState<Problem | null>(null);
  const [sent, setSent] = useState(false);
  // On a phone the photo makes way for the keyboard, as the app's does.
  const [typing, setTyping] = useState(false);
  const [sending, startSending] = useTransition();
  const popup = useRef<HTMLDivElement>(null);
  const emailInput = useRef<HTMLInputElement>(null);

  // The dialog locks the page, and the smooth scroller has to be told too.
  useEffect(() => {
    if (!open) return;
    const scroller = Lenis.get(document.documentElement);
    scroller?.stop();
    return () => scroller?.start();
  }, [open]);

  const answers: Record<Exclude<WaitlistResult, "ok">, string> = {
    supported: words.supported,
    invalid: words.invalid,
    limited: words.limited,
    failed: words.failed,
  };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const address = email.trim();
    const host = domain.trim();
    const wrong: Problem | null = !emailShape.test(address)
      ? { field: "email", message: words.emailError }
      : !domainShape.test(host)
        ? { field: "domain", message: words.domainError }
        : null;
    setProblem(wrong);
    if (wrong) {
      form.querySelector<HTMLInputElement>(`[name="${wrong.field}"]`)?.focus();
      return;
    }
    const website = String(new FormData(form).get("website") ?? "");
    startSending(async () => {
      const result = await joinCampusWaitlist({
        email: address,
        domain: host,
        language: locale,
        website,
      }).catch((): WaitlistResult => "failed");
      if (result === "ok") setSent(true);
      else setProblem({ field: "form", message: answers[result] });
    });
  }

  // Once it has closed: what was typed stays, a finished request does not.
  function settle(nowOpen: boolean) {
    if (nowOpen) return;
    setProblem(null);
    setTyping(false);
    if (sent) {
      setSent(false);
      setDomain("");
    }
  }

  return (
    <div className="mt-8 flex flex-wrap items-baseline justify-center gap-x-2 text-center text-base md:mt-12 md:text-lg">
      <p className="text-foreground-secondary">{words.teaser}</p>
      <Dialog open={open} onOpenChange={setOpen} onOpenChangeComplete={settle}>
        <DialogTrigger className="text-accent decoration-accent/40 hover:text-accent-deep active:text-accent-deep pointer-events-auto inline-flex min-h-11 cursor-pointer items-center underline underline-offset-4 transition-colors hover:decoration-current">
          {words.open}
        </DialogTrigger>
        <DialogPortal>
          <DialogOverlay
            className="bg-[rgb(var(--scrim-rgb)/36%)]"
            data-lenis-prevent
          />
          <DialogPrimitive.Popup
            ref={popup}
            className={popupLook}
            data-lenis-prevent
            // No keyboard jumping up on a phone before anything is read.
            initialFocus={(by) =>
              by === "touch" ? popup.current : emailInput.current
            }
          >
            <div
              className={`p-3 pb-0 md:pb-3 ${typing ? "max-md:hidden" : ""}`}
            >
              <div className="bg-surface-muted relative aspect-[2/1] overflow-hidden rounded-[22px] md:aspect-auto md:h-full md:min-h-[520px]">
                <Image
                  src="/good-times/campus-request.webp"
                  alt=""
                  fill
                  // Cropped to a portrait beside the form, so wider than its box.
                  sizes="(min-width: 768px) 820px, 100vw"
                  className="object-cover object-[50%_30%] md:object-[79%_50%]"
                />
              </div>
            </div>

            <div
              className={`flex min-w-0 flex-col justify-center px-6 pb-[max(24px,env(safe-area-inset-bottom))] md:px-8 md:py-10 lg:px-10 ${typing ? "max-md:pt-16" : "pt-5"}`}
            >
              {sent ? (
                <div className="flex flex-col items-center py-4 text-center">
                  <VerifiedSeal className="text-accent size-16" />
                  <DialogTitle
                    tabIndex={-1}
                    ref={focus}
                    className="mt-5 text-[28px] outline-none"
                  >
                    {words.doneTitle}
                  </DialogTitle>
                  <DialogDescription className="text-foreground-secondary mt-2 [overflow-wrap:anywhere]">
                    {fill(words.doneBody, {
                      email: email.trim(),
                      domain: domain.trim().replace(/^@/, ""),
                    })}
                  </DialogDescription>
                  <DialogClose
                    className={actionClass({ className: "mt-8 w-full" })}
                  >
                    <MovingLabel>{words.done}</MovingLabel>
                  </DialogClose>
                  <button
                    type="button"
                    className={actionClass({
                      secondary: true,
                      className: "mt-3 w-full",
                    })}
                    onClick={() => {
                      setDomain("");
                      setSent(false);
                    }}
                  >
                    <MovingLabel>{words.again}</MovingLabel>
                  </button>
                </div>
              ) : (
                <>
                  <DialogTitle className="text-[28px] md:pr-8">
                    {words.title}
                  </DialogTitle>
                  <DialogDescription className="text-foreground-secondary mt-2">
                    {words.body}
                  </DialogDescription>
                  <form
                    className="mt-6 flex flex-col gap-4"
                    noValidate
                    onSubmit={submit}
                    onFocus={() => setTyping(true)}
                  >
                    <Field data-invalid={problem?.field === "email"}>
                      <FieldLabel htmlFor="waitlist-email">
                        {words.email}
                      </FieldLabel>
                      <Input
                        ref={emailInput}
                        id="waitlist-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        enterKeyHint="next"
                        maxLength={254}
                        placeholder={words.emailPlaceholder}
                        readOnly={sending}
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        aria-invalid={problem?.field === "email"}
                        aria-describedby={
                          problem?.field === "email"
                            ? "waitlist-email-error"
                            : undefined
                        }
                      />
                      {problem?.field === "email" && (
                        <FieldError id="waitlist-email-error">
                          {problem.message}
                        </FieldError>
                      )}
                    </Field>
                    <Field data-invalid={problem?.field === "domain"}>
                      <FieldLabel htmlFor="waitlist-domain">
                        {words.domain}
                      </FieldLabel>
                      <Input
                        id="waitlist-domain"
                        name="domain"
                        inputMode="url"
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        enterKeyHint="send"
                        maxLength={253}
                        placeholder={words.domainPlaceholder}
                        readOnly={sending}
                        value={domain}
                        onChange={(event) => setDomain(event.target.value)}
                        aria-invalid={problem?.field === "domain"}
                        aria-describedby={
                          problem?.field === "domain"
                            ? "waitlist-domain-error"
                            : "waitlist-domain-note"
                        }
                      />
                      {problem?.field === "domain" ? (
                        <FieldError id="waitlist-domain-error">
                          {problem.message}
                        </FieldError>
                      ) : (
                        <FieldDescription id="waitlist-domain-note">
                          {words.domainNote}
                        </FieldDescription>
                      )}
                    </Field>
                    {/* Out of sight and out of the tab order: see `website`
                        in the server action. */}
                    <input
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    {problem?.field === "form" && (
                      <p
                        role="alert"
                        className="bg-destructive/8 text-destructive rounded-2xl px-4 py-3 text-sm"
                      >
                        {problem.message}
                      </p>
                    )}
                    <button
                      type="submit"
                      // Not `disabled`, which would drop the keyboard focus.
                      aria-disabled={sending}
                      aria-label={sending ? words.sending : undefined}
                      className={actionClass({ className: "mt-1 w-full" })}
                    >
                      {/* As in the app: the loader takes the label's place and
                          the button keeps its size and colour. */}
                      <span className={sending ? "opacity-0" : ""}>
                        <MovingLabel>{words.send}</MovingLabel>
                      </span>
                      {sending && <RingLoader className="absolute" />}
                    </button>
                  </form>
                  <p className="text-foreground-muted mt-4 text-center text-[13px] leading-5">
                    {words.use}{" "}
                    <a
                      className="underline underline-offset-4"
                      href={path("/privacy")}
                    >
                      {words.privacy}
                    </a>
                  </p>
                </>
              )}
            </div>

            <DialogClose
              aria-label={words.close}
              className="bg-surface text-foreground absolute top-5 right-5 flex size-11 items-center justify-center rounded-full shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/10%),var(--glass-shadow)] transition-[rotate,scale] duration-500 ease-[var(--ease-roll)] hover:rotate-90 active:scale-95 motion-reduce:hover:rotate-0"
            >
              <XIcon className="size-[18px]" aria-hidden="true" />
            </DialogClose>
          </DialogPrimitive.Popup>
        </DialogPortal>
      </Dialog>
    </div>
  );
}
