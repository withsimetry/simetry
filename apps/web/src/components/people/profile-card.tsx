"use client";
import { type ReactNode, useState } from "react";
import { fill } from "@/lib/format";
import { campus, type Person } from "@/lib/social";
import { caption, useApp } from "../app/kit";
import { Photo } from "../photo";

export const plain = (label: string) =>
  label.replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, "");
export function useLabels() {
  const { t } = useApp();
  return (id: string) => (t.choiceLabel as Record<string, string>)[id] ?? id;
}

/** The photos of someone, one at a time: tap the sides or the bars. */
export function Photos({
  person,
  index,
  select,
  className = "",
  children,
  still = false,
}: {
  person: Person;
  index: number;
  select: (index: number) => void;
  className?: string;
  children?: ReactNode;
  still?: boolean;
}) {
  const { t } = useApp();
  const ids = person.photo_ids ?? [];
  const at = Math.min(index, Math.max(0, ids.length - 1));
  return (
    <div className={`relative overflow-hidden bg-surface-muted ${className}`}>
      <Photo
        eager
        key={ids[at] ?? "none"}
        id={ids[at]}
        alt={
          ids.length
            ? fill(t.photoOf, { number: at + 1, total: ids.length })
            : ""
        }
        retry={still ? undefined : t.tryAgain}
      />
      {ids.length > 1 && (
        <>
          {[-1, 1].map((step) => (
            <button
              key={step}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className={`absolute inset-y-0 w-2/5 ${step < 0 ? "left-0" : "right-0"}`}
              onClick={() =>
                select(Math.min(ids.length - 1, Math.max(0, at + step)))
              }
            />
          ))}
          <div className="absolute inset-x-3 top-0 flex gap-1">
            {ids.map((id, i) => (
              <button
                key={id}
                type="button"
                aria-label={fill(t.photoOf, {
                  number: i + 1,
                  total: ids.length,
                })}
                aria-current={i === at}
                className="flex-1 pt-3 pb-4 focus-visible:-outline-offset-2"
                onClick={() => select(i)}
              >
                <span
                  className={`block h-1 rounded-full shadow-[0_0_3px_rgb(17_21_27/35%)] ${i === at ? "bg-white" : "bg-white/50"}`}
                />
              </button>
            ))}
          </div>
        </>
      )}
      {children}
    </div>
  );
}

/** What someone says about themself. Sections without an answer are left out. */
export function Facts({ person }: { person: Person }) {
  const { t } = useApp();
  const label = useLabels();
  const d = person.details;
  const rows = [
    { title: t.onboardingGoalTitle, values: d?.looking_for?.map(label) },
    { title: t.profileInterests, values: d?.interests?.map(label) },
    {
      title: t.editBasics,
      values: [
        d?.height_cm ? fill(t.heightValue, { height: d.height_cm }) : "",
        d?.drinking ? label(d.drinking) : "",
        d?.smoking ? label(d.smoking) : "",
      ].filter(Boolean),
    },
  ];
  return (
    <div className="space-y-6 [overflow-wrap:anywhere]">
      {person.bio && (
        <p className="text-xl leading-[1.4] tracking-[-.015em] whitespace-pre-wrap">
          {person.bio}
        </p>
      )}
      {d?.prompts?.map((p) =>
        p.answer ? (
          <div key={p.prompt_id} className="rounded-2xl bg-canvas p-5">
            <p className={caption}>
              {(t.promptQuestion as Record<string, string>)[p.prompt_id]}
            </p>
            <p className="mt-1 text-xl leading-[1.35] tracking-[-.015em]">
              {p.answer}
            </p>
          </div>
        ) : null,
      )}
      {rows.map(({ title, values }) =>
        values?.length ? (
          <section key={title}>
            <h3 className={`${caption} mb-2.5`}>{title}</h3>
            <ul className="flex flex-wrap gap-2">
              {values.map((value) => (
                <li
                  key={value}
                  className="rounded-full bg-surface-muted px-4 py-2 text-[15px]"
                >
                  {value}
                </li>
              ))}
            </ul>
          </section>
        ) : null,
      )}
    </div>
  );
}

export function Name({
  person,
  className = "text-[32px]",
  quiet = "text-foreground-muted",
}: {
  person: Person;
  className?: string;
  quiet?: string;
}) {
  return (
    <div className="min-w-0">
      <h2
        className={`${className} line-clamp-3 leading-[1.1] tracking-[-.03em] [overflow-wrap:anywhere]`}
      >
        {person.display_name}
      </h2>
      <p className={`mt-1 ${quiet}`}>{campus(person.campus_id)}</p>
    </div>
  );
}
/** A whole profile in one column: beside a chat, in a sheet, as a preview. */
export function ProfileCard({
  person,
  compact,
}: {
  person: Person;
  compact?: boolean;
}) {
  const [index, select] = useState(0);
  return (
    <div className="space-y-5">
      <Photos
        person={person}
        index={index}
        select={select}
        className="aspect-[4/5] w-full rounded-3xl"
      />
      <Name person={person} className={compact ? "text-2xl" : "text-[32px]"} />
      <Facts person={person} />
    </div>
  );
}
