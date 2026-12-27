"use client";
import { type ReactNode, useState } from "react";
import useSWR, { useSWRConfig } from "swr";
import { ApiError } from "@/lib/client";
import { fill, planDay } from "@/lib/format";
import { campus, type Payload, type Person, social } from "@/lib/social";
import {
  Bones,
  Confirm,
  caption,
  Failed,
  heading,
  NotHere,
  Page,
  PersonLine,
  panel,
  round,
  Sheet,
  Stale,
  useAction,
  useApp,
  Waiting,
} from "../app/kit";
import { CalendarDays, Lock, MapPin, Share, Users } from "../icons";
import { Button, field, Label } from "../ui";
import { Cover, seatsLeft, seatText, washes } from "./cover";

type Ask = {
  title: string;
  body: string;
  action: string;
  keep: string;
  danger?: boolean;
  run: () => Promise<void>;
};

export function PlanPage({ id }: { id: string }) {
  const { t, lang, me, back, toast, go } = useApp();
  const path = `plans/${id}`;
  const { mutate: any } = useSWRConfig();
  const { data, error, mutate } = useSWR<Payload>(path);
  const a = useAction();
  const [ask, confirm] = useState<Ask>();
  const [note, write] = useState("");
  const [sharing, share] = useState(false);
  const p = data?.plan;
  if (!p)
    return (
      <Page title={t.navPlans} back="friends" width="reading">
        {!error ? (
          <Waiting>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
              <Bones className="aspect-[1.9] rounded-3xl" />
              <Bones className="h-64 rounded-3xl" />
            </div>
          </Waiting>
        ) : error instanceof ApiError && [403, 404].includes(error.status) ? (
          <NotHere
            title={t.planUnavailableTitle}
            body={t.planUnavailableBody}
          />
        ) : (
          <Failed error={error} retry={() => mutate()} />
        )}
      </Page>
    );
  const host = p.my_role === "host",
    joined = p.my_role === "member",
    pending = p.my_role === "requested",
    open = !p.status || p.status === "open",
    locked = p.status === "locked",
    left = seatsLeft(p),
    requests = p.requests ?? [];
  async function act(suffix: string, method = "POST", body?: object) {
    await social(path + suffix, method, body);
    await mutate();
    void any(
      (k) =>
        k === "rooms" || (typeof k === "string" && k.startsWith("$inf$plans")),
    );
  }
  const audience =
    p.audience === "any"
      ? t.planEveryStudent
      : p.targets?.length
        ? p.targets.map((x) => campus(x.campus_id)).join(", ")
        : p.host.campus_id
          ? campus(p.host.campus_id)
          : t.planMyUniversity;
  const facts: [ReactNode, string, string][] = [
    [<CalendarDays key="d" />, t.planFactWhen, planDay(t, lang, p.date)],
    [<MapPin key="m" />, t.planFactWhere, p.place || t.planAnywhere],
    [
      <Users key="u" />,
      t.planOpenTo,
      p.gender ? `${audience}, ${t.sameGender.toLowerCase()}` : audience,
    ],
  ];
  const out: Ask | undefined = host
    ? {
        title: t.planCancelTitle,
        body: t.planCancelBody,
        action: t.planCancel,
        keep: t.planKeep,
        run: async () => {
          await act("", "DELETE").catch((e) => {
            // It is gone, which is what was asked.
            if (!(e instanceof ApiError) || e.status !== 404) throw e;
          });
          back("friends");
        },
      }
    : joined
      ? {
          title: t.planLeaveTitle,
          body: t.planLeaveBody,
          action: t.leave,
          keep: t.planStay,
          run: () => act(`/requests/${me.account_id}`, "DELETE"),
        }
      : pending
        ? {
            title: t.planCancelRequestTitle,
            body: t.planCancelRequestBody,
            action: t.planCancelRequest,
            keep: t.planKeep,
            run: () => act(`/requests/${me.account_id}`, "DELETE"),
          }
        : undefined;
  const members = (list: Person[]) =>
    list.map((person) => (
      <PersonLine
        key={person.account_id}
        person={person}
        note={person.account_id === me.account_id ? t.planYou : undefined}
      >
        {host && open
          ? (close) => (
              <button
                type="button"
                className="flex min-h-14 w-full items-center rounded-2xl border border-divider px-4 text-left hover:bg-canvas"
                onClick={() => {
                  close();
                  const name = person.display_name ?? "";
                  confirm({
                    title: fill(t.planRemoveTitle, { name }),
                    body: t.planRemoveBody,
                    action: fill(t.planRemove, { name }),
                    keep: t.planKeepThem,
                    run: () => act(`/requests/${person.account_id}`, "DELETE"),
                  });
                }}
              >
                {fill(t.planRemove, { name: person.display_name ?? "" })}
              </button>
            )
          : undefined}
      </PersonLine>
    ));
  return (
    <Page
      title={p.title}
      back="friends"
      width="reading"
      actions={
        open && left > 0 && (!p.gender || host) ? (
          <button
            type="button"
            className={round}
            aria-label={t.planShare}
            title={t.planShare}
            onClick={() => share(true)}
          >
            <Share />
          </button>
        ) : undefined
      }
    >
      <Stale error={error} retry={() => mutate()} />
      <div className="grid gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_1fr]">
        <div className="relative aspect-[1.6] overflow-hidden rounded-3xl bg-surface-muted sm:aspect-[2]">
          <Cover p={p} sizes="(min-width:1024px) 640px, 100vw" />
          <span
            className={`absolute bottom-4 left-4 rounded-full px-4 py-2 text-[15px] ${washes[p.category] ?? washes.hangout}`}
          >
            {t.planCategory[p.category] ?? t.planCategory.hangout}
          </span>
        </div>
        <aside className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div
            className={`${panel} space-y-5 p-5 ring-1 ring-divider/60 lg:sticky lg:top-8`}
          >
            <dl className="space-y-4">
              {facts.map(([icon, name, value]) => (
                <div key={name} className="relative pl-9">
                  <dt className={caption}>
                    <span className="absolute top-0.5 left-0">{icon}</span>
                    {name}
                  </dt>
                  <dd className="[overflow-wrap:anywhere]">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="rounded-2xl bg-canvas px-4 py-3">{seatText(t, p)}</p>
            {!ask && a.error}
            {locked && (host || joined) && (
              <Button onClick={() => go(`chats/plans/${p.id}`)}>
                {t.planOpenChat}
              </Button>
            )}
            {host && open && (
              <>
                <Button
                  disabled={!p.members?.length || a.busy}
                  onClick={() =>
                    confirm({
                      title: `${t.planLock}?`,
                      body: t.planLockHint,
                      action: t.planLock,
                      keep: t.cancel,
                      danger: false,
                      run: async () => {
                        await act("/lock");
                        toast(t.planLockedTitle);
                      },
                    })
                  }
                >
                  <Lock size={20} />
                  {p.members?.length
                    ? fill(t.planLockWith, { count: p.members.length })
                    : t.planLock}
                </Button>
                {!p.members?.length && (
                  <p className={caption}>{t.planLockHint}</p>
                )}
              </>
            )}
            {joined && open && <p className={caption}>{t.planAcceptedNote}</p>}
            {pending && <p className="text-accent-deep">{t.planRequested}</p>}
            {open && !host && !joined && !pending && (
              <Join
                full={!left}
                note={note}
                write={write}
                busy={a.busy}
                send={() =>
                  a.run(async () => {
                    await act("/requests", "POST", { note: note.trim() });
                    write("");
                    toast(t.planSentTitle);
                  })
                }
              />
            )}
            {(open || locked) && out && (
              <button
                type="button"
                className="min-h-11 w-full rounded-full text-[15px] text-foreground-muted hover:bg-canvas hover:text-foreground"
                onClick={() => confirm(out)}
              >
                {out.action}
              </button>
            )}
            <p className={`${caption} border-t border-divider/60 pt-4`}>
              {t.planSafetyTip}
            </p>
          </div>
        </aside>
        <div className="min-w-0 space-y-7">
          {p.details && (
            <p className="text-lg leading-[1.55] whitespace-pre-wrap [overflow-wrap:anywhere]">
              {p.details}
            </p>
          )}
          {host && open && (
            <section aria-label={t.planRequests}>
              <h2 className={`${heading} mb-3`}>
                {t.planRequests}
                {requests.length > 0 && (
                  <span className="text-foreground-muted">
                    {" "}
                    {requests.length}
                  </span>
                )}
              </h2>
              {!requests.length ? (
                <p className="text-foreground-muted">{t.planNoRequests}</p>
              ) : (
                <ul className="space-y-3">
                  {requests.map((person) => (
                    <li
                      key={person.account_id}
                      className={`${panel} space-y-4 p-4 ring-1 ring-divider/60 sm:p-5`}
                    >
                      <PersonLine person={person} />
                      {person.note && (
                        <p className="[overflow-wrap:anywhere] whitespace-pre-wrap">
                          {person.note}
                        </p>
                      )}
                      <div className="flex gap-2">
                        {[true, false].map((accept) => (
                          <Button
                            small
                            key={String(accept)}
                            secondary={!accept}
                            disabled={a.busy || (accept && !left)}
                            onClick={() =>
                              a.run(async () => {
                                await act(
                                  `/requests/${person.account_id}`,
                                  "PUT",
                                  { accept },
                                );
                                if (accept)
                                  toast(
                                    fill(t.planAccepted, {
                                      name: person.display_name ?? "",
                                    }),
                                  );
                              })
                            }
                          >
                            {accept ? t.planAcceptShort : t.planSkipShort}
                          </Button>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}
          <section aria-label={t.planWhosIn} className="space-y-4">
            <h2 className={heading}>{t.planWhosIn}</h2>
            <PersonLine
              person={p.host}
              note={
                host
                  ? `${t.planYou}, ${t.planHostedBy.toLowerCase()}`
                  : fill(t.planHostMark, { name: campus(p.host.campus_id) })
              }
            />
            {members(p.members ?? [])}
          </section>
        </div>
      </div>
      {ask && (
        <Confirm
          {...ask}
          close={() => confirm(undefined)}
          run={async () => {
            await ask.run();
            confirm(undefined);
          }}
        />
      )}
      {sharing && <SharePlan id={p.id} close={() => share(false)} />}
    </Page>
  );
}
function Join({
  full,
  note,
  write,
  busy,
  send,
}: {
  full: boolean;
  note: string;
  write: (note: string) => void;
  busy: boolean;
  send: () => void;
}) {
  const { t } = useApp();
  if (full) return <p className={caption}>{t.planFullNote}</p>;
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        send();
      }}
    >
      <Label title={t.planNoteLabel}>
        <textarea
          className={`${field} min-h-24 resize-y py-3`}
          placeholder={t.planNoteHint}
          value={note}
          onChange={(e) => write(e.target.value)}
          maxLength={300}
        />
      </Label>
      <Button busy={busy} disabled={!note.trim()}>
        {t.planAsk}
      </Button>
    </form>
  );
}
function SharePlan({ id, close }: { id: string; close: () => void }) {
  const { t, toast } = useApp();
  const a = useAction();
  const url = `https://www.simetry.app/plan/${id}`;
  // The link only works after the host's side of it is opened.
  const publish = () => social(`plans/${id}/share`, "POST");
  return (
    <Sheet title={t.planShare} close={close}>
      <p className="text-foreground-secondary">{t.planShareBody}</p>
      <p className="truncate rounded-2xl bg-canvas px-4 py-3 text-[15px]">
        {url}
      </p>
      {a.error}
      <Button
        busy={a.busy}
        onClick={() =>
          a.run(async () => {
            await publish();
            await navigator.clipboard.writeText(url);
            close();
            toast(t.linkCopied);
          })
        }
      >
        {t.copyLink}
      </Button>
    </Sheet>
  );
}
