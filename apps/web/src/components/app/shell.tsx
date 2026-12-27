"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  type ReactNode,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import useSWR, { SWRConfig, useSWRConfig } from "swr";
import {
  ApiError,
  api,
  keepLanguage,
  type Language,
  type Words,
  wordsOf,
} from "@/lib/client";
import { fromHash } from "@/lib/routes";
import type { Payload, Person } from "@/lib/social";
import { Chat, Heart, type IconProps, Settings, User, Users } from "../icons";
import { Photo } from "../photo";
import { reading, useOnline, useRooms } from "./data";
import { App, Confirm, Toast, useApp } from "./kit";

function DateMark({ solid, size = 24 }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={solid ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={solid ? 0 : 1.6}
      className="shrink-0"
    >
      <path d="M2.37 9.13C2.37 5.31 5.40 2.25 9.18 2.25L14.29 2.25C16.24 2.25 17.60 3.61 17.60 5.56C17.60 7.52 16.24 8.88 14.29 8.88L10.69 8.88C9.68 8.88 8.86 9.69 8.86 10.70L8.86 12.68C8.86 14.17 7.64 15.38 6.16 15.38L3.26 15.38C2.77 15.38 2.37 14.98 2.37 14.49ZM21.63 14.87C21.63 18.69 18.60 21.75 14.82 21.75L9.71 21.75C7.76 21.75 6.40 20.39 6.40 18.44C6.40 16.48 7.76 15.12 9.71 15.12L13.31 15.12C14.32 15.12 15.14 14.31 15.14 13.30L15.14 11.32C15.14 9.83 16.36 8.62 17.84 8.62L20.74 8.62C21.23 8.62 21.63 9.02 21.63 9.51Z" />
    </svg>
  );
}
export function useLikes() {
  return useSWR<Payload>("likes/received", { refreshInterval: 60000 });
}
function Menu() {
  const { t, me } = useApp();
  const path = usePathname();
  const likes = useLikes().data?.total ?? 0;
  const { unread } = useRooms(path.startsWith("/chats"));
  const items = [
    { to: "/friends", name: t.navPlans, Icon: Users },
    { to: "/likes", name: t.navLikedYou, Icon: Heart, count: likes },
    { to: "/date", name: t.navDiscover, Icon: DateMark },
    { to: "/chats", name: t.navChats, Icon: Chat, count: unread },
    {
      to: "/profile",
      name: t.navProfile,
      Icon: User,
      photo: me.photo_ids?.[0],
    },
  ];
  const link =
    "group relative flex items-center text-foreground-secondary transition-colors hover:text-foreground aria-[current]:text-accent";
  // A chat on a phone uses the whole screen, as in the app.
  const talking = /^\/chats\/.+/.test(path);
  return (
    <nav
      aria-label={t.mainNav}
      className={`fixed z-30 bg-surface max-md:inset-x-0 max-md:bottom-0 max-md:border-t max-md:border-divider/70 max-md:pb-[env(safe-area-inset-bottom)] md:inset-y-0 md:left-0 md:flex md:w-20 md:flex-col md:items-stretch md:border-r md:border-divider/70 md:px-3 md:py-6 xl:w-60 xl:px-4 ${talking ? "max-md:hidden" : ""}`}
    >
      <Link
        href="/date"
        className="mb-8 hidden h-11 items-center rounded-2xl md:flex md:justify-center xl:justify-start xl:px-3"
      >
        <Image
          src="/mark.svg"
          alt="Simetry"
          width={30}
          height={30}
          className="xl:hidden"
        />
        <Image
          src="/logo.svg"
          alt="Simetry"
          width={112}
          height={32}
          className="hidden xl:block"
        />
      </Link>
      <ul className="flex md:flex-col md:gap-1">
        {items.map(({ to, name, Icon, count = 0, photo }) => {
          const here = path === to || path.startsWith(`${to}/`);
          return (
            <li key={to} className="min-w-0 flex-1">
              <Link
                href={to}
                aria-current={here ? "page" : undefined}
                title={name}
                className={`${link} max-md:h-16 max-md:flex-col max-md:justify-center max-md:gap-1 md:h-13 md:justify-center md:rounded-2xl md:hover:bg-canvas md:aria-[current]:bg-accent-soft xl:justify-start xl:gap-4 xl:px-3`}
              >
                {/* The name is first so that it is read before its number. */}
                <span className="max-w-full truncate px-0.5 text-[11px] md:max-xl:sr-only xl:text-[17px]">
                  {name}
                </span>
                <span className="relative order-first grid size-7 place-items-center">
                  {photo ? (
                    <span className="relative block size-7 overflow-hidden rounded-full ring-2 ring-divider group-aria-[current]:ring-accent">
                      <Photo eager small id={photo} />
                    </span>
                  ) : (
                    <Icon size={25} solid={here} />
                  )}
                  {count > 0 && (
                    <span className="absolute -top-1.5 left-4 min-w-[18px] rounded-full bg-accent px-1 text-center text-[11px] leading-[18px] text-white ring-2 ring-surface">
                      {count > 99 ? "99+" : count}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Link
        href="/settings"
        title={t.settings}
        aria-label={t.settings}
        aria-current={path.startsWith("/settings") ? "page" : undefined}
        className={`${link} mt-auto hidden h-13 rounded-2xl hover:bg-canvas aria-[current]:bg-accent-soft md:flex md:justify-center xl:justify-start xl:gap-4 xl:px-3`}
      >
        <span className="grid size-7 place-items-center">
          <Settings size={24} />
        </span>
        <span className="hidden text-[17px] xl:block">{t.settings}</span>
      </Link>
    </nav>
  );
}
function Offline() {
  const { t } = useApp();
  return useOnline() ? null : (
    <p
      aria-live="polite"
      className="sticky top-0 z-40 bg-foreground px-5 py-2.5 text-center text-[15px] text-white"
    >
      {t.offline}
    </p>
  );
}

type Props = {
  profile: Person;
  lang: Language;
  words: Words;
  children: ReactNode;
};
export function Shell(props: Props) {
  return (
    <SWRConfig value={reading}>
      <Frame {...props} />
    </SWRConfig>
  );
}
function Frame({ profile, lang: initial, words, children }: Props) {
  const [me, set] = useState(profile);
  const [{ lang, t }, language] = useState({ lang: initial, t: words });
  const [toast, say] = useState<{ id: number; body: string }>();
  const [leaving, leave] = useState(false);
  const router = useRouter();
  const path = usePathname();
  const { mutate } = useSWRConfig();
  const steps = useRef(-1);
  const bus = useRef<BroadcastChannel | null>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: counts screens opened since the page loaded.
  useEffect(() => {
    steps.current++;
  }, [path]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => say(undefined), 4000);
    return () => clearTimeout(timer);
  }, [toast]);
  const arrive = useEffectEvent(() => {
    const old = fromHash(location.hash);
    if (old) router.replace(old);
  });
  useEffect(() => {
    arrive();
    window.addEventListener("hashchange", arrive);
    // Signing in or out in another tab changes who this one belongs to.
    const restored = (e: PageTransitionEvent) => {
      if (e.persisted) location.reload();
    };
    window.addEventListener("pageshow", restored);
    // Going back is not opening another screen.
    const popped = () => {
      steps.current -= 2;
    };
    window.addEventListener("popstate", popped);
    if (window.BroadcastChannel) {
      bus.current = new BroadcastChannel("simetry-session");
      bus.current.onmessage = () => location.reload();
    }
    return () => {
      window.removeEventListener("hashchange", arrive);
      window.removeEventListener("pageshow", restored);
      window.removeEventListener("popstate", popped);
      bus.current?.close();
    };
  }, []);
  async function signOut() {
    try {
      await api("logout");
    } catch (e) {
      if (!(e instanceof ApiError) || e.status !== 401) throw e;
    }
    sessionStorage.clear();
    bus.current?.postMessage("changed");
    location.replace("/");
  }
  return (
    <App.Provider
      value={{
        me,
        t,
        lang,
        go: (route) => router.push(`/${route}`),
        back: (parent) => {
          if (steps.current > 0) {
            router.back();
          } else router.replace(`/${parent}`);
        },
        update: (next) => set((now) => ({ ...now, ...next })),
        refresh: () => void mutate(() => true),
        toast: (body) => say({ id: Date.now(), body }),
        change: async (next) => {
          // Kept at once, so leaving before the texts arrive does not lose it.
          keepLanguage(next);
          const said = await wordsOf(next).catch(() => null);
          if (!said) {
            keepLanguage(lang);
            return say({ id: Date.now(), body: t.errorNetwork });
          }
          language({ lang: next, t: said });
        },
        logout: () => leave(true),
      }}
    >
      <a
        href="#content"
        className="fixed top-2 left-2 z-50 -translate-y-20 rounded-full bg-foreground px-5 py-3 text-white focus:translate-y-0"
      >
        {t.skipToContent}
      </a>
      <Menu />
      <main
        id="content"
        tabIndex={-1}
        className={`min-h-dvh bg-canvas outline-none md:pl-20 xl:pl-60 ${/^\/chats/.test(path) ? "" : "max-md:pb-[calc(65px+env(safe-area-inset-bottom))]"}`}
      >
        <Offline />
        {children}
      </main>
      <Toast text={toast} />
      {leaving && (
        <Confirm
          title={t.confirmOut}
          action={t.signOut}
          keep={t.cancel}
          danger={false}
          close={() => leave(false)}
          run={signOut}
        />
      )}
    </App.Provider>
  );
}
