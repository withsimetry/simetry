import { ArrowLeft, Plus, X } from "lucide-react";
import Image from "next/image";
import { type FormEvent, useEffect, useEffectEvent, useState } from "react";
import {
  ApiError,
  api,
  complete,
  type Details,
  type Profile,
  request,
  type Words,
} from "@/lib/client";
import {
  Button,
  Chip,
  field,
  Label,
  link,
  NextButton,
  OptionRow,
  subtle,
  Title,
} from "./ui";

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
export const genders = ["woman", "man", "nonbinary"];
export const goals = [
  "life_partner",
  "long_term",
  "casual",
  "new_friends",
  "unsure",
];
export const interests =
  "aromatherapy astrology deep_chats journaling mindfulness nutrition badminton basketball bouldering bowling gym running baking board_games chess cooking programming reading video_games cats coffee action anime comedy crime documentary".split(
    " ",
  );
const habits = ["frequently", "socially", "rarely", "never"];
const smoking = ["smoker", "sometimes_smoke", "non_smoker"];
const religion =
  "islam protestant catholic hindu buddhist confucian another_belief no_religion private_answer".split(
    " ",
  );
const politics =
  "progressive moderate conservative other_views no_affiliation private_answer".split(
    " ",
  );
type Props = {
  t: Words;
  pendingName: string;
  display: (profile: Profile) => void;
  expired: () => void;
};
export async function prepare(file: File) {
  if (
    !["image/jpeg", "image/png"].includes(file.type) ||
    file.size > 20 * 1024 * 1024
  )
    throw new ApiError("upload", 413);
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1440 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error();
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const result = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.88),
  );
  if (!result || result.size > 2097152) throw new ApiError("upload", 413);
  return result;
}
export function Photo({
  id,
  t,
  thumbnail = false,
}: {
  id: string;
  t: Words;
  thumbnail?: boolean;
}) {
  const [src, set] = useState("");
  const [retry, count] = useState(0);
  const [failed, fail] = useState(false);
  useEffect(() => {
    if (retry) set("");
    let url = "",
      active = true;
    request("photo", { id })
      .then((r) => r.blob())
      .then((blob) => {
        if (active) {
          url = URL.createObjectURL(blob);
          set(url);
        }
      })
      .catch(() => fail(true));
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [id, retry]);
  if (failed && thumbnail) return <span>…</span>;
  if (failed)
    return (
      <button
        type="button"
        className={link}
        onClick={() => {
          fail(false);
          count(retry + 1);
        }}
      >
        {t.tryAgain}
      </button>
    );
  return src ? (
    <Image
      unoptimized
      src={src}
      alt={thumbnail ? "" : t.slide}
      fill
      className="object-cover"
    />
  ) : (
    <span className="animate-pulse">{t.busy}</span>
  );
}
export function Setup({ t, pendingName, display, expired }: Props) {
  const [profile, set] = useState<Profile>({});
  const [faculties, options] = useState<{ id: string; name: string }[]>([]);
  const [index, at] = useState(0);

  const [loading, load] = useState(true);
  const [busy, working] = useState(false);
  const [error, fail] = useState("");
  const d = profile.details ?? {};
  const photos = profile.photo_ids ?? [];
  const dates = !d.intents?.length || d.intents.includes("dating");
  const steps = [
    ...(faculties.length ? ["faculty"] : []),
    "name",
    "story",
    "gender",
    ...(dates ? ["show", "goal"] : []),
    "height",
    "interests",
    "habits",
    "beliefs",
    "prompt",
    "photos",
  ];
  const step = steps[index];
  function details(data: Partial<Details>) {
    set({ ...profile, details: { ...d, ...data } });
  }
  function problem(e: unknown) {
    if (e instanceof ApiError && e.status === 401) {
      expired();
      return;
    }
    fail(e instanceof ApiError ? e.messageFor(t) : t.errorNetwork);
  }
  async function init() {
    load(true);
    fail("");
    try {
      const result = await api("profile").catch((e) => {
        if (e instanceof ApiError && e.status === 404)
          return { profile: undefined };
        throw e;
      });
      const p = result.profile ?? { display_name: pendingName };
      set(p);
      if (complete(p)) {
        success(true);
        display(p);
        return;
      }
      const list = (await api("faculties")).faculties ?? [];
      options(list);
      success(true);
      if (
        p.details?.onboarding_draft &&
        p.display_name &&
        (!list.length || p.details.faculty) &&
        p.details.gender &&
        p.details.intents?.length &&
        (!p.details.intents.includes("dating") ||
          (p.details.interested_in?.length && p.details.looking_for?.length))
      )
        at(
          (list.length ? 1 : 0) +
            (p.details.intents.includes("dating") ? 10 : 8),
        );
    } catch (e) {
      problem(e);
      return;
    } finally {
      load(false);
    }
  }
  const [loaded, success] = useState(false);
  const initialize = useEffectEvent(init);
  useEffect(() => {
    void initialize();
  }, []);
  async function save(final: boolean, skip = false) {
    const result = await api("draft", {
      display_name: profile.display_name?.trim(),
      bio: profile.bio ?? "",
      visible: final && dates,
      details: {
        ...d,
        ...(skip ? { prompts: [] } : {}),
        onboarding_draft: !final,
      },
    });
    if (!result.profile) throw Error();
    set(result.profile);
    return result.profile;
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    fail("");
    if (step === "prompt" || step === "photos") {
      working(true);
      try {
        const saved = await save(step === "photos");
        if (step === "photos") {
          display(saved);
          return;
        }
      } catch (e) {
        problem(e);
        return;
      } finally {
        working(false);
      }
    }
    at(index + 1);
  }
  async function photo(input: File | string) {
    if (busy) return;
    working(true);
    fail("");
    try {
      if (typeof input === "string") {
        await api("remove", { id: input });
        set({ ...profile, photo_ids: photos.filter((id) => id !== input) });
      } else {
        const id = (await api("upload", await prepare(input))).photo_id;
        if (!id) throw Error();
        set({ ...profile, photo_ids: [...photos, id] });
      }
    } catch (e) {
      problem(e);
    } finally {
      working(false);
    }
  }
  if (loading)
    return (
      <div
        aria-live="polite"
        className="bg-canvas animate-pulse p-8 rounded-3xl"
      >
        {t.busy}
      </div>
    );
  if (!loaded && error)
    return (
      <div className="space-y-4">
        <p role="alert">{error}</p>
        <Button onClick={init}>{t.tryAgain}</Button>
      </div>
    );
  const label = (id: string) =>
    (t.choiceLabel as Record<string, string>)[id] ?? id;
  function choices(
    field: "interests" | "looking_for" | "interested_in",
    values: string[],
    max: number,
  ) {
    const selected = d[field] ?? [];
    const Choice = field === "interests" ? Chip : OptionRow;
    return (
      <div className="flex gap-3 flex-wrap">
        {values.map((id) => (
          <Choice
            emoji={marks[id]}
            key={id}
            selected={selected.includes(id)}
            disabled={selected.length >= max && !selected.includes(id)}
            onClick={() =>
              details({
                [field]: selected.includes(id)
                  ? selected.filter((item) => item !== id)
                  : [...selected, id],
              })
            }
          >
            {label(id)}
          </Choice>
        ))}
      </div>
    );
  }
  function select(
    key: "drinking" | "smoking" | "religion" | "politics",
    title: string,
    values: string[],
  ) {
    return (
      <Label title={title}>
        <select
          className={field}
          value={d[key] ?? ""}
          onChange={(e) => details({ [key]: e.target.value })}
        >
          <option value="">{t.choose}</option>
          {values.map((id) => (
            <option key={id} value={id}>
              {label(id)}
            </option>
          ))}
        </select>
      </Label>
    );
  }
  const optional = ["height", "interests", "habits", "prompt"].includes(step);
  const valid: Record<string, unknown> = {
    name: profile.display_name?.trim(),
    faculty: d.faculty,
    story: d.intents?.length,
    gender: d.gender,
    show: d.interested_in?.length,
    goal: d.looking_for?.length,
    height: d.height_cm,
    interests: d.interests?.length === 5,
    habits: d.drinking || d.smoking,
    beliefs: d.religion && d.politics,
    prompt: d.prompts?.[0]?.answer.trim(),
    photos: photos.length,
  };
  const prompt = d.prompts?.[0];
  const titles: Record<string, [string, string?]> = {
    faculty: [t.onboardingFacultyTitle, t.onboardingFacultyBody],
    name: [t.onboardingNameTitle, t.onboardingNameBody],
    story: [t.story],
    gender: [t.onboardingGenderTitle, t.onboardingGenderBody],
    show: [t.onboardingShowTitle, t.onboardingShowBody],
    goal: [t.onboardingGoalTitle, t.onboardingGoalBody],
    height: [t.onboardingHeightTitle],
    interests: [t.onboardingInterestsTitle.replace("{count}", "5")],
    habits: [t.onboardingHabitsTitle, t.onboardingHabitsBody],
    beliefs: [t.onboardingBeliefsTitle, t.onboardingBeliefsBody],
    prompt: [t.onboardingPromptsTitle, t.onboardingPromptsBody],
    photos: [t.onboardingPhotosTitle, t.upload],
  };
  return (
    <form onSubmit={submit}>
      <fieldset disabled={busy} className="min-w-0">
        <div className="flex flex-col max-md:min-h-[calc(100svh-172px)]">
          <div className="flex gap-4 items-center mb-8">
            {index > 0 && (
              <button
                className="size-10 rounded-full bg-surface-muted grid place-items-center shrink-0"
                aria-label={t.back}
                type="button"
                onClick={() => {
                  at(index - 1);
                  fail("");
                }}
              >
                <ArrowLeft size={21} strokeWidth={1.5} />
              </button>
            )}
            <progress
              aria-label={t.onboardingProgress}
              className="w-full h-1.5 appearance-none rounded-full overflow-hidden [&::-webkit-progress-bar]:bg-surface-muted [&::-webkit-progress-value]:bg-accent [&::-moz-progress-bar]:bg-accent"
              max={steps.length}
              value={index + 1}
            />
            <span className="font-mono text-xs text-foreground-muted">
              {index + 1}/{steps.length}
            </span>
          </div>
          <div
            key={step}
            className="space-y-4 motion-safe:animate-in motion-safe:fade-in duration-300"
          >
            <Title desc={titles[step][1]}>{titles[step][0]}</Title>
            {step === "faculty" && (
              <select
                className={field}
                aria-label={t.onboardingFacultyTitle}
                value={d.faculty ?? ""}
                onChange={(e) => details({ faculty: e.target.value })}
              >
                <option value="">{t.choose}</option>
                {faculties.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            )}
            {step === "name" && (
              <Label title={t.onboardingNameLabel}>
                <input
                  className={field}
                  autoComplete="given-name"
                  maxLength={70}
                  required
                  value={profile.display_name ?? ""}
                  onChange={(e) =>
                    set({ ...profile, display_name: e.target.value })
                  }
                />
              </Label>
            )}
            {step === "story" && (
              <div className="flex gap-3 flex-wrap">
                {[true, false].map((date) => (
                  <OptionRow
                    emoji={date ? "💞" : "🤝"}
                    key={String(date)}
                    selected={!!d.intents?.length && dates === date}
                    onClick={() =>
                      details({
                        intents: date ? ["plans", "dating"] : ["plans"],
                      })
                    }
                  >
                    {date ? t.both : t.plans}
                  </OptionRow>
                ))}
              </div>
            )}
            {step === "gender" && (
              <div className="flex flex-wrap gap-3">
                {genders.map((id) => (
                  <OptionRow
                    emoji={marks[id]}
                    key={id}
                    selected={id === d.gender}
                    onClick={() => details({ gender: id })}
                  >
                    {label(id)}
                  </OptionRow>
                ))}
              </div>
            )}
            {step === "show" && choices("interested_in", genders, 3)}
            {step === "goal" && choices("looking_for", goals, 2)}
            {step === "height" && (
              <Label title={`${t.heightTitle} (cm)`}>
                <input
                  type="number"
                  min={130}
                  max={220}
                  className={field}
                  value={d.height_cm || ""}
                  onChange={(e) =>
                    details({ height_cm: Number(e.target.value) })
                  }
                />
              </Label>
            )}
            {step === "interests" && choices("interests", interests, 5)}
            {step === "habits" && (
              <>
                {select("drinking", t.drinkingTitle, habits)}
                {select("smoking", t.smokingTitle, smoking)}
              </>
            )}
            {step === "beliefs" && (
              <>
                {select("religion", t.religionTitle, religion)}
                {select("politics", t.politicsTitle, politics)}
              </>
            )}
            {step === "prompt" && (
              <>
                <Label title={t.promptPick}>
                  <select
                    className={field}
                    value={prompt?.prompt_id ?? ""}
                    onChange={(e) =>
                      details({
                        prompts: e.target.value
                          ? [{ prompt_id: e.target.value, answer: "" }]
                          : [],
                      })
                    }
                  >
                    <option value="">{t.choose}</option>
                    {Object.entries(t.promptQuestion).map(([id, q]) => (
                      <option value={id} key={id}>
                        {q}
                      </option>
                    ))}
                  </select>
                </Label>
                {prompt && (
                  <Label title={t.answer}>
                    <textarea
                      className={`${field} min-h-28 py-3`}
                      maxLength={150}
                      value={prompt.answer}
                      onChange={(e) =>
                        details({
                          prompts: [{ ...prompt, answer: e.target.value }],
                        })
                      }
                    />
                  </Label>
                )}
              </>
            )}
            {step === "photos" && (
              <>
                <div className="grid grid-cols-3 gap-3">
                  {photos.map((id) => (
                    <div
                      key={id}
                      className="relative overflow-hidden rounded-2xl aspect-[4/5] bg-canvas grid place-items-center"
                    >
                      <Photo t={t} id={id} />
                      <button
                        type="button"
                        aria-label={t.remove}
                        className="absolute top-2 right-2 p-1 bg-white rounded-full"
                        onClick={() => photo(id)}
                      >
                        <X size={18} />
                      </button>
                    </div>
                  ))}
                  {photos.length < 6 && (
                    <label className="relative cursor-pointer grid place-items-center aspect-[4/5] rounded-2xl border border-dashed border-accent bg-accent-soft text-accent focus-within:ring-2">
                      <Plus />
                      <input
                        className="sr-only"
                        type="file"
                        aria-label={t.upload}
                        accept="image/jpeg,image/png"
                        onChange={(e) => {
                          const input = e.target.files?.[0];
                          if (input) void photo(input);
                          e.target.value = "";
                        }}
                      />
                    </label>
                  )}
                </div>
                {dates && <p className={subtle}>{t.visible}</p>}
              </>
            )}
          </div>
          {error && (
            <p role="alert" className="text-red-800">
              {error}
            </p>
          )}
          <div className="flex items-center justify-between pt-6 max-md:mt-auto">
            {optional && (
              <button
                type="button"
                className={`${link} py-3 block`}
                onClick={async () => {
                  if (step === "prompt") {
                    working(true);
                    try {
                      await save(false, true);
                      at(index + 1);
                    } catch (e) {
                      problem(e);
                    } finally {
                      working(false);
                    }
                  } else {
                    details(
                      step === "height"
                        ? { height_cm: 0 }
                        : step === "interests"
                          ? { interests: [] }
                          : { drinking: "", smoking: "" },
                    );
                    at(index + 1);
                  }
                }}
              >
                {t.skip}
              </button>
            )}
            <NextButton
              label={step === "photos" ? t.onboardingFinish : t.continueAction}
              busy={busy}
              disabled={!valid[step]}
            />
          </div>
        </div>
      </fieldset>
    </form>
  );
}
