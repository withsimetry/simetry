import { Check, ChevronRight, Minus, RefreshCw } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import useSWR from "swr";
import { social } from "@/lib/social";
import { Photo } from "../setup";
import { Bar, caption, State, tool, useAction, useApp } from "./shared";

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
  const state = useSWR("billing/entitlements", (path: string) => social(path), {
    refreshInterval: 60000,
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
    state.error || !info || (end !== undefined && !Number.isFinite(end))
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
export function MembershipLink() {
  const { go, t } = useApp();
  return (
    <button
      type="button"
      className="w-full flex items-center gap-3 rounded-3xl bg-accent-soft text-accent-deep mb-5 py-3 px-4 hover:brightness-95"
      onClick={() => go("profile/membership")}
    >
      <Image
        src="/perk_unlimitedLikes_still.png"
        width={44}
        height={44}
        alt=""
      />
      <span className="text-lg tracking-tight">{t.membership}</span>
      <ChevronRight className="ml-auto" size={20} />
    </button>
  );
}
function Privacy() {
  const { t } = useApp(),
    a = useAction();
  const { data, error, mutate } = useSWR("discovery/privacy", (s: string) =>
    social(s),
  );
  if (!data || error) return <State error={error} retry={mutate} />;
  const on = data.privacy?.incognito === true;
  return (
    <div className="rounded-3xl bg-canvas p-5">
      <label className="flex gap-4 items-center justify-between cursor-pointer">
        <span>
          {t.billingPerk.incognito}
          <span className={`${caption} block mt-1`}>
            {t.billingPerkBody.incognito}
          </span>
        </span>
        <input
          type="checkbox"
          role="switch"
          aria-checked={on}
          checked={on}
          aria-label={t.billingPerk.incognito}
          disabled={a.busy}
          className="appearance-none shrink-0 w-12 h-7 bg-divider rounded-full checked:bg-accent before:block before:size-6 before:bg-white before:rounded-full before:mx-0.5 before:transition-transform checked:before:translate-x-5"
          onChange={() =>
            a.run(async () => {
              await social("discovery/privacy", "PUT", {
                privacy: { incognito: !on },
              });
              await mutate();
            })
          }
        />
      </label>
      {a.error}
    </div>
  );
}
function Insights() {
  const { t, me } = useApp();
  const { data, error, mutate } = useSWR(
    `profile/photo-insights?utc_offset_minutes=${-new Date().getTimezoneOffset()}`,
    (s: string) => social(s),
  );
  if (!data || error) return <State error={error} retry={mutate} />;
  if (!data.unlocked) return <p className={caption}>{t.insightLocked}</p>;
  const min = data.minimum_decisions;
  return (
    <section className="space-y-4">
      <h2 className="text-2xl tracking-tight">{t.insightTitle}</h2>
      {data.totals && (
        <dl className="flex flex-wrap gap-2">
          {[
            [t.insightSeen, data.totals.seen],
            [t.insightLiked, data.totals.liked],
            [t.insightMatches, data.totals.matches],
          ].map(([title, n]) => (
            <div key={title} className="flex-1 bg-canvas rounded-2xl px-3 py-4">
              <dt className={caption}>{title}</dt>
              <dd className="text-2xl">{n ?? 0}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className={caption}>
        {min
          ? t.insightSample.replace("{count}", String(min))
          : t.insightSubtitle}
      </p>
      {me.photo_ids?.map((id, i) => {
        const r = data.photos?.find((row) => row.photo_id === id),
          likes = r?.likes ?? 0;
        const visible =
          r &&
          min != null &&
          r.decisions >= min &&
          r.decisions > 0 &&
          likes >= 0 &&
          likes <= r.decisions;
        return (
          <div className="flex items-center gap-4" key={id}>
            <div className="size-16 relative overflow-hidden rounded-2xl shrink-0 bg-canvas">
              <Photo id={id} t={t} thumbnail />
            </div>
            <div className="flex-1">
              {t.insightPhoto.replace("{number}", String(i + 1))}
              <p className={caption}>
                {visible
                  ? t.insightStats
                      .replace("{likes}", String(likes))
                      .replace("{total}", String(r.decisions))
                  : t.insightNoData}
              </p>
            </div>
            {visible && (
              <span className="text-accent text-xl">
                {Math.round((100 * likes) / r.decisions)}%
              </span>
            )}
          </div>
        );
      })}
    </section>
  );
}
export function Membership() {
  const { go, lang, t } = useApp(),
    { tier, end, error, mutate, data, isValidating } = usePlan();
  const paid = tier === "plus" || tier === "prime";
  return (
    <div className="max-w-3xl mx-auto">
      <Bar title={t.membership} back={() => go("profile")}>
        <button
          type="button"
          className={tool}
          aria-label={t.refreshPlan}
          disabled={isValidating}
          onClick={() => mutate()}
        >
          <RefreshCw
            size={19}
            className={isValidating ? "motion-safe:animate-spin" : ""}
          />
        </button>
      </Bar>
      {!data || error ? (
        <State error={error} retry={mutate} />
      ) : !tier ? (
        <p>{t.unknownPlan}</p>
      ) : (
        <div className="space-y-7">
          <div className="flex items-center bg-accent-soft rounded-[28px] px-5 py-6 gap-3">
            <div className="flex-1">
              <p className="text-accent-deep">{t.billingYourPlan}</p>
              <h2 className="text-[32px] tracking-tight leading-tight mt-1">
                Simetry{" "}
                {paid ? (tier === "prime" ? "Prime" : "Plus") : t.freeTier}
              </h2>
              {paid && end ? (
                <p className={`${caption} mt-3`}>
                  {t.periodEnd} ·{" "}
                  {new Date(end).toLocaleDateString(lang, {
                    dateStyle: "long",
                  })}
                </p>
              ) : null}
            </div>
            <Image
              width={108}
              height={108}
              alt=""
              className="w-20 md:w-28"
              src={
                tier === "prime"
                  ? "/perk_priorityLikes_still.png"
                  : "/perk_unlimitedLikes_still.png"
              }
            />
          </div>
          {tier === "prime" && (
            <>
              <Privacy />
              <Insights />
            </>
          )}
          <p className={caption}>{t.appManage}</p>
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="font-medium text-xl tracking-tight pb-3">
                  {t.billingCompareTitle}
                </th>
                {["Plus", "Prime"].map((text) => (
                  <th
                    key={text}
                    className="font-medium text-center w-14 sm:w-20 pb-3"
                  >
                    {text}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...plus, ...prime].map((id, i) => (
                <tr className="border-t border-black/10" key={id}>
                  <th className="font-medium py-4">
                    <div className="flex items-center gap-3">
                      <Image
                        width={44}
                        height={44}
                        className="hidden sm:block"
                        src={`/perk_${id}_still.png`}
                        alt=""
                      />
                      <div>
                        {t.billingPerk[id]}
                        <p className={`${caption} mt-1`}>
                          {t.billingPerkBody[id]}
                        </p>
                      </div>
                    </div>
                  </th>
                  {[i < plus.length, true].map((ok, j) => (
                    <td key={j ? "Prime" : "Plus"}>
                      {ok ? (
                        <Check
                          className="mx-auto text-accent"
                          aria-label={t.billingIncludedCheck}
                        />
                      ) : (
                        <Minus
                          className="mx-auto text-divider"
                          aria-label={t.billingNotIncluded}
                        />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
