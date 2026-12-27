"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import useSWR from "swr";
import { fill } from "@/lib/format";
import { type Payload, social } from "@/lib/social";
import {
  Bones,
  caption,
  Failed,
  heading,
  Page,
  panel,
  round,
  Switch,
  useAction,
  useApp,
  Waiting,
} from "../app/kit";
import { Check, Minus, Refresh } from "../icons";
import { Photo } from "../photo";

const plus = [
  "unlimitedLikes",
  "filters",
  "likedYou",
  "rewind",
  "morePlans",
] as const;
const prime = [
  "photoInsights",
  "priorityLikes",
  "incognito",
  "joinPriority",
] as const;

export function usePlan() {
  const state = useSWR<Payload>("billing/entitlements", {
    refreshInterval: 300000,
  });
  const info = state.data?.entitlements;
  const end = info?.expires_at ? Date.parse(info.expires_at) : undefined;
  const [now, tick] = useState(Date.now);
  useEffect(() => {
    if (end && end > now) {
      const timer = setTimeout(
        () => tick(Date.now()),
        Math.min(60000, end - now + 1),
      );
      return () => clearTimeout(timer);
    }
  }, [end, now]);
  const tier =
    !info || (end !== undefined && !Number.isFinite(end))
      ? undefined
      : end !== undefined && end <= now
        ? "free"
        : !info.tier || info.tier === "free"
          ? "free"
          : info.tier === "plus" || info.tier === "prime"
            ? info.tier
            : undefined;
  return { ...state, tier, end };
}

/** Prime's own switch: only people you like see you. */
export function Incognito() {
  const { t } = useApp(),
    a = useAction(),
    { tier } = usePlan();
  const { data, mutate } = useSWR<Payload>(
    tier === "prime" ? "discovery/privacy" : null,
  );
  const on = data?.privacy?.incognito === true;
  return (
    <>
      <Switch
        label={t.settingsIncognito}
        body={t.billingPerkBody.incognito}
        checked={on}
        disabled={a.busy || !data}
        change={(incognito) =>
          a.run(async () => {
            await social("discovery/privacy", "PUT", {
              privacy: { incognito },
            });
            await mutate();
          })
        }
      />
      {a.error}
    </>
  );
}
function Insights() {
  const { t, me } = useApp();
  const { data, error, mutate } = useSWR<Payload>(
    `profile/photo-insights?utc_offset_minutes=${-new Date().getTimezoneOffset()}`,
  );
  if (!data)
    return error ? (
      <Failed error={error} retry={() => mutate()} />
    ) : (
      <Bones className="h-48 rounded-3xl" />
    );
  if (!data.unlocked) return <p className={caption}>{t.insightLocked}</p>;
  const min = data.minimum_decisions;
  return (
    <section className={`${panel} space-y-5 p-5 ring-1 ring-divider/60 sm:p-6`}>
      <div>
        <h2 className={heading}>{t.insightTitle}</h2>
        <p className={`${caption} mt-1`}>
          {min ? fill(t.insightSample, { count: min }) : t.insightSubtitle}
        </p>
      </div>
      {data.totals && (
        <dl className="grid grid-cols-3 gap-4">
          {[
            [t.insightSeen, data.totals.seen],
            [t.insightLiked, data.totals.liked],
            [t.insightMatches, data.totals.matches],
          ].map(([title, n]) => (
            <div key={title} className="flex flex-col-reverse justify-end">
              <dt className={caption}>{title}</dt>
              <dd className="text-[28px] tracking-[-.02em]">{n ?? 0}</dd>
            </div>
          ))}
        </dl>
      )}
      <ul className="space-y-3">
        {me.photo_ids?.map((id, i) => {
          const r = data.photos?.find((row) => row.photo_id === id),
            likes = r?.likes ?? 0;
          const enough =
            r &&
            min != null &&
            r.decisions >= min &&
            r.decisions > 0 &&
            likes >= 0 &&
            likes <= r.decisions;
          const share = enough ? Math.round((100 * likes) / r.decisions) : 0;
          return (
            <li className="flex items-center gap-4" key={id}>
              <span className="relative size-14 shrink-0 overflow-hidden rounded-2xl">
                <Photo small id={id} />
              </span>
              <div className="min-w-0 flex-1">
                <p>{fill(t.insightPhoto, { number: i + 1 })}</p>
                <p className={caption}>
                  {enough
                    ? fill(t.insightStats, { likes, total: r.decisions })
                    : t.insightNoData}
                </p>
              </div>
              {enough && <span className="text-xl text-accent">{share}%</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
export function MembershipPage() {
  const { lang, t } = useApp(),
    { tier, end, error, mutate, data, isValidating } = usePlan();
  const paid = tier === "plus" || tier === "prime";
  return (
    <Page
      title={t.membership}
      back="profile"
      width="reading"
      actions={
        <button
          type="button"
          className={round}
          aria-label={t.refreshPlan}
          title={t.refreshPlan}
          disabled={isValidating}
          onClick={() => mutate()}
        >
          <Refresh className={isValidating ? "motion-safe:animate-spin" : ""} />
        </button>
      }
    >
      {!data ? (
        error ? (
          <Failed error={error} retry={() => mutate()} />
        ) : (
          <Waiting>
            <Bones className="h-40 rounded-3xl" />
          </Waiting>
        )
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-10">
          <div className="space-y-6 lg:sticky lg:top-8">
            <div className="flex items-center gap-4 rounded-3xl bg-accent-soft p-6 text-accent-deep">
              <div className="mr-auto min-w-0">
                <p>{t.billingYourPlan}</p>
                <h2 className="mt-1 text-[32px] leading-tight tracking-[-.03em]">
                  {tier
                    ? paid
                      ? `Simetry ${tier === "prime" ? "Prime" : "Plus"}`
                      : t.freeTier
                    : "—"}
                </h2>
                {!tier && <p className="mt-2">{t.unknownPlan}</p>}
                {paid && end ? (
                  <p className="mt-2 text-sm">
                    {t.periodEnd}{" "}
                    {new Date(end).toLocaleDateString(lang, {
                      dateStyle: "long",
                    })}
                  </p>
                ) : null}
              </div>
              <Image
                width={88}
                height={88}
                alt=""
                src={
                  tier === "prime"
                    ? "/perk_priorityLikes_still.png"
                    : "/perk_unlimitedLikes_still.png"
                }
              />
            </div>
            {tier === "prime" && (
              <div className={`${panel} p-5 ring-1 ring-divider/60`}>
                <Incognito />
              </div>
            )}
            <p className="text-foreground-muted">{t.appManage}</p>
          </div>
          <div className="min-w-0 space-y-6">
            {tier === "prime" && <Insights />}
            <div className={`${panel} p-5 ring-1 ring-divider/60 sm:p-6`}>
              <table className="w-full text-left">
                <thead>
                  <tr>
                    <th className={`${heading} pb-3 font-medium`}>
                      {t.billingCompareTitle}
                    </th>
                    {["Plus", "Prime"].map((text) => (
                      <th
                        key={text}
                        className="w-14 pb-3 text-center font-medium sm:w-20"
                      >
                        {text}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...plus, ...prime].map((id, i) => (
                    <tr className="border-t border-divider/60" key={id}>
                      <th className="py-3.5 pr-2 font-medium">
                        <span className="flex items-center gap-3">
                          <Image
                            width={40}
                            height={40}
                            className="hidden sm:block"
                            src={`/perk_${id}_still.png`}
                            alt=""
                          />
                          <span>
                            {t.billingPerk[id]}
                            <span className={`${caption} block`}>
                              {t.billingPerkBody[id]}
                            </span>
                          </span>
                        </span>
                      </th>
                      {[i < plus.length, true].map((ok, j) => (
                        <td key={j ? "Prime" : "Plus"}>
                          <span
                            className={`grid place-items-center ${ok ? "text-accent" : "text-foreground-muted"}`}
                          >
                            {ok ? <Check /> : <Minus size={18} />}
                            <span className="sr-only">
                              {ok
                                ? t.billingIncludedCheck
                                : t.billingNotIncluded}
                            </span>
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </Page>
  );
}
