"use client";
import useSWR from "swr";
import { genders, goals, habits, interests, smoking } from "@/lib/choices";
import { api, type Details, type Profile } from "@/lib/client";
import { fill } from "@/lib/format";
import { useSaved } from "@/lib/saved";
import {
  caption,
  heading,
  Page,
  Problem,
  panel,
  round,
  useAction,
  useApp,
} from "../app/kit";
import { Trash } from "../icons";
import { ProfileCard, useLabels } from "../people/profile-card";
import { Button, Chip, field, Label, link } from "../ui";
import { PhotoEditor } from "./photo-editor";

type Lists = "interested_in" | "looking_for" | "interests";
/** Edits stay in this tab until they are saved, so leaving loses nothing. */
export function EditProfilePage() {
  const { me, t, back, update, refresh, toast } = useApp(),
    a = useAction(),
    label = useLabels();
  const now = {
    display_name: me.display_name ?? "",
    bio: me.bio ?? "",
    details: me.details ?? ({} as Details),
  };
  const { value, change, clear, restored } = useSaved("draft:profile", now);
  const d = value.details;
  const dirty = JSON.stringify(value) !== JSON.stringify(now);
  const faculties = useSWR(
    "faculties",
    async () => (await api("faculties")).faculties ?? [],
    { revalidateOnFocus: false },
  );
  const set = (next: Partial<Details>) =>
    change({ details: { ...d, ...next } });
  const tall =
    !!d.height_cm &&
    (!Number.isInteger(d.height_cm) || d.height_cm < 130 || d.height_cm > 220);
  const missing =
    !!me.visible && (!d.interested_in?.length || !d.looking_for?.length);
  const blank = d.prompts?.some((p) => !p.answer.trim());
  const many = (key: Lists, title: string, ids: string[], max: number) => {
    const values = d[key] ?? [];
    return (
      <fieldset className="min-w-0">
        <legend className="mb-2.5 text-[15px]">{title}</legend>
        <div className="flex flex-wrap gap-2">
          {ids.map((id) => (
            <Chip
              key={id}
              selected={values.includes(id)}
              disabled={!values.includes(id) && values.length >= max}
              onClick={() =>
                set({
                  [key]: values.includes(id)
                    ? values.filter((v) => v !== id)
                    : [...values, id],
                })
              }
            >
              {label(id)}
            </Chip>
          ))}
        </div>
      </fieldset>
    );
  };
  const one = (
    key: "drinking" | "smoking" | "faculty",
    title: string,
    options: [string, string][],
  ) => (
    <Label title={title}>
      <select
        className={field}
        value={d[key] ?? ""}
        onChange={(e) => set({ [key]: e.target.value })}
      >
        <option value="">{t.choose}</option>
        {options.map(([id, name]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
    </Label>
  );
  const prompts = d.prompts ?? [];
  const questions = Object.entries(t.promptQuestion);
  const save = () =>
    a.run(async () => {
      const r = await api("draft", {
        display_name: value.display_name.trim(),
        bio: value.bio.trim(),
        visible: !!me.visible,
        details: {
          ...d,
          prompts: prompts.map((p) => ({ ...p, answer: p.answer.trim() })),
        },
      });
      if (!r.profile) throw Error();
      clear();
      update(r.profile as Profile);
      refresh();
      toast(t.saved);
      back("profile");
    });
  return (
    <Page title={t.profileEdit} back="profile" width="reading">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <form
          className="min-w-0 space-y-9"
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
        >
          {restored && dirty && (
            <p
              aria-live="polite"
              className="flex flex-wrap items-center gap-x-4 rounded-2xl bg-accent-soft px-4 py-2 text-[15px] text-accent-deep"
            >
              <span className="mr-auto py-1">{t.unsavedKept}</span>
              <button
                type="button"
                className="min-h-9 underline"
                onClick={() => clear(now)}
              >
                {t.discardChanges}
              </button>
            </p>
          )}
          <PhotoEditor />
          <section className="space-y-5">
            <h2 className={heading}>{t.editBasics}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <Label title={t.onboardingNameLabel}>
                <input
                  className={field}
                  autoComplete="given-name"
                  required
                  maxLength={70}
                  value={value.display_name}
                  onChange={(e) => change({ display_name: e.target.value })}
                />
              </Label>
              <Label title={`${t.heightTitle} (cm)`}>
                <input
                  type="number"
                  inputMode="numeric"
                  min={130}
                  max={220}
                  className={field}
                  aria-invalid={tall}
                  value={d.height_cm || ""}
                  onChange={(e) => set({ height_cm: Number(e.target.value) })}
                />
              </Label>
              {!!faculties.data?.length &&
                one(
                  "faculty",
                  t.onboardingFacultyTitle,
                  faculties.data.map((f) => [f.id, f.name]),
                )}
            </div>
            {tall && <Problem>{t.heightRange}</Problem>}
            <Label title={t.bio}>
              <textarea
                className={`${field} min-h-32 resize-y py-3`}
                maxLength={500}
                value={value.bio}
                onChange={(e) => change({ bio: e.target.value })}
              />
              {value.bio.length > 400 && (
                <span className={caption}>
                  {fill(t.charsLeft, { count: 500 - value.bio.length })}
                </span>
              )}
            </Label>
          </section>
          <section className="space-y-5">
            <h2 className={heading}>{t.promptsTitle}</h2>
            {prompts.map((p, i) => {
              const put = (next: Partial<typeof p>) =>
                set({
                  prompts: prompts.map((v, j) =>
                    j === i ? { ...v, ...next } : v,
                  ),
                });
              return (
                <div key={p.prompt_id} className="space-y-2">
                  <div className="flex gap-2">
                    <select
                      aria-label={t.promptPick}
                      className={field}
                      value={p.prompt_id}
                      onChange={(e) => put({ prompt_id: e.target.value })}
                    >
                      {questions
                        .filter(
                          ([id]) =>
                            id === p.prompt_id ||
                            !prompts.some((v) => v.prompt_id === id),
                        )
                        .map(([id, q]) => (
                          <option key={id} value={id}>
                            {q}
                          </option>
                        ))}
                    </select>
                    <button
                      type="button"
                      aria-label={`${t.planRemoveCover}: ${(t.promptQuestion as Record<string, string>)[p.prompt_id]}`}
                      className={round}
                      onClick={() =>
                        set({ prompts: prompts.filter((_, j) => j !== i) })
                      }
                    >
                      <Trash size={20} />
                    </button>
                  </div>
                  <textarea
                    aria-label={t.answer}
                    placeholder={t.answer}
                    className={`${field} min-h-20 resize-y py-3`}
                    maxLength={150}
                    value={p.answer}
                    onChange={(e) => put({ answer: e.target.value })}
                  />
                </div>
              );
            })}
            {prompts.length < 3 && (
              <Button
                small
                secondary
                onClick={() => {
                  const free = questions.find(
                    ([id]) => !prompts.some((p) => p.prompt_id === id),
                  );
                  if (free)
                    set({
                      prompts: [...prompts, { prompt_id: free[0], answer: "" }],
                    });
                }}
              >
                {t.promptAdd}
              </Button>
            )}
          </section>
          <section className="space-y-5">
            <h2 className={heading}>{t.interestsEdit}</h2>
            {many(
              "interests",
              `${t.profileInterests}. ${t.interestsCount}`,
              interests,
              5,
            )}
            {(me.visible || !!d.intents?.includes("dating")) && (
              <>
                {many("interested_in", t.onboardingShowTitle, genders, 3)}
                {many(
                  "looking_for",
                  `${t.onboardingGoalTitle} ${t.onboardingGoalBody}`,
                  goals,
                  2,
                )}
              </>
            )}
          </section>
          <section className="space-y-5">
            <h2 className={heading}>{t.editLifestyle}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {one(
                "drinking",
                t.drinkingTitle,
                habits.map((id) => [id, label(id)]),
              )}
              {one(
                "smoking",
                t.smokingTitle,
                smoking.map((id) => [id, label(id)]),
              )}
            </div>
          </section>
          {(dirty || a.failed) && (
            <div className="sticky bottom-[calc(65px+env(safe-area-inset-bottom))] z-10 -mx-5 space-y-3 border-t border-divider/70 bg-canvas px-5 py-4 sm:-mx-0 sm:px-0 md:bottom-0">
              {a.error}
              <div className="flex items-center gap-5">
                <Button
                  className="min-w-36 max-sm:w-full"
                  busy={a.busy}
                  disabled={
                    !dirty ||
                    tall ||
                    missing ||
                    blank ||
                    !value.display_name.trim()
                  }
                >
                  {t.save}
                </Button>
                <button
                  type="button"
                  className={`${link} shrink-0`}
                  onClick={() => clear(now)}
                >
                  {t.discardChanges}
                </button>
              </div>
            </div>
          )}
        </form>
        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <h2 className={`${heading} mb-4`}>{t.profilePreview}</h2>
            <div
              className={`${panel} max-h-[calc(100dvh-120px)] overflow-y-auto p-4 ring-1 ring-divider/60`}
            >
              <ProfileCard
                compact
                person={{
                  ...me,
                  display_name: value.display_name,
                  bio: value.bio,
                  details: d,
                }}
              />
            </div>
          </div>
        </aside>
      </div>
    </Page>
  );
}
