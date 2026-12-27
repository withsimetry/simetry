import { CalendarDays, MapPin, Plus, Search, Users } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import useSWR from "swr";
import useSWRInfinite from "swr/infinite";
import {
  type Category,
  type Payload,
  type Plan,
  pageURL,
  social,
} from "@/lib/social";
import { prepare } from "../setup";
import { Button, Chip, field, Label, link } from "../ui";
import {
  Avatar,
  Bar,
  caption,
  Empty,
  Media,
  PersonLine,
  Sheet,
  State,
  useAction,
  useApp,
} from "./shared";

const washes = {
  concert: "bg-plan-concert",
  study: "bg-plan-study",
  sport: "bg-plan-sport",
  food: "bg-plan-food",
  trip: "bg-plan-trip",
  hangout: "bg-plan-hangout",
};
const categories = Object.keys(washes) as Category[];
function remaining(p: Plan) {
  return Math.max(0, p.spots - (p.members?.length ?? 0));
}
function Cover({ p }: { p: Plan }) {
  const seed = `${p.host.account_id}/${p.title.trim()}`
    .split("")
    .reduce((sum, c) => sum + c.charCodeAt(0), 0);
  return p.has_cover ? (
    <Media path={`plans/${p.id}/cover`} />
  ) : (
    <Image
      fill
      sizes="(min-width:768px) 420px, 100vw"
      className="object-cover"
      src={`/plans/plan_${categories.includes(p.category) ? p.category : "hangout"}_${(seed % 4) + 1}.jpg`}
      alt=""
    />
  );
}
export function PlanPic({ p }: { p: Plan }) {
  return (
    <span className="relative size-12 shrink-0 rounded-2xl overflow-hidden">
      <Cover p={p} />
    </span>
  );
}
function Facts({ p }: { p: Plan }) {
  const { lang, t } = useApp();
  return (
    <div className="flex gap-x-4 gap-y-2 flex-wrap text-sm text-foreground-secondary">
      <span className="flex items-center gap-1">
        <CalendarDays size={16} />
        {p.date
          ? new Date(`${p.date.slice(0, 10)}T12:00`).toLocaleDateString(lang, {
              month: "short",
              day: "numeric",
            })
          : t.planAnyDay}
      </span>
      <span className="flex gap-1 items-center">
        <Users size={16} />
        {p.status === "locked"
          ? t.planLocked
          : p.status === "ended"
            ? t.planEnded
            : p.my_role === "requested"
              ? t.planRequested
              : `${t.spots} · ${remaining(p)}`}
      </span>
    </div>
  );
}
export function Plans({ id }: { id?: string }) {
  const { t, go } = useApp();
  const [mine, own] = useState(false),
    [query, search] = useState(""),
    [draft, typeQuery] = useState(""),
    [category, pick] = useState(""),
    [date, when] = useState("");
  const filters = new URLSearchParams({
    page_size: mine ? "50" : "20",
    ...(mine ? { mine: "true" } : {}),
    ...(query ? { query } : {}),
    ...(category ? { categories: category } : {}),
    ...(date ? { date_from: date, date_to: date } : {}),
  });
  const { data, error, mutate, size, setSize, isValidating } =
    useSWRInfinite<Payload>(
      (i, prev) =>
        i && !prev?.next_page_token
          ? null
          : pageURL(`plans?${filters}`, prev?.next_page_token ?? ""),
      (key: string) => social(key),
    );
  const list = data?.flatMap((page) => page.plans ?? []) ?? [];
  const now = new Date();
  const localDay = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  const today =
    mine || query || category || date
      ? []
      : list.filter((p) => p.date === localDay);
  if (id === "new") return <NewPlan changed={() => void mutate()} />;
  if (id) return <Detail key={id} id={id} changed={() => void mutate()} />;
  return (
    <>
      <Bar title={t.navPlans} brand>
        <button
          type="button"
          aria-label={t.planNew}
          className="bg-accent text-white flex gap-2 items-center h-11 rounded-full px-3 md:px-5 active:scale-95"
          onClick={() => go("friends/new")}
        >
          <Plus size={20} />
          <span className="hidden md:block">{t.planNew}</span>
        </button>
      </Bar>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-6 max-md:border-b border-divider">
          {[t.planExplore, t.planYours].map((title, i) => (
            <button
              type="button"
              key={title}
              aria-pressed={mine === !!i}
              onClick={() => own(!!i)}
              className="pb-3 md:pt-3 text-foreground-muted hover:text-foreground aria-pressed:text-foreground border-b-[3px] border-transparent aria-pressed:border-accent"
            >
              {title}
            </button>
          ))}
        </div>
        <div className="flex gap-2 md:w-[54%] lg:max-w-[504px]">
          <form
            className="relative flex-1 min-w-0"
            onSubmit={(e) => {
              e.preventDefault();
              search(String(new FormData(e.currentTarget).get("query")).trim());
            }}
          >
            <input
              className={`${field} pr-12`}
              value={draft}
              type="search"
              maxLength={80}
              placeholder={t.planSearch}
              aria-label={t.planSearch}
              name="query"
              onChange={(e) => {
                typeQuery(e.target.value);
                if (!e.target.value) search("");
              }}
            />
            <button
              type="submit"
              aria-label={t.planSearch}
              className="absolute right-0 top-0 p-3"
            >
              <Search size={22} />
            </button>
          </form>
          <label className="relative flex items-center gap-2 rounded-2xl bg-surface-muted px-3 text-sm focus-within:ring-2 ring-accent">
            <CalendarDays size={20} />
            {date || <span className="hidden sm:inline">{t.planAnyDate}</span>}
            <input
              type="date"
              aria-label={t.planWhenTitle}
              className="absolute inset-0 opacity-0 w-full"
              value={date}
              onClick={(e) => {
                try {
                  e.currentTarget.showPicker?.();
                } catch {}
              }}
              onChange={(e) => when(e.target.value)}
            />
          </label>
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto md:flex-wrap py-4 -mx-1 px-1 mb-1 md:mb-3 [scrollbar-width:none] whitespace-nowrap">
        <Chip selected={!category} onClick={() => pick("")}>
          {t.planAll}
        </Chip>
        {categories.map((c) => (
          <Chip
            key={c}
            selected={category === c}
            onClick={() => pick(category === c ? "" : c)}
          >
            {t.planCategory[c]}
          </Chip>
        ))}
      </div>
      {(date || query || category) && (
        <button
          type="button"
          className={`${link} mb-4`}
          onClick={() => {
            when("");
            pick("");
            search("");
            typeQuery("");
          }}
        >
          {t.planClearFilters}
        </button>
      )}
      {!data || error ? (
        <State error={error} retry={() => mutate()} />
      ) : !list.length ? (
        <Empty
          art="plan_hangout"
          title={query || category || date ? t.planNoMatches : t.planEmptyTitle}
          body={
            query || category || date ? t.planNoMatchesBody : t.planEmptyBody
          }
        />
      ) : (
        <>
          {!!today.length && (
            <>
              <h2 className="text-xl mb-3">{t.planHappeningToday}</h2>
              <div className="flex gap-3 overflow-x-auto pb-5">
                {today.map((p) => (
                  <button
                    type="button"
                    className="relative w-48 aspect-[4/5] shrink-0 overflow-hidden rounded-3xl text-left"
                    key={p.id}
                    onClick={() => go(`friends/${p.id}`)}
                  >
                    <Cover p={p} />
                    <span className="absolute inset-x-0 bottom-0 text-white pt-14 p-4 bg-linear-to-t from-black/90 to-transparent">
                      <span className="block text-xl leading-tight break-words">
                        {p.title}
                      </span>
                      <span className="block truncate mt-2 text-sm">
                        {p.place || t.planAnywhere}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              {list.length > today.length && (
                <h2 className="text-xl mt-3 mb-4">{t.planOtherDays}</h2>
              )}
            </>
          )}
          <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {list
              .filter((p) => !today.includes(p))
              .map((p) => (
                <article key={p.id} className="space-y-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => go(`friends/${p.id}`)}
                    className="block w-full text-left space-y-3 group"
                  >
                    <div className="relative rounded-[20px] aspect-[1.72] md:aspect-[1.6] overflow-hidden bg-surface-muted transition group-hover:brightness-95">
                      <Cover p={p} />
                      <span
                        className={`absolute bottom-3 left-3 px-3 py-1.5 text-sm rounded-full ${washes[p.category]}`}
                      >
                        {t.planCategory[p.category]}
                      </span>
                    </div>
                    <div className="flex gap-3 items-center">
                      <Avatar person={p.host} size={42} />
                      <div className="min-w-0 space-y-1">
                        <h2 className="text-lg leading-tight tracking-tight line-clamp-2 [overflow-wrap:anywhere]">
                          {p.title}
                        </h2>
                        <p className={`${caption} truncate`}>
                          {p.host.display_name} · {p.place || t.planAnywhere}
                        </p>
                      </div>
                    </div>
                    <Facts p={p} />
                  </button>
                </article>
              ))}
          </div>
        </>
      )}
      {data?.at(-1)?.next_page_token && (
        <button
          className={`${link} block mx-auto my-6`}
          type="button"
          disabled={isValidating}
          onClick={() => setSize(size + 1)}
        >
          {t.more}
        </button>
      )}
    </>
  );
}
function NewPlan({ changed }: { changed: () => void }) {
  const { t, go } = useApp(),
    [category, pick] = useState<Category>("hangout"),
    a = useAction();
  return (
    <div className="max-w-xl mx-auto">
      <Bar title={t.planNew} back={() => go("friends")} />
      <form
        className="space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const value = (key: string) => String(data.get(key) ?? "").trim();
          a.run(async () => {
            const file = data.get("cover"),
              date = value("date");
            let cover: string | undefined;
            if (file instanceof File && file.size) {
              const blob = await prepare(file);
              cover = await new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () =>
                  resolve(String(reader.result).split(",")[1]);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
              });
            }
            const { plan } = await social("plans", "POST", {
              category,
              title: value("title"),
              details: value("details"),
              date,
              place: value("place"),
              ...(date
                ? {
                    utc_offset_minutes: -new Date(
                      `${date}T00:00`,
                    ).getTimezoneOffset(),
                  }
                : {}),
              spots: Number(value("spots")),
              audience: value("audience"),
              targets: [],
              same_gender_only: data.has("gender"),
              cover,
            });
            changed();
            go(plan ? `friends/${plan.id}` : "friends");
          });
        }}
      >
        <fieldset disabled={a.busy} className="space-y-5 min-w-0">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <Chip key={c} selected={category === c} onClick={() => pick(c)}>
                {t.planCategory[c]}
              </Chip>
            ))}
          </div>
          <Label title={t.planTitleLabel}>
            <input
              className={field}
              required
              maxLength={80}
              name="title"
              placeholder={t.planTitleHint}
            />
          </Label>
          <Label title={t.planDetailsLabel}>
            <textarea
              className={`${field} min-h-28 py-3`}
              name="details"
              maxLength={500}
              placeholder={t.planDetailsHint}
            />
          </Label>
          <Label title={t.planPlaceLabel}>
            <input
              name="place"
              maxLength={80}
              className={field}
              placeholder={t.planPlaceHint}
            />
          </Label>
          <div className="grid grid-cols-1 min-[375px]:grid-cols-2 gap-3">
            <Label title={t.planWhenTitle}>
              <input name="date" className={field} type="date" />
            </Label>
            <Label title={t.planSpots}>
              <input
                name="spots"
                className={field}
                required
                type="number"
                min={1}
                max={10}
                defaultValue={2}
              />
            </Label>
          </div>
          <Label title={t.planOpenTo}>
            <select name="audience" className={field}>
              <option value="university">{t.planMyUniversity}</option>
              <option value="any">{t.planAnyUniversity}</option>
            </select>
          </Label>
          <label className="flex gap-3">
            <input
              type="checkbox"
              name="gender"
              className="size-5 accent-accent"
            />
            {t.sameGender}
          </label>
          <Label title={t.cover}>
            <input
              name="cover"
              type="file"
              className="w-full text-sm file:bg-surface-muted file:px-4 file:py-3 file:rounded-full file:mr-2"
              accept="image/jpeg,image/png"
            />
          </Label>
          {a.error}
          <Button busy={a.busy}>{t.planPost}</Button>
        </fieldset>
      </form>
    </div>
  );
}
function Detail({ id, changed }: { id: string; changed: () => void }) {
  const { t, go, me } = useApp(),
    path = `plans/${id}`,
    a = useAction();
  const { data, error, mutate } = useSWR(path, (s: string) => social(s));
  const [dialog, open] = useState(""),
    [note, write] = useState("");
  const p = data?.plan;
  if (!p || error)
    return (
      <>
        <Bar back={() => go("friends")} title={t.navPlans} />
        <State error={error} retry={mutate} />
      </>
    );
  const host = p.my_role === "host",
    joined = p.my_role === "member",
    pending = p.my_role === "requested",
    active = !p.status || p.status === "open";
  function act(suffix: string, method = "POST", body?: object) {
    a.run(async () => {
      await social(path + suffix, method, body);
      changed();
      open("");
      if (method === "DELETE") go("friends");
      else await mutate();
    });
  }
  const action = host ? t.planCancel : pending ? t.withdraw : t.leave;
  return (
    <>
      <Bar title={t.navPlans} back={() => go("friends")} />
      <div className="grid md:grid-cols-2 gap-6 lg:gap-12">
        <div className="relative rounded-3xl overflow-hidden aspect-[1.72] md:aspect-[4/3] md:sticky md:top-24 self-start">
          <Cover p={p} />
        </div>
        <div className="min-w-0 space-y-5 [overflow-wrap:anywhere]">
          <h2 className="text-3xl tracking-tight break-words">{p.title}</h2>
          <Facts p={p} />
          <p className="flex gap-2 items-center">
            <MapPin size={18} />
            {p.place || t.planAnywhere}
          </p>
          <p className="whitespace-pre-wrap break-words">{p.details}</p>
          <p className={caption}>{t.planHostedBy}</p>
          <PersonLine person={p.host} />
          {p.members?.length ? (
            <>
              <h2 className="text-xl">{t.planWhosIn}</h2>
              {p.members.map((person) => (
                <PersonLine key={person.account_id} person={person} />
              ))}
            </>
          ) : null}
          {host && active && (
            <>
              <h2 className="text-xl">{t.planReview}</h2>
              {!p.requests?.length && (
                <p className={caption}>{t.planNoRequests}</p>
              )}
              {p.requests?.map((person) => (
                <div
                  className="space-y-3 border border-black/10 rounded-3xl p-4"
                  key={person.account_id}
                >
                  <PersonLine person={person} />
                  <p className="break-words">{person.note}</p>
                  <div className="flex gap-2">
                    {[false, true].map((accept) => (
                      <Button
                        key={String(accept)}
                        disabled={a.busy || (accept && !remaining(p))}
                        secondary={!accept}
                        onClick={() =>
                          act(`/requests/${person.account_id}`, "PUT", {
                            accept,
                          })
                        }
                      >
                        {accept ? t.planAcceptShort : t.planSkipShort}
                      </Button>
                    ))}
                  </div>
                </div>
              ))}
              <p className={caption}>{t.planLockHint}</p>
              <Button
                disabled={!p.members?.length || a.busy}
                onClick={() => open(t.planLock)}
              >
                {t.planLock}
              </Button>
            </>
          )}
          {active && !host && !joined && !pending && (
            <>
              <Label title={t.planNoteLabel}>
                <textarea
                  className={`${field} min-h-24 py-3`}
                  placeholder={t.planNoteHint}
                  value={note}
                  onChange={(e) => write(e.target.value)}
                  maxLength={300}
                />
              </Label>
              <Button
                busy={a.busy}
                disabled={!note.trim() || !remaining(p)}
                onClick={() => act("/requests", "POST", { note: note.trim() })}
              >
                {remaining(p) ? t.planAsk : t.planFullNote}
              </Button>
            </>
          )}
          {p.status === "locked" && (host || joined) && (
            <Button onClick={() => go(`chats/plans/${p.id}`)}>
              {t.planOpenChat}
            </Button>
          )}
          {(active || p.status === "locked") && (host || joined || pending) && (
            <Button secondary disabled={a.busy} onClick={() => open(action)}>
              {action}
            </Button>
          )}
          {!dialog && a.error}
          <p className="text-foreground-muted text-sm">{t.planMeetPublic}</p>
        </div>
      </div>
      {dialog && (
        <Sheet title={dialog} close={() => open("")}>
          <p>
            {dialog === t.planLock
              ? t.planLockHint
              : host
                ? t.planCancelBody
                : `${dialog}?`}
          </p>
          {a.error}
          <Button
            busy={a.busy}
            onClick={() =>
              dialog === t.planLock
                ? act("/lock")
                : act(host ? "" : `/requests/${me.account_id}`, "DELETE")
            }
          >
            {t.confirm}
          </Button>
        </Sheet>
      )}
    </>
  );
}
