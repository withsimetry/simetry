"use client";
import { useState } from "react";
import useSWR from "swr";
import { goals, interests } from "@/lib/choices";
import { type Payload, social } from "@/lib/social";
import { Failed, heading, Problem, Sheet, useAction, useApp } from "../app/kit";
import { CampusPicker } from "../campus-picker";
import { usePlan } from "../profile/membership";
import { Button, Chip, field, Label, link } from "../ui";
import { useLabels } from "./profile-card";

type Lists = "looking_for" | "interests" | "campus_ids";
const heights = ["min_height_cm", "max_height_cm"] as const;
export function Filters({
  close,
  apply,
}: {
  close: () => void;
  apply: () => void;
}) {
  const { t } = useApp(),
    label = useLabels(),
    a = useAction();
  const { data, error, mutate } = useSWR<Payload>("discovery/filters");
  const { tier } = usePlan();
  const plus = tier === "prime" || tier === "plus";
  const [edits, edit] = useState<Partial<Record<Lists, string[]>>>({});
  const [tall, measure] = useState<Partial<Record<string, number>>>({});
  const picked = (key: Lists): string[] =>
    edits[key] ?? (data?.filters?.[key] as string[] | undefined) ?? [];
  const height = (key: string) =>
    tall[key] ?? Number(data?.filters?.[key] ?? 0);
  const [low, high] = heights.map(height);
  const invalid =
    plus &&
    ([low, high].some(
      (n) => n !== 0 && (!Number.isInteger(n) || n < 90 || n > 250),
    ) ||
      (low > 0 && high > 0 && low > high));
  const toggle = (key: Lists, id: string) => {
    const now = picked(key);
    edit({
      ...edits,
      [key]: now.includes(id) ? now.filter((v) => v !== id) : [...now, id],
    });
  };
  const save = () =>
    a.run(async () => {
      await social("discovery/filters", "PUT", {
        filters: {
          ...data?.filters,
          looking_for: picked("looking_for"),
          interests: picked("interests"),
          ...(plus
            ? {
                campus_ids: picked("campus_ids"),
                min_height_cm: low,
                max_height_cm: high,
              }
            : {}),
        },
      });
      await mutate();
      apply();
    });
  return (
    <Sheet
      title={t.filters}
      close={close}
      footer={
        data && (
          <>
            {a.error}
            <div className="flex items-center gap-4">
              <button
                type="button"
                className={link}
                onClick={() => {
                  edit({ looking_for: [], interests: [], campus_ids: [] });
                  measure({ min_height_cm: 0, max_height_cm: 0 });
                }}
              >
                {t.planClearFilters}
              </button>
              <Button
                className="ml-auto min-w-40"
                disabled={invalid}
                busy={a.busy}
                onClick={save}
              >
                {t.save}
              </Button>
            </div>
          </>
        )
      }
    >
      {!data ? (
        error ? (
          <Failed error={error} retry={() => mutate()} />
        ) : (
          <p
            aria-live="polite"
            className="py-10 text-center text-foreground-muted"
          >
            {t.loading}
          </p>
        )
      ) : (
        <>
          {(
            [
              ["looking_for", t.onboardingGoalTitle, goals],
              ["interests", t.profileInterests, interests],
            ] as const
          ).map(([key, title, ids]) => (
            <fieldset key={key}>
              <legend className={`${heading} mb-3`}>{title}</legend>
              <div className="flex flex-wrap gap-2">
                {ids.map((id) => (
                  <Chip
                    key={id}
                    selected={picked(key).includes(id)}
                    onClick={() => toggle(key, id)}
                  >
                    {label(id)}
                  </Chip>
                ))}
              </div>
            </fieldset>
          ))}
          {plus && (
            <>
              <fieldset className="min-w-0">
                <legend className={`${heading} mb-3`}>
                  {t.universityFilter}
                </legend>
                <CampusPicker
                  picked={picked("campus_ids")}
                  toggle={(id) => toggle("campus_ids", id)}
                />
              </fieldset>
              <div className="grid grid-cols-2 items-end gap-3">
                {heights.map((key, i) => (
                  <Label key={key} title={i ? t.heightTo : t.heightFrom}>
                    <input
                      className={field}
                      type="number"
                      inputMode="numeric"
                      min={90}
                      max={250}
                      aria-invalid={invalid}
                      value={height(key) || ""}
                      onChange={(e) =>
                        measure({ ...tall, [key]: Number(e.target.value) })
                      }
                    />
                  </Label>
                ))}
              </div>
              {invalid && <Problem>{t.filterHeight}</Problem>}
            </>
          )}
        </>
      )}
    </Sheet>
  );
}
