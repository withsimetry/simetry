import {
  ArrowUpRight,
  Heart,
  MessagesSquare,
  Settings,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import useSWR, { SWRConfig } from "swr";
import {
  api,
  dictionaries,
  type Language,
  type Profile,
  site,
} from "@/lib/client";
import { type Person, pages, social } from "@/lib/social";
import { genders, goals, Photo, prepare } from "./setup";
import { Chats } from "./social/chats";
import { Membership, MembershipLink } from "./social/membership";
import { People, Portrait } from "./social/people";
import { Plans } from "./social/plans";
import {
  App,
  Bar,
  caption,
  Empty,
  State,
  tool,
  useAction,
  useApp,
} from "./social/shared";
import { Button, Chip, field, Label, Locale, link } from "./ui";

function DateMark({ fill }: { fill?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={fill === "none" ? 1.5 : 0}
    >
      <path d="M2.37 9.13C2.37 5.31 5.40 2.25 9.18 2.25L14.29 2.25C16.24 2.25 17.60 3.61 17.60 5.56C17.60 7.52 16.24 8.88 14.29 8.88L10.69 8.88C9.68 8.88 8.86 9.69 8.86 10.70L8.86 12.68C8.86 14.17 7.64 15.38 6.16 15.38L3.26 15.38C2.77 15.38 2.37 14.98 2.37 14.49ZM21.63 14.87C21.63 18.69 18.60 21.75 14.82 21.75L9.71 21.75C7.76 21.75 6.40 20.39 6.40 18.44C6.40 16.48 7.76 15.12 9.71 15.12L13.31 15.12C14.32 15.12 15.14 14.31 15.14 13.30L15.14 11.32C15.14 9.83 16.36 8.62 17.84 8.62L20.74 8.62C21.23 8.62 21.63 9.02 21.63 9.51Z" />
    </svg>
  );
}
function LikeCount() {
  const { data } = useSWR("likes/received", (s: string) => social(s), {
    refreshInterval: 60000,
  });
  return data?.total ? (
    <span className="absolute -top-2 -right-3 rounded-full text-white bg-accent min-w-4 px-1 text-center text-[11px]">
      {data.total}
    </span>
  ) : null;
}
const tabs = ["friends", "likes", "date", "chats", "profile"] as const;
function current() {
  const [tab, ...rest] = location.hash.slice(1).split("/");
  return tabs.some((t) => t === tab) &&
    rest.every((id) => /^[a-zA-Z0-9_-]{1,90}$/.test(id))
    ? [tab, ...rest].join("/")
    : "friends";
}
type Props = {
  profile: Person;
  lang: Language;
  change: (lang: Language) => void;
  logout: () => void;
  update: (profile: Profile) => void;
};
export function Workspace({ profile, lang, change, logout, update }: Props) {
  const [route, set] = useState(current),
    [revision, bump] = useState(0);
  const [tab, ...parts] = route.split("/"),
    id = parts[0];
  const t = dictionaries[lang];
  const contentWidth =
    tab === "friends" && !id ? "max-w-[1216px]" : "max-w-[984px]";
  function go(path: string) {
    location.hash = path;
  }
  useEffect(() => {
    function sync() {
      set(current());
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const refresh = () => bump((n) => n + 1);
  const names = [
    t.navPlans,
    t.navLikedYou,
    t.navDiscover,
    t.navChats,
    t.navProfile,
  ];
  return (
    <SWRConfig
      key={revision}
      value={{
        provider: () => new Map(),
        shouldRetryOnError: false,
        dedupingInterval: 1200,
      }}
    >
      <App.Provider value={{ t, me: profile, lang, go, refresh }}>
        <main className="min-h-svh">
          <nav className="fixed inset-x-0 bottom-0 z-20 border-black/10 bg-white max-md:border-t max-md:pb-[env(safe-area-inset-bottom)] md:sticky md:top-0 md:border-b">
            <div className="mx-auto flex items-center max-w-[1320px] md:grid md:grid-cols-[1fr_auto_1fr] md:h-[72px] md:px-7 xl:px-12">
              <a href="#friends" className="hidden md:block justify-self-start">
                <Image
                  src="/logo.svg"
                  alt="Simetry"
                  width={112}
                  height={32}
                  className="w-24 lg:w-28"
                />
              </a>
              <div className="contents md:flex md:h-full md:gap-1 xl:gap-3">
                {[UsersRound, Heart, DateMark, MessagesSquare, UserRound].map(
                  (Icon, i) => (
                    <a
                      key={tabs[i]}
                      href={`#${tabs[i]}`}
                      aria-label={names[i]}
                      aria-current={tab === tabs[i] ? "page" : undefined}
                      title={names[i]}
                      className="relative flex flex-1 md:flex-none max-lg:flex-col items-center justify-center gap-1 lg:gap-3 py-2 md:px-3 lg:px-5 max-md:min-h-[64px] text-foreground-muted text-[11px] sm:text-xs lg:text-base hover:text-foreground aria-[current=page]:text-accent transition-colors md:after:absolute md:after:bottom-0 md:after:inset-x-3 md:after:h-[3px] md:after:rounded-t-full aria-[current=page]:after:bg-accent"
                    >
                      <span className="relative">
                        {i === 4 && profile.photo_ids?.[0] ? (
                          <span
                            className={`relative block size-6 rounded-full overflow-hidden ring-2 ${tab === "profile" ? "ring-accent" : "ring-divider"}`}
                          >
                            <Photo
                              thumbnail
                              id={profile.photo_ids[0]}
                              key={profile.photo_ids[0]}
                              t={t}
                            />
                          </span>
                        ) : (
                          <Icon
                            size={24}
                            strokeWidth={tab === tabs[i] ? 2 : 1.5}
                            fill={
                              tab === tabs[i] && (i === 1 || i === 2)
                                ? "currentColor"
                                : "none"
                            }
                          />
                        )}
                        {i === 1 && <LikeCount />}
                      </span>
                      <span>{names[i]}</span>
                    </a>
                  ),
                )}
              </div>
              <a
                href="#profile/settings"
                className="hidden md:grid justify-self-end place-items-center size-11 hover:bg-surface-muted rounded-full text-foreground-secondary bg-canvas"
                title={t.settings}
              >
                <Settings />
                <span className="sr-only">{t.settings}</span>
              </a>
            </div>
          </nav>
          <section
            className={`min-w-0 mx-auto w-full ${tab === "chats" ? "max-w-[1200px] px-4 py-3 md:px-8 md:py-6" : `${contentWidth} px-5 sm:px-8 pt-5 md:pt-8 pb-[calc(90px+env(safe-area-inset-bottom))] md:pb-12`}`}
          >
            {tab === "friends" ? (
              <Plans id={id} />
            ) : tab === "date" || tab === "likes" ? (
              <People key={tab} likes={tab === "likes"} />
            ) : tab === "chats" ? (
              <Chats path={parts.join("/")} />
            ) : (
              <Account
                key={id}
                id={id}
                change={change}
                logout={logout}
                update={update}
              />
            )}
          </section>
        </main>
      </App.Provider>
    </SWRConfig>
  );
}
function Account({
  id,
  change,
  logout,
  update,
}: Pick<Props, "logout" | "update" | "change"> & { id?: string }) {
  const { me, t, lang, go } = useApp();
  if (id === "membership") return <Membership />;
  if (id === "edit") return <Edit update={update} />;
  if (id === "blocked") return <Blocked />;
  if (id === "settings")
    return (
      <div className="max-w-lg mx-auto">
        <Bar title={t.settings} back={() => go("profile")} />
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            {t.language}
            <Locale t={t} change={change} lang={lang} />
          </div>
          {[
            ["privacy", t.legalPrivacy],
            ["terms", t.legalTerms],
            ["community", t.legalCommunity],
            ["support", t.legalSupport],
          ].map(([path, title]) => (
            <a
              key={path}
              className="flex justify-between hover:text-accent border-t border-divider pt-5"
              href={`${site(lang)}/${path}`}
              target="_blank"
              rel="noreferrer"
            >
              {title}
              <ArrowUpRight size={20} />
            </a>
          ))}
          <button
            type="button"
            className="block w-full text-left border-t border-divider pt-5"
            onClick={() => go("profile/blocked")}
          >
            {t.blocked}
          </button>
          <Button secondary onClick={logout}>
            {t.signOut}
          </Button>
        </div>
      </div>
    );
  return (
    <>
      <Bar title={t.myProfile}>
        <button
          type="button"
          className={link}
          onClick={() => go("profile/edit")}
        >
          {t.profileEdit}
        </button>
        <button
          type="button"
          className={`${tool} md:hidden`}
          aria-label={t.settings}
          onClick={() => go("profile/settings")}
        >
          <Settings size={21} />
        </button>
      </Bar>

      {!me.visible && (
        <p className="bg-accent-soft p-4 rounded-2xl mb-4">{t.profileHidden}</p>
      )}
      <Portrait person={me} extra={<MembershipLink />} />
    </>
  );
}
function Blocked() {
  const { go, t } = useApp(),
    a = useAction(),
    { data, error, mutate } = useSWR("blocks", () =>
      pages("blocks", (r) => r.members),
    );
  return (
    <>
      <Bar title={t.blocked} back={() => go("profile/settings")} />
      {a.error}
      {!data || error ? (
        <State error={error} retry={mutate} />
      ) : !data.length ? (
        <Empty title={t.noResults} />
      ) : (
        data.map((p) => (
          <div
            key={p.account_id}
            className="flex items-center justify-between py-4 border-b border-divider"
          >
            <span>{p.display_name}</span>
            <button
              type="button"
              disabled={a.busy}
              className={link}
              onClick={() =>
                a.run(async () => {
                  await social(`blocks/${p.account_id}`, "DELETE");
                  await mutate();
                })
              }
            >
              {t.unblock}
            </button>
          </div>
        ))
      )}
    </>
  );
}
function Edit({ update }: Pick<Props, "update">) {
  const { me, t, go, refresh } = useApp(),
    a = useAction();
  const ids = me.photo_ids ?? [];
  const [visible, show] = useState(!!me.visible);
  const [preferences, setPreferences] = useState({
    interested_in: me.details?.interested_in ?? [],
    looking_for: me.details?.looking_for ?? [],
  });
  const incomplete =
    visible &&
    (!preferences.interested_in.length || !preferences.looking_for.length);

  return (
    <div className="max-w-xl mx-auto">
      <Bar title={t.profileEdit} back={() => go("profile")} />
      <div className="grid grid-cols-3 gap-2 mb-3">
        {ids.map((id) => (
          <div
            key={id}
            className="aspect-[4/5] bg-canvas relative overflow-hidden rounded-2xl"
          >
            <Photo id={id} t={t} />
            <button
              type="button"
              aria-label={t.remove}
              className="absolute right-2 top-2 bg-white size-8 rounded-full grid place-items-center"
              disabled={ids.length === 1 || a.busy}
              onClick={() => {
                if (confirm(`${t.remove}?`))
                  a.run(async () => {
                    await api("remove", { id });
                    update({ ...me, photo_ids: ids.filter((v) => v !== id) });
                  });
              }}
            >
              <X size={18} />
            </button>
          </div>
        ))}
      </div>
      {ids.length < 6 && (
        <Label title={t.upload}>
          <input
            type="file"
            className="w-full file:rounded-full file:px-4 file:py-2 file:bg-surface-muted file:mr-2 text-sm"
            disabled={a.busy}
            accept="image/jpeg,image/png"
            onChange={(e) => {
              const file = e.currentTarget.files?.[0];
              e.currentTarget.value = "";
              if (file)
                a.run(async () => {
                  const { photo_id } = await api("upload", await prepare(file));
                  if (photo_id)
                    update({ ...me, photo_ids: [...ids, photo_id] });
                });
            }}
          />
        </Label>
      )}
      <form
        className="space-y-5 mt-6"
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          a.run(async () => {
            const r = await api("draft", {
              display_name: String(form.get("name")).trim(),
              bio: String(form.get("bio")).trim(),
              visible,
              details: {
                ...me.details,
                ...preferences,
                intents: visible
                  ? [
                      ...new Set([
                        ...(me.details?.intents ?? ["plans"]),
                        "dating",
                      ]),
                    ]
                  : me.details?.intents,
              },
            });
            if (!r.profile) throw Error();
            update(r.profile);
            go("profile");
            refresh();
          });
        }}
      >
        <Label title={t.onboardingNameLabel}>
          <input
            name="name"
            className={field}
            defaultValue={me.display_name}
            required
            maxLength={70}
          />
        </Label>
        <Label title={t.bio}>
          <textarea
            name="bio"
            className={`${field} min-h-32 py-3`}
            defaultValue={me.bio}
            maxLength={500}
          />
        </Label>
        <label className="flex gap-3">
          <input
            type="checkbox"
            className="accent-accent size-5"
            checked={visible}
            onChange={(e) => show(e.target.checked)}
          />
          {t.showMe}
        </label>
        {visible &&
          (["interested_in", "looking_for"] as const).map((key) => {
            const values = preferences[key],
              gender = key === "interested_in";
            return (
              <fieldset key={key}>
                <legend className="mb-3">
                  {gender ? t.onboardingShowTitle : t.onboardingGoalTitle}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {(gender ? genders : goals).map((id) => (
                    <Chip
                      key={id}
                      selected={values.includes(id)}
                      disabled={
                        !values.includes(id) &&
                        values.length >= (gender ? 3 : 2)
                      }
                      onClick={() =>
                        setPreferences({
                          ...preferences,
                          [key]: values.includes(id)
                            ? values.filter((v) => v !== id)
                            : [...values, id],
                        })
                      }
                    >
                      {(t.choiceLabel as Record<string, string>)[id] ?? id}
                    </Chip>
                  ))}
                </div>
              </fieldset>
            );
          })}
        <p className={caption}>{t.photoChanges}</p>
        {a.error}
        <Button busy={a.busy} disabled={incomplete}>
          {t.save}
        </Button>
      </form>
    </div>
  );
}
