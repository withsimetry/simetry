"use client";
import { useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useState } from "react";
import { useSWRConfig } from "swr";
import { isoDay } from "@/lib/format";
import { prepare } from "@/lib/image";
import { useSaved } from "@/lib/saved";
import { type Category, type Plan, social } from "@/lib/social";
import {
  caption,
  heading,
  Page,
  Problem,
  panel,
  round,
  Switch,
  useAction,
  useApp,
} from "../app/kit";
import { CampusPicker } from "../campus-picker";
import { ImagePlus, Minus, Plus } from "../icons";
import { Button, Chip, field, Label, pill } from "../ui";
import { categories, PlanFace } from "./cover";

const blank = {
  category: "hangout" as Category,
  title: "",
  details: "",
  place: "",
  date: "",
  spots: 2,
  audience: "university",
  campuses: [] as string[],
  same: false,
};
const base64 = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

/** The form on one side, the card others will see on the other. */
export function NewPlanPage() {
  const { t, me, toast } = useApp();
  const router = useRouter();
  const { mutate } = useSWRConfig();
  const a = useAction();
  const { value: v, change, clear } = useSaved("draft:plan", blank);
  const [cover, set] = useState<{ blob: Blob; url: string }>();
  const today = isoDay(new Date());
  const late = !!v.date && v.date < today;
  const nowhere = v.audience === "campuses" && !v.campuses.length;
  const drop = useEffectEvent(() => cover && URL.revokeObjectURL(cover.url));
  useEffect(() => () => drop(), []);
  const post = () =>
    a.run(async () => {
      const { plan } = await social("plans", "POST", {
        category: v.category,
        title: v.title.trim(),
        details: v.details.trim(),
        place: v.place.trim(),
        date: v.date,
        ...(v.date
          ? {
              utc_offset_minutes: -new Date(
                `${v.date}T00:00`,
              ).getTimezoneOffset(),
            }
          : {}),
        spots: v.spots,
        audience: v.audience,
        targets:
          v.audience === "campuses"
            ? v.campuses.map((campus_id) => ({ campus_id, faculty_ids: [] }))
            : [],
        same_gender_only: v.same,
        cover: cover ? await base64(cover.blob) : undefined,
      });
      clear();
      void mutate(() => true);
      toast(t.planPosted);
      router.replace(plan ? `/friends/${plan.id}` : "/friends?view=mine");
    });
  const face = {
    id: "",
    host: me,
    members: [],
    ...v,
  } as Plan;
  return (
    <Page title={t.planNew} back="friends" width="reading">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (!late && !nowhere) void post();
          }}
        >
          <fieldset disabled={a.busy} className="min-w-0 space-y-6">
            <fieldset className="min-w-0">
              <legend className="mb-2 text-[15px]">
                {t.planCategoryTitle}
              </legend>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Chip
                    key={c}
                    selected={v.category === c}
                    onClick={() => change({ category: c })}
                  >
                    {t.planCategory[c]}
                  </Chip>
                ))}
              </div>
            </fieldset>
            <Label title={t.planTitleLabel}>
              <input
                className={field}
                required
                maxLength={80}
                value={v.title}
                onChange={(e) => change({ title: e.target.value })}
                placeholder={t.planTitleHint}
              />
            </Label>
            <Label
              title={`${t.planDetailsLabel} (${t.optional.toLowerCase()})`}
            >
              <textarea
                className={`${field} min-h-28 resize-y py-3`}
                maxLength={500}
                value={v.details}
                onChange={(e) => change({ details: e.target.value })}
                placeholder={t.planDetailsHint}
              />
            </Label>
            <div className="grid gap-6 sm:grid-cols-2">
              <Label title={t.planPlaceLabel}>
                <input
                  maxLength={80}
                  className={field}
                  value={v.place}
                  onChange={(e) => change({ place: e.target.value })}
                  placeholder={t.planPlaceHint}
                />
              </Label>
              <Label title={`${t.planWhenTitle} (${t.optional.toLowerCase()})`}>
                <input
                  className={field}
                  type="date"
                  min={today}
                  aria-invalid={late}
                  value={v.date}
                  onChange={(e) => change({ date: e.target.value })}
                />
              </Label>
            </div>
            {late && <Problem>{t.planDatePast}</Problem>}
            <div className="flex items-center gap-4">
              <span className="mr-auto">{t.planSpots}</span>
              <button
                type="button"
                className={round}
                aria-label={t.planFewer}
                disabled={v.spots <= 1}
                onClick={() => change({ spots: v.spots - 1 })}
              >
                <Minus />
              </button>
              <output className="w-6 text-center text-xl">{v.spots}</output>
              <button
                type="button"
                className={round}
                aria-label={t.planMore}
                disabled={v.spots >= 10}
                onClick={() => change({ spots: v.spots + 1 })}
              >
                <Plus />
              </button>
            </div>
            <fieldset className="min-w-0">
              <legend className="mb-2 text-[15px]">{t.planAskWho}</legend>
              <div className="flex flex-wrap gap-2">
                {[
                  ["university", t.planMyUniversity],
                  ["campuses", t.planPickCampuses],
                  ["any", t.planAnyUniversity],
                ].map(([id, name]) => (
                  <Chip
                    key={id}
                    selected={v.audience === id}
                    onClick={() => change({ audience: id })}
                  >
                    {name}
                  </Chip>
                ))}
              </div>
              {v.audience === "campuses" && (
                <div className="mt-3 space-y-2">
                  <CampusPicker
                    picked={v.campuses}
                    toggle={(id) =>
                      change({
                        campuses: v.campuses.includes(id)
                          ? v.campuses.filter((c) => c !== id)
                          : [...v.campuses, id],
                      })
                    }
                  />
                  {nowhere && (
                    <p className={caption}>{t.planPickCampusesHint}</p>
                  )}
                </div>
              )}
            </fieldset>
            <Switch
              label={t.sameGender}
              checked={v.same}
              change={(same) => change({ same })}
            />
            <div className="flex flex-wrap items-center gap-3">
              <label
                className={`${pill("secondary", true)} relative cursor-pointer focus-within:outline-3 focus-within:outline-offset-4 focus-within:outline-accent`}
              >
                <ImagePlus size={20} />
                {cover ? t.planChangeCover : t.cover}
                <input
                  type="file"
                  className="absolute inset-0 w-full cursor-pointer opacity-0"
                  accept="image/jpeg,image/png"
                  aria-label={cover ? t.planChangeCover : t.cover}
                  onChange={(e) => {
                    const file = e.currentTarget.files?.[0];
                    e.currentTarget.value = "";
                    if (file)
                      void a.run(async () => {
                        const blob = await prepare(file);
                        if (cover) URL.revokeObjectURL(cover.url);
                        set({ blob, url: URL.createObjectURL(blob) });
                      });
                  }}
                />
              </label>
              {cover && (
                <Button
                  small
                  secondary
                  onClick={() => {
                    URL.revokeObjectURL(cover.url);
                    set(undefined);
                  }}
                >
                  {t.planRemoveCover}
                </Button>
              )}
            </div>
            {a.error}
            <Button busy={a.busy} disabled={!v.title.trim() || late || nowhere}>
              {t.planPost}
            </Button>
          </fieldset>
        </form>
        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <h2 className={`${heading} mb-1`}>{t.planPreview}</h2>
            <p className={`${caption} mb-4`}>{t.planPreviewBody}</p>
            <div className={`${panel} p-2.5 ring-1 ring-divider/60`}>
              <PlanFace p={face} cover={cover?.url} />
            </div>
          </div>
        </aside>
      </div>
    </Page>
  );
}
