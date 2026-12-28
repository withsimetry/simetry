"use client";
import Image from "next/image";
import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import {
  facultyMark,
  genders,
  goals,
  habits,
  interestGroups,
  politics,
  religion,
  smoking,
} from "@/lib/choices";
import {
  ApiError,
  api,
  complete,
  type Details,
  type Language,
  type Profile,
  type Words,
} from "@/lib/client";
import { fill } from "@/lib/format";
import { campus } from "@/lib/social";
import { useStepBack, useStepFocus } from "@/lib/step";
import { App, Bones, Problem, round } from "./app/kit";
import { ChevronRight, Close, Loader, Plus } from "./icons";
import { PhotoEditor } from "./profile/photo-editor";
import { StepFrame } from "./step-frame";
import { Button, Choice, field, link, prominent, Title } from "./ui";
import { Wheel } from "./wheel";

const marks: Record<string, string> = {
  woman: "👩",
  man: "👨",
  nonbinary: "🧑",
  life_partner: "💍",
  long_term: "💞",
  casual: "😎",
  new_friends: "🤝",
  unsure: "🤷",
};
const height = { min: 130, usual: 165, max: 220 };
const tallness = Array.from(
  { length: height.max - height.min + 1 },
  (_, i) => height.min + i,
);
const maxInterests = 5;
const maxPrompts = 3;
type Step =
  | "faculty"
  | "name"
  | "story"
  | "gender"
  | "show"
  | "goal"
  | "height"
  | "interests"
  | "habits"
  | "beliefs"
  | "prompt"
  | "photos";
const optional: Step[] = ["height", "interests", "habits", "prompt"];
type Props = {
  t: Words;
  lang: Language;
  account: { id: string; campus_id?: string };
  pendingName: string;
  display: (profile: Profile) => void;
  expired: () => void;
  change: (lang: Language) => void;
  logout: () => void;
};

export function Setup(props: Props) {
  const { t, lang, account, pendingName, display, expired } = props;
  const [profile, set] = useState<Profile>({});
  const [faculties, options] = useState<{ id: string; name: string }[]>([]);
  const [step, at] = useState<Step>("name");
  const [state, become] = useState<"loading" | "ready" | "failed">("loading");
  const [busy, working] = useState(false);
  const [error, fail] = useState("");
  const [picking, pick] = useState(false);
  const [tall, measure] = useState(height.usual);
  const box = useRef<HTMLDivElement>(null);
  const saved = `draft:setup:${account.id}`;
  const d = profile.details ?? {};
  const photos = profile.photo_ids ?? [];
  const prompts = d.prompts ?? [];
  const dates = !d.intents?.length || d.intents.includes("dating");
  const steps: Step[] = [
    ...(faculties.length ? (["faculty"] as const) : []),
    "name",
    "story",
    "gender",
    ...(dates ? (["show", "goal"] as const) : []),
    "height",
    "interests",
    "habits",
    "beliefs",
    "prompt",
    "photos",
  ];
  const index = Math.max(0, steps.indexOf(step));
  const details = (next: Partial<Details>) =>
    set((now) => ({ ...now, details: { ...now.details, ...next } }));
  function move(by: number) {
    fail("");
    pick(false);
    at(steps[index + by]);
  }
  const back = state === "ready" && index > 0 && !busy;
  useStepBack(back ? () => move(-1) : undefined);
  useStepFocus(box, state === "ready" ? step : "");
  function problem(e: unknown) {
    if (e instanceof ApiError && e.status === 401) return expired();
    fail(e instanceof ApiError ? e.messageFor(t) : t.errorNetwork);
  }
  async function init() {
    become("loading");
    fail("");
    try {
      const [mine, listed] = await Promise.all([
        api("profile").catch((e) => {
          if (e instanceof ApiError && e.status === 404)
            return { profile: undefined };
          throw e;
        }),
        api("faculties"),
      ]);
      let p: Profile = mine.profile ?? { display_name: pendingName };
      if (complete(p)) return display(p);
      const list = listed.faculties ?? [];
      const has = p.details;
      let open: Step = list.length ? "faculty" : "name";
      if (
        has?.onboarding_draft &&
        p.display_name &&
        (!list.length || has.faculty) &&
        has.gender &&
        has.intents?.length &&
        has.religion &&
        has.politics &&
        (!has.intents.includes("dating") ||
          (has.interested_in?.length && has.looking_for?.length))
      )
        open = "photos";
      try {
        // What this tab knew before a reload is newer than the server.
        const kept = JSON.parse(sessionStorage.getItem(saved) ?? "null");
        if (kept) {
          p = {
            ...p,
            display_name: kept.display_name,
            details: { ...p.details, ...kept.details },
          };
          if (list.length || kept.step !== "faculty") open = kept.step;
        }
      } catch {}
      set(p);
      if (p.details?.height_cm) measure(p.details.height_cm);
      options(list);
      at(open);
      become("ready");
    } catch (e) {
      become("failed");
      problem(e);
    }
  }
  const initialize = useEffectEvent(init);
  useEffect(() => {
    void initialize();
  }, []);
  useEffect(() => {
    if (state !== "ready") return;
    try {
      sessionStorage.setItem(
        saved,
        JSON.stringify({
          step,
          display_name: profile.display_name,
          details: profile.details,
        }),
      );
    } catch {}
  }, [saved, state, step, profile]);

  async function save(final: boolean, skip = false) {
    const result = await api("draft", {
      display_name: profile.display_name?.trim(),
      bio: profile.bio ?? "",
      visible: final && dates,
      details: {
        ...d,
        prompts: skip
          ? []
          : prompts.map((p) => ({ ...p, answer: p.answer.trim() })),
        onboarding_draft: !final,
      },
    });
    if (!result.profile) throw Error();
    return result.profile;
  }
  async function advance(skip = false) {
    if (busy) return;
    fail("");
    if (step === "height") details({ height_cm: skip ? 0 : tall });
    if (skip && step === "interests") details({ interests: [] });
    if (skip && step === "habits") details({ drinking: "", smoking: "" });
    if (step === "prompt" || step === "photos") {
      working(true);
      try {
        const next = await save(step === "photos", skip);
        if (step === "photos") {
          try {
            sessionStorage.removeItem(saved);
          } catch {}
          // Stays busy: the page is leaving.
          return display(next);
        }
        set(next);
      } catch (e) {
        working(false);
        return problem(e);
      }
      working(false);
    }
    move(1);
  }
  const label = (id: string) =>
    (t.choiceLabel as Record<string, string>)[id] ?? id;
  const group = (title: string, children: ReactNode, shown = true) => (
    <fieldset className="min-w-0">
      <legend className={shown ? "mb-3 text-lg" : "sr-only"}>{title}</legend>
      {children}
    </fieldset>
  );
  const one = (
    key: "gender" | "drinking" | "smoking" | "religion" | "politics",
    title: string,
    ids: string[],
  ) => {
    const row = key === "gender";
    return group(
      title,
      <div className={row ? answers : "flex flex-wrap gap-2"}>
        {ids.map((id) => (
          <Choice
            key={id}
            look={row ? "row" : "chip"}
            name={key}
            mark={row ? marks[id] : undefined}
            checked={d[key] === id}
            onChange={() => details({ [key]: id })}
          >
            {label(id)}
          </Choice>
        ))}
      </div>,
      !row,
    );
  };
  const many = (
    key: "interests" | "looking_for" | "interested_in",
    title: string,
    ids: string[],
    max: number,
  ) => {
    const chosen = d[key] ?? [];
    const row = key !== "interests";
    return group(
      title,
      <div className={row ? answers : "flex flex-wrap gap-2"}>
        {ids.map((id) => (
          <Choice
            key={id}
            many
            look={row ? "row" : "chip"}
            mark={row ? marks[id] : undefined}
            checked={chosen.includes(id)}
            disabled={chosen.length >= max && !chosen.includes(id)}
            onChange={() =>
              details({
                [key]: chosen.includes(id)
                  ? chosen.filter((v) => v !== id)
                  : [...chosen, id],
              })
            }
          >
            {label(id)}
          </Choice>
        ))}
      </div>,
      !row,
    );
  };
  const valid: Record<Step, unknown> = {
    faculty: d.faculty,
    name: profile.display_name?.trim(),
    story: d.intents?.length,
    gender: d.gender,
    show: d.interested_in?.length,
    goal: d.looking_for?.length,
    height: true,
    interests: d.interests?.length === maxInterests,
    habits: d.drinking || d.smoking,
    beliefs: d.religion && d.politics,
    prompt: prompts.length && prompts.every((p) => p.answer.trim()),
    photos: photos.length,
  };
  const university = campus(account.campus_id);
  const titles: Record<Step, [string, string?]> = {
    faculty: [
      t.onboardingFacultyTitle,
      university
        ? fill(t.onboardingFacultyVerified, { university })
        : t.onboardingFacultyBody,
    ],
    name: [t.onboardingNameTitle, t.onboardingNameBody],
    story: [t.story, t.onboardingGenderBody],
    gender: [t.onboardingGenderTitle, t.onboardingGenderBody],
    show: [t.onboardingShowTitle, t.onboardingShowBody],
    goal: [t.onboardingGoalTitle, t.onboardingGoalBody],
    height: [t.onboardingHeightTitle],
    interests: [
      fill(t.onboardingInterestsTitle, { count: maxInterests }),
      fill(t.chosenCount, {
        count: d.interests?.length ?? 0,
        max: maxInterests,
      }),
    ],
    habits: [t.onboardingHabitsTitle, t.onboardingHabitsBody],
    beliefs: [t.onboardingBeliefsTitle, t.onboardingBeliefsBody],
    prompt: [t.onboardingPromptsTitle, t.onboardingPromptsBody],
    photos: [t.onboardingPhotosTitle, t.photoTipsBody],
  };
  const questions = t.promptQuestion as Record<string, string>;
  const free = Object.keys(questions).filter(
    (id) => !prompts.some((p) => p.prompt_id === id),
  );
  const answers = "grid gap-3";
  const progress = { at: index + 1, of: steps.length };
  if (state !== "ready")
    return (
      <StepFrame label={t.onboardingProgress}>
        {state === "loading" ? (
          <div className="space-y-4">
            <p className="sr-only" aria-live="polite">
              {t.busy}
            </p>
            <Bones className="h-10 w-3/4 rounded-xl" />
            <Bones className="mb-8 h-6 w-1/2 rounded-xl" />
            {[0, 1, 2, 3].map((i) => (
              <Bones key={i} className="h-16 rounded-[20px]" />
            ))}
          </div>
        ) : (
          <div className="space-y-5">
            <Problem>{error}</Problem>
            <Button onClick={init}>{t.tryAgain}</Button>
          </div>
        )}
      </StepFrame>
    );
  const person = {
    ...profile,
    account_id: account.id,
    campus_id: account.campus_id,
  };
  return (
    <App.Provider
      value={{
        me: person,
        t,
        lang,
        go: (route) => location.assign(`/${route}`),
        back: () => move(-1),
        update: (next) => set((now) => ({ ...now, ...next })),
        refresh: () => {},
        toast: () => {},
        change: props.change,
        logout: props.logout,
      }}
    >
      <form
        className="flex flex-1 flex-col"
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          if (valid[step]) void advance();
        }}
      >
        <StepFrame
          box={box}
          label={t.onboardingProgress}
          progress={progress}
          back={
            index > 0
              ? { label: t.back, run: busy ? undefined : () => move(-1) }
              : undefined
          }
          footer={
            <>
              {error && (
                <div className="mb-3">
                  <Problem>{error}</Problem>
                </div>
              )}
              <div className="flex items-center justify-between">
                {optional.includes(step) ? (
                  <button
                    type="button"
                    disabled={busy}
                    className={`${link} -ml-3 min-h-11 px-3 text-base`}
                    onClick={() => advance(true)}
                  >
                    {t.skip}
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  aria-label={
                    step === "photos" ? t.onboardingFinish : t.continueAction
                  }
                  title={
                    step === "photos" ? t.onboardingFinish : t.continueAction
                  }
                  aria-busy={busy}
                  disabled={busy || !valid[step]}
                  className="grid size-[60px] place-items-center rounded-full bg-accent text-white transition enabled:hover:bg-[#1c3be0] enabled:active:scale-95 disabled:bg-surface-muted disabled:text-foreground-muted"
                >
                  {busy ? (
                    <Loader size={28} className="motion-safe:animate-spin" />
                  ) : (
                    <ChevronRight size={32} />
                  )}
                </button>
              </div>
            </>
          }
        >
          <div
            key={step}
            className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4 duration-200"
          >
            <Title
              desc={
                titles[step][1] && (
                  <span aria-live={step === "interests" ? "polite" : undefined}>
                    {titles[step][1]}
                  </span>
                )
              }
            >
              {titles[step][0]}
            </Title>
            {step === "faculty" &&
              group(
                t.onboardingFacultyTitle,
                <div className="grid gap-3">
                  {faculties.map((f) => (
                    <Choice
                      key={f.id}
                      look="row"
                      name="faculty"
                      mark={facultyMark(f.name)}
                      checked={d.faculty === f.id}
                      onChange={() => details({ faculty: f.id })}
                    >
                      {f.name}
                    </Choice>
                  ))}
                </div>,
                false,
              )}
            {step === "name" && (
              <input
                className={prominent}
                aria-label={t.onboardingNameLabel}
                placeholder={t.onboardingNameLabel}
                autoComplete="given-name"
                maxLength={70}
                required
                data-focus
                value={profile.display_name ?? ""}
                onChange={(e) =>
                  set({ ...profile, display_name: e.target.value })
                }
              />
            )}
            {step === "story" &&
              group(
                t.story,
                <div className="grid gap-4">
                  {[true, false].map((date) => (
                    <Choice
                      key={String(date)}
                      look="card"
                      name="story"
                      art={
                        <Image
                          src={`/${date ? "match_heart" : "plan_hangout"}_still.png`}
                          alt=""
                          width={128}
                          height={128}
                          className="order-last ml-auto size-20 shrink-0"
                        />
                      }
                      note={date ? t.storyDating : t.storyPlans}
                      checked={!!d.intents?.length && dates === date}
                      onChange={() =>
                        details({
                          intents: date ? ["plans", "dating"] : ["plans"],
                        })
                      }
                    >
                      {date ? t.both : t.plans}
                    </Choice>
                  ))}
                </div>,
                false,
              )}
            {step === "gender" &&
              one("gender", t.onboardingGenderTitle, genders)}
            {step === "show" &&
              many("interested_in", t.onboardingShowTitle, genders, 3)}
            {step === "goal" &&
              many("looking_for", t.onboardingGoalTitle, goals, 2)}
            {step === "height" && (
              <div className="text-center">
                <p
                  aria-hidden="true"
                  className="mb-3 text-[40px] leading-[1.1] tracking-[-.04em]"
                >
                  {fill(t.heightValue, { height: tall })}
                </p>
                <div className="relative">
                  <div className="absolute inset-x-0 top-1/2 h-[52px] -translate-y-1/2 rounded-2xl bg-surface-muted" />
                  <Wheel
                    focus
                    row={52}
                    rows={5}
                    label={t.heightTitle}
                    items={tallness.map((n) =>
                      fill(t.heightValue, { height: n }),
                    )}
                    index={tall - height.min}
                    change={(i) => measure(height.min + i)}
                  />
                </div>
              </div>
            )}
            {step === "interests" && (
              <div className="space-y-7">
                {Object.entries(interestGroups).map(([id, ids]) => (
                  <div key={id}>
                    {many("interests", label(id), ids, maxInterests)}
                  </div>
                ))}
              </div>
            )}
            {step === "habits" && (
              <div className="space-y-8">
                {one("drinking", t.drinkingTitle, habits)}
                {one("smoking", t.smokingTitle, smoking)}
              </div>
            )}
            {step === "beliefs" && (
              <div className="space-y-8">
                {one("religion", t.religionTitle, religion)}
                {one("politics", t.politicsTitle, politics)}
              </div>
            )}
            {step === "prompt" && (
              <div className="space-y-4">
                {prompts.map((p) => (
                  <div
                    key={p.prompt_id}
                    className="rounded-3xl border border-foreground/12 bg-surface p-5"
                  >
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <label
                        htmlFor={`prompt-${p.prompt_id}`}
                        className="text-lg leading-snug"
                      >
                        {questions[p.prompt_id]}
                      </label>
                      <button
                        type="button"
                        className={`${round} -mt-1.5 -mr-1.5`}
                        aria-label={`${t.planRemoveCover}: ${questions[p.prompt_id]}`}
                        onClick={() =>
                          details({
                            prompts: prompts.filter((v) => v !== p),
                          })
                        }
                      >
                        <Close size={20} />
                      </button>
                    </div>
                    <textarea
                      id={`prompt-${p.prompt_id}`}
                      // biome-ignore lint/a11y/noAutofocus: they have just picked this question.
                      autoFocus={!p.answer}
                      placeholder={t.answer}
                      className={`${field} min-h-24 resize-none scroll-mb-32 py-3`}
                      maxLength={150}
                      value={p.answer}
                      onChange={(e) =>
                        details({
                          prompts: prompts.map((v) =>
                            v === p ? { ...p, answer: e.target.value } : v,
                          ),
                        })
                      }
                    />
                    <p className="mt-1 text-right text-sm text-foreground-muted">
                      {fill(t.characterCount, {
                        length: p.answer.length,
                        max: 150,
                      })}
                    </p>
                  </div>
                ))}
                {!prompts.length || picking ? (
                  <ul aria-label={t.promptPick} className="grid gap-3">
                    {free.map((id) => (
                      <li key={id} className="flex">
                        <button
                          type="button"
                          className="flex min-h-16 w-full scroll-mb-32 items-center justify-between gap-3 rounded-[20px] border-[1.5px] border-foreground/12 bg-surface px-5 py-3 text-left transition-colors hover:border-foreground-muted/60"
                          onClick={() => {
                            details({
                              prompts: [
                                ...prompts,
                                { prompt_id: id, answer: "" },
                              ],
                            });
                            pick(false);
                          }}
                        >
                          {questions[id]}
                          <Plus
                            size={20}
                            className="shrink-0 text-foreground-muted"
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  prompts.length < maxPrompts && (
                    <Button secondary small onClick={() => pick(true)}>
                      <Plus size={18} />
                      {t.promptAdd}
                    </Button>
                  )
                )}
              </div>
            )}
            {step === "photos" && (
              <>
                <PhotoEditor setup working={working} />
                {dates && (
                  <p className="mt-5 text-foreground-muted">{t.visible}</p>
                )}
              </>
            )}
          </div>
        </StepFrame>
      </form>
    </App.Provider>
  );
}
