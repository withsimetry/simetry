"use client";
import Link from "next/link";
import { type ReactNode, useState } from "react";
import useSWR from "swr";
import { api, type Language, type Profile, site } from "@/lib/client";
import { fill } from "@/lib/format";
import { type Payload, pages, social } from "@/lib/social";
import {
  Bones,
  caption,
  Empty,
  Failed,
  heading,
  Page,
  panel,
  Sheet,
  Switch,
  useAction,
  useApp,
  Waiting,
} from "../app/kit";
import { ChevronRight, External } from "../icons";
import { Button, field, Label } from "../ui";
import { Incognito, usePlan } from "./membership";

const row =
  "flex min-h-[60px] w-full items-center gap-3 px-5 py-3 text-left transition-colors hover:bg-canvas focus-visible:-outline-offset-4!";
function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className={`${heading} mb-3`}>{title}</h2>
      <div
        className={`${panel} divide-y divide-divider/60 overflow-hidden ring-1 ring-divider/60`}
      >
        {children}
      </div>
    </section>
  );
}
export function SettingsPage() {
  const { t, me, lang, change, logout, update, refresh, toast } = useApp();
  const { tier } = usePlan();
  const a = useAction();
  const [deleting, remove] = useState(false);
  const d = me.details;
  const ready = !!d?.interested_in?.length && !!d.looking_for?.length;
  return (
    <Page title={t.settings} back="profile" width="narrow">
      <div className="space-y-8">
        <Group title={t.privacySection}>
          <div className="space-y-3 px-5 py-4">
            <Switch
              label={t.showMe}
              body={t.settingsVisibleBody}
              checked={!!me.visible}
              disabled={a.busy || (!me.visible && !ready)}
              change={(visible) =>
                a.run(async () => {
                  const r = await api("draft", {
                    display_name: me.display_name,
                    bio: me.bio ?? "",
                    visible,
                    details: {
                      ...d,
                      intents: visible
                        ? [...new Set([...(d?.intents ?? ["plans"]), "dating"])]
                        : d?.intents,
                    },
                  });
                  if (!r.profile) throw Error();
                  update(r.profile as Profile);
                  refresh();
                })
              }
            />
            {!me.visible && !ready && <DatingSetup />}
            {a.error}
          </div>
          {tier === "prime" && (
            <div className="space-y-3 px-5 py-4">
              <Incognito />
            </div>
          )}
          <Link href="/settings/blocked" className={row}>
            <span className="mr-auto">{t.blockedTitle}</span>
            <ChevronRight size={20} />
          </Link>
        </Group>
        <Group title={t.accountSection}>
          <Link href="/settings/security" className={row}>
            <span className="mr-auto">{t.accountSecurity}</span>
            <ChevronRight size={20} />
          </Link>
          <Link href="/profile/membership" className={row}>
            <span className="mr-auto">{t.membership}</span>
            <ChevronRight size={20} />
          </Link>
          <label className={`${row} relative cursor-pointer`}>
            <span className="mr-auto">{t.settingsLanguage}</span>
            <select
              className="h-11 rounded-xl border border-divider bg-surface px-3"
              value={lang}
              onChange={(e) => change(e.target.value as Language)}
            >
              <option value="en">English</option>
              <option value="id">Bahasa Indonesia</option>
              <option value="ms">Bahasa Melayu</option>
            </select>
          </label>
        </Group>
        <Group title={t.aboutSection}>
          <button
            type="button"
            className={row}
            onClick={() =>
              a.run(async () => {
                await navigator.clipboard.writeText(
                  fill(t.inviteText, { link: site(lang) }),
                );
                toast(t.linkCopied);
              })
            }
          >
            <span className="mr-auto">{t.inviteFriends}</span>
            <span className={caption}>{t.copyLink}</span>
          </button>
          {[
            ["support", t.legalSupport],
            ["community", t.legalCommunity],
            ["privacy", t.legalPrivacy],
            ["terms", t.legalTerms],
          ].map(([path, title]) => (
            <a
              key={path}
              className={row}
              href={`${site(lang)}/${path}`}
              target="_blank"
              rel="noreferrer"
            >
              <span className="mr-auto">{title}</span>
              <External size={20} />
            </a>
          ))}
        </Group>
        <div className="space-y-2">
          <Button secondary onClick={logout}>
            {t.signOut}
          </Button>
          <button
            type="button"
            className="min-h-12 w-full rounded-full text-destructive hover:bg-[#fdecea]"
            onClick={() => remove(true)}
          >
            {t.deleteAccount}
          </button>
        </div>
      </div>
      {deleting && <DeleteAccount close={() => remove(false)} />}
    </Page>
  );
}
function DatingSetup() {
  const { t } = useApp();
  return (
    <Link href="/profile/edit" className="block text-accent underline">
      {t.onboardingGoalTitle}
    </Link>
  );
}
function DeleteAccount({ close }: { close: () => void }) {
  const { t } = useApp(),
    a = useAction();
  const [typed, type] = useState("");
  return (
    <Sheet title={t.deleteAccountTitle} close={close}>
      <p className="text-foreground-secondary">{t.deleteAccountBody}</p>
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          void a.run(async () => {
            await api("deleteAccount");
            sessionStorage.clear();
            location.replace("/");
          });
        }}
      >
        <Label title={fill(t.deleteType, { word: t.deleteWord })}>
          <input
            className={field}
            autoComplete="off"
            autoCapitalize="characters"
            value={typed}
            onChange={(e) => type(e.target.value)}
          />
        </Label>
        {a.error}
        <Button
          danger
          busy={a.busy}
          disabled={typed.trim().toUpperCase() !== t.deleteWord}
        >
          {t.deleteAccountConfirm}
        </Button>
      </form>
    </Sheet>
  );
}
export function BlockedPage() {
  const { t } = useApp(),
    a = useAction();
  const { data, error, mutate } = useSWR("blocks/all", () =>
    pages("blocks", (r) => r.members),
  );
  return (
    <Page title={t.blockedTitle} back="settings" width="narrow">
      {a.error}
      {!data ? (
        error ? (
          <Failed error={error} retry={() => mutate()} />
        ) : (
          <Waiting>
            <Bones className="h-40 rounded-3xl" />
          </Waiting>
        )
      ) : !data.length ? (
        <Empty
          art="shield"
          title={t.blockedEmptyTitle}
          body={t.blockedEmptyBody}
        />
      ) : (
        <>
          <p className="mb-4 text-foreground-muted">{t.blockedListBody}</p>
          <ul
            className={`${panel} divide-y divide-divider/60 ring-1 ring-divider/60`}
          >
            {data.map((p) => (
              <li
                key={p.account_id}
                className="flex min-h-16 items-center gap-3 px-5 py-3"
              >
                <span className="mr-auto min-w-0 truncate">
                  {p.display_name || t.chatsMemberFallback}
                </span>
                <Button
                  small
                  secondary
                  disabled={a.busy}
                  onClick={() =>
                    a.run(async () => {
                      await social(`blocks/${p.account_id}`, "DELETE");
                      await mutate();
                    })
                  }
                >
                  {t.unblock}
                </Button>
              </li>
            ))}
          </ul>
        </>
      )}
    </Page>
  );
}
export function SecurityPage() {
  const { t } = useApp();
  const emails = useSWR<Payload>("account/emails"),
    methods = useSWR<Payload>("account/sign-in-methods");
  const error = emails.error ?? methods.error;
  const retry = () => Promise.all([emails.mutate(), methods.mutate()]);
  const names: Record<string, string> = {
    google: t.loginGoogleName,
    apple: t.loginAppleName,
    microsoft: t.loginMicrosoftName,
    linkedin: t.loginLinkedInName,
  };
  const line = (name: string, value: string) => (
    <div
      key={name}
      className="flex min-h-[60px] flex-wrap items-center gap-x-4 px-5 py-3"
    >
      <span className="mr-auto">{name}</span>
      <span className="text-foreground-muted [overflow-wrap:anywhere]">
        {value}
      </span>
    </div>
  );
  return (
    <Page title={t.accountSecurity} back="settings" width="narrow">
      {!emails.data || !methods.data ? (
        error ? (
          <Failed error={error} retry={retry} />
        ) : (
          <Waiting>
            <Bones className="h-52 rounded-3xl" />
          </Waiting>
        )
      ) : (
        <div className="space-y-8">
          <Group title={t.securityEmailsTitle}>
            {line(t.campusEmail, emails.data.campus_email || t.passwordOff)}
            {line(t.personalEmail, emails.data.personal_email || t.passwordOff)}
          </Group>
          <Group title={t.securityMethodsTitle}>
            {line(
              t.securityPassword,
              methods.data.has_password ? t.passwordOn : t.passwordOff,
            )}
            {methods.data.providers?.map((p) =>
              line(names[p] ?? p, t.passwordOn),
            )}
          </Group>
          <p className="text-foreground-muted">
            {t.securityBody} {t.passwordHow}
          </p>
        </div>
      )}
    </Page>
  );
}
