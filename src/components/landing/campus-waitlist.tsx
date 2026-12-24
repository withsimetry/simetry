"use client";

import { type FormEvent, useState, useTransition } from "react";
import { MovingLabel } from "@/components/common/moving-label";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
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

export function CampusWaitlist() {
  const { locale, t, path } = useI18n();
  const words = t.campuses.waitlist;
  const [email, setEmail] = useState("");
  const [domain, setDomain] = useState("");
  const [problem, setProblem] = useState<Problem | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, startSending] = useTransition();

  const answers: Record<Exclude<WaitlistResult, "ok">, string> = {
    supported: words.supported,
    invalid: words.invalid,
    limited: words.limited,
    failed: words.failed,
  };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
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

  return (
    <div className="bg-surface mx-auto mt-10 max-w-3xl rounded-[32px] p-6 text-left shadow-[var(--glass-shadow)] md:mt-14 md:p-10">
      {sent ? (
        <div className="text-center">
          {/* The form is gone, so focus moves here and it is read out. */}
          <h3 tabIndex={-1} ref={focus} className="outline-none">
            {words.doneTitle}
          </h3>
          <p className="text-foreground-secondary mt-2 [overflow-wrap:anywhere]">
            {fill(words.doneBody, {
              email: email.trim(),
              domain: domain.trim().replace(/^@/, ""),
            })}
          </p>
          <button
            type="button"
            className={actionClass({
              secondary: true,
              small: true,
              className: "mt-5",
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
          <div className="text-center">
            <h3 id="waitlist-title">{words.title}</h3>
            <p className="text-foreground-secondary mt-2">{words.body}</p>
          </div>
          <form
            className="mt-6 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:gap-3"
            aria-labelledby="waitlist-title"
            noValidate
            onSubmit={submit}
          >
            <Field data-invalid={problem?.field === "email"}>
              <FieldLabel htmlFor="waitlist-email">{words.email}</FieldLabel>
              <Input
                id="waitlist-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder={words.emailPlaceholder}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={problem?.field === "email"}
                aria-describedby={
                  problem?.field === "email" ? "waitlist-problem" : undefined
                }
              />
            </Field>
            <Field data-invalid={problem?.field === "domain"}>
              <FieldLabel htmlFor="waitlist-domain">{words.domain}</FieldLabel>
              <Input
                id="waitlist-domain"
                name="domain"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                maxLength={253}
                placeholder={words.domainPlaceholder}
                value={domain}
                onChange={(event) => setDomain(event.target.value)}
                aria-invalid={problem?.field === "domain"}
                aria-describedby={
                  problem?.field === "domain"
                    ? "waitlist-problem"
                    : "waitlist-domain-note"
                }
              />
            </Field>
            {/* Out of sight and out of the tab order: see `website` in the
                server action. */}
            <input
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <button
              type="submit"
              disabled={sending}
              className={actionClass({
                size: "min-h-12 rounded-full px-7",
                // Level with the inputs, under the height of their labels.
                className: "md:mt-[27px] md:self-start disabled:opacity-60",
              })}
            >
              <MovingLabel>{sending ? words.sending : words.send}</MovingLabel>
            </button>
          </form>
          {problem ? (
            <FieldError id="waitlist-problem" className="mt-3">
              {problem.message}
            </FieldError>
          ) : (
            <p
              id="waitlist-domain-note"
              className="text-foreground-muted mt-3 text-sm"
            >
              {words.domainNote}
            </p>
          )}
          <p className="text-foreground-muted mt-1 text-sm">
            {words.use}{" "}
            <a className="underline underline-offset-4" href={path("/privacy")}>
              {words.privacy}
            </a>
          </p>
        </>
      )}
    </div>
  );
}
