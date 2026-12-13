"use client";

import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bell,
  Check,
  CheckCheck,
  ChevronDown,
  Compass,
  GraduationCap,
  Heart,
  HeartHandshake,
  MapPin,
  MessageCircle,
  MoreHorizontal,
  Pencil,
  RotateCcw,
  Send,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import Image from "next/image";
import { type FormEvent, type PointerEvent, useRef, useState } from "react";
import {
  currentUser,
  type SeedMessage,
  type SeedProfile,
  seedLikes,
  seedMatchIds,
  seedMessages,
  seedProfiles,
} from "@/app/_components/seed-data";

type AppTab = "discover" | "likes" | "chats" | "profile";

const campusOptions = [
  "Universitas Indonesia",
  "BINUS University",
  "Universitas Negeri Jakarta",
];

function getProfile(id: string) {
  return seedProfiles.find((profile) => profile.id === id) ?? seedProfiles[0];
}

function ProfilePhoto({
  profile,
  className = "",
  sizes,
}: {
  profile: Pick<SeedProfile, "name" | "image">;
  className?: string;
  sizes?: string;
}) {
  return (
    <Image
      alt={`Foto ${profile.name}`}
      className={className}
      fill
      sizes={sizes ?? "(max-width: 768px) 100vw, 420px"}
      src={profile.image}
    />
  );
}

function PhotoAvatar({
  profile,
  size = "size-12",
  ring = false,
}: {
  profile: Pick<SeedProfile, "name" | "image">;
  size?: string;
  ring?: boolean;
}) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-[#f0dce6] ${size} ${ring ? "ring-2 ring-[#7e2253] ring-offset-2 ring-offset-white" : ""}`}
    >
      <ProfilePhoto profile={profile} sizes="64px" />
    </div>
  );
}

function MobileAppFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-dvh w-full justify-center bg-[#f3e9ef] text-[#2f192b] lg:items-center lg:px-10">
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="absolute -left-28 top-[12%] size-[400px] rounded-full bg-[#e5c9d8]/45 blur-[90px]" />
        <div className="absolute bottom-[4%] right-[7%] size-[330px] rounded-full bg-[#e9d8e7]/55 blur-[90px]" />
      </div>
      <aside className="relative z-10 hidden w-[290px] flex-col justify-center lg:flex xl:w-[330px]">
        <div className="mb-8 flex items-center gap-3 text-[#7e2253]">
          <span className="grid size-11 place-items-center rounded-[15px] bg-[#7e2253] text-white">
            <Heart className="size-[21px] fill-current" strokeWidth={1.8} />
          </span>
          <span className="text-[25px] font-semibold tracking-[-0.06em]">
            simetry
          </span>
        </div>
        <h1 className="max-w-[300px] text-[38px] font-semibold leading-[1.08] tracking-[-0.055em] text-[#3d1734]">
          Kenalan yang terasa dekat.
        </h1>
        <p className="mt-5 max-w-[285px] text-[15px] leading-7 text-[#745369]">
          Temukan orang satu kampus, mulai dari hal yang memang kalian suka.
        </p>
        <div className="mt-10 flex items-center gap-3 rounded-[20px] border border-[#ead7e2] bg-white/75 p-4 shadow-[0_12px_36px_rgba(84,30,63,0.04)]">
          <span className="grid size-10 shrink-0 place-items-center rounded-[14px] bg-[#f7e6ef] text-[#7e2253]">
            <GraduationCap className="size-[19px]" />
          </span>
          <div>
            <p className="text-[13px] font-semibold">Komunitas kampus</p>
            <p className="mt-1 text-[11px] leading-4 text-[#806778]">
              Profil contoh untuk preview aplikasi
            </p>
          </div>
          <span className="ml-auto rounded-full bg-[#edf5ef] px-2.5 py-1 text-[10px] font-semibold text-[#34704d]">
            Aktif
          </span>
        </div>
        <p className="mt-5 text-[11px] leading-5 text-[#987f90]">
          Foto profil adalah foto stok. Nama, minat, dan percakapan memakai data
          seed.
        </p>
      </aside>
      <div className="relative z-10 flex min-h-dvh w-full max-w-[450px] flex-col overflow-hidden bg-[#fffafc] shadow-[0_28px_100px_rgba(84,30,63,0.17)] lg:my-9 lg:h-[min(900px,calc(100dvh-72px))] lg:max-h-[900px] lg:rounded-[32px] lg:border lg:border-white/80">
        {children}
      </div>
      <aside className="relative z-10 hidden w-[290px] flex-col justify-end pb-16 lg:flex xl:w-[330px]">
        <div className="rounded-[22px] border border-[#ead7e2] bg-white/75 p-5">
          <div className="flex items-center gap-2 text-[#7e2253]">
            <Sparkles className="size-4" />
            <span className="text-[12px] font-semibold">
              Lebih dari sekadar swipe
            </span>
          </div>
          <p className="mt-3 text-[14px] leading-6 text-[#604354]">
            Lihat minat yang sama, kirim like, dan lanjutkan obrolan saat kalian
            match.
          </p>
          <div className="mt-5 flex gap-2">
            {["Temukan", "Suka", "Ngobrol"].map((item) => (
              <span
                className="rounded-full bg-[#f7e6ef] px-3 py-1.5 text-[10px] font-medium text-[#7e2253]"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

function AppHeader({
  campus,
  onCampus,
  onFilters,
}: {
  campus: string;
  onCampus: () => void;
  onFilters: () => void;
}) {
  const campusLabel =
    campus === "Universitas Indonesia"
      ? "UI · Depok"
      : campus === "BINUS University"
        ? "BINUS · Jakarta"
        : "UNJ · Jakarta";
  return (
    <header className="flex h-[66px] shrink-0 items-center justify-between border-b border-[#f1e4eb] px-5 lg:px-6">
      <div className="flex items-center gap-2.5">
        <span className="grid size-9 place-items-center rounded-[13px] bg-[#7e2253] text-white">
          <Heart className="size-[17px] fill-current" strokeWidth={1.8} />
        </span>
        <span className="text-[21px] font-semibold tracking-[-0.06em] text-[#3d1734]">
          simetry
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          aria-label="Pilih kampus"
          className="flex h-10 max-w-[175px] items-center gap-1.5 rounded-full bg-[#f8edf2] px-3 text-[11px] font-medium text-[#604354] transition hover:bg-[#f1dce7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ad2063]"
          onClick={onCampus}
          type="button"
        >
          <MapPin className="size-[14px] shrink-0 text-[#8b285d]" />
          <span className="truncate">{campusLabel}</span>
          <ChevronDown className="size-3 shrink-0" />
        </button>
        <button
          aria-label="Buka filter"
          className="grid size-10 place-items-center rounded-full border border-[#ead7e2] bg-white text-[#4c2e42] transition hover:bg-[#fff1f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ad2063]"
          onClick={onFilters}
          type="button"
        >
          <SlidersHorizontal className="size-[17px]" />
        </button>
      </div>
    </header>
  );
}

function BottomNavigation({
  activeTab,
  onChange,
  likeCount,
}: {
  activeTab: AppTab;
  onChange: (tab: AppTab) => void;
  likeCount: number;
}) {
  const items: { id: AppTab; label: string; icon: typeof Compass }[] = [
    { id: "discover", label: "Temukan", icon: Compass },
    { id: "likes", label: "Suka", icon: Heart },
    { id: "chats", label: "Obrolan", icon: MessageCircle },
    { id: "profile", label: "Profil", icon: UserRound },
  ];

  return (
    <nav className="z-20 grid h-[76px] shrink-0 grid-cols-4 border-t border-[#f0e2e9] bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:h-[72px]">
      {items.map(({ id, label, icon: Icon }) => {
        const selected = activeTab === id;
        return (
          <button
            aria-current={selected ? "page" : undefined}
            className={`relative flex flex-col items-center justify-center gap-1.5 text-[10px] font-medium transition focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#ad2063] ${selected ? "text-[#7e2253]" : "text-[#957c8c] hover:text-[#604354]"}`}
            key={id}
            onClick={() => onChange(id)}
            type="button"
          >
            <span className="relative">
              <Icon
                className={`size-[20px] ${selected && id === "likes" ? "fill-[#f3dce7]" : ""}`}
                strokeWidth={selected ? 2.2 : 1.8}
              />
              {id === "likes" && likeCount > 0 ? (
                <span className="absolute -right-2 -top-1 grid size-4 place-items-center rounded-full bg-[#ba3a72] text-[8px] font-semibold text-white">
                  {likeCount}
                </span>
              ) : null}
            </span>
            <span>{label}</span>
            {selected ? (
              <span className="absolute bottom-1 h-0.5 w-5 rounded-full bg-[#7e2253]" />
            ) : null}
          </button>
        );
      })}
    </nav>
  );
}

function DiscoverScreen({
  profile,
  remaining,
  onPass,
  onLike,
  onSuperLike,
  onUndo,
  onDetails,
  onFilters,
}: {
  profile: SeedProfile | null;
  remaining: number;
  onPass: () => void;
  onLike: () => void;
  onSuperLike: () => void;
  onUndo: () => void;
  onDetails: (id: string) => void;
  onFilters: () => void;
}) {
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    startX.current = event.clientX;
    dragged.current = false;
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    if (startX.current === null) return;
    const delta = event.clientX - startX.current;
    if (Math.abs(delta) > 70) {
      dragged.current = true;
      if (delta < 0) onPass();
      else onLike();
    }
    startX.current = null;
  }

  return (
    <section className="flex min-h-0 flex-1 flex-col px-5 pb-3 pt-4 lg:px-6">
      <div className="mb-3 flex shrink-0 items-end justify-between">
        <div>
          <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.045em] text-[#3d1734]">
            Kenalan dekat kampus
          </h1>
          <p className="mt-1 text-[12px] leading-5 text-[#806778]">
            Mulai dari hal yang kalian suka bersama.
          </p>
        </div>
        <button
          aria-label="Atur preferensi"
          className="mb-0.5 grid size-9 place-items-center rounded-full bg-white text-[#7e2253] shadow-[0_2px_8px_rgba(84,30,63,0.08)] focus-visible:outline-2 focus-visible:outline-[#ad2063]"
          onClick={onFilters}
          type="button"
        >
          <Settings2 className="size-[17px]" />
        </button>
      </div>
      {profile ? (
        <>
          <article
            className="relative mx-auto h-[min(53svh,560px)] min-h-[350px] max-h-[560px] w-full max-w-[390px] touch-pan-y select-none overflow-hidden rounded-[26px] bg-[#e9d8e1] shadow-[0_14px_36px_rgba(73,30,54,0.15)]"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              startX.current = null;
            }}
          >
            <button
              aria-label={`Lihat profil ${profile.name}`}
              className="absolute inset-0 z-0 cursor-pointer"
              onClick={() => {
                if (!dragged.current) onDetails(profile.id);
                dragged.current = false;
              }}
              type="button"
            >
              <ProfilePhoto
                className="object-cover object-center"
                profile={profile}
              />
            </button>
            <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/25 via-transparent via-35% to-black/80" />
            <div className="pointer-events-none absolute inset-x-4 top-4 z-[2] flex gap-1.5">
              <span className="h-1 flex-1 rounded-full bg-white/95" />
              <span className="h-1 flex-1 rounded-full bg-white/40" />
              <span className="h-1 flex-1 rounded-full bg-white/40" />
            </div>
            <div className="absolute inset-x-4 top-[30px] z-[2] flex items-center justify-between">
              <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1.5 text-[10px] font-semibold text-[#57203f] backdrop-blur-sm">
                <Sparkles className="size-3" />
                {profile.sharedInterests.length} minat sama
              </span>
              {profile.online ? (
                <span className="flex items-center gap-1.5 rounded-full bg-[#173c2d]/65 px-2.5 py-1.5 text-[10px] font-medium text-white backdrop-blur-sm">
                  <span className="size-1.5 rounded-full bg-[#80dda4]" />
                  Aktif sekarang
                </span>
              ) : null}
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] p-5 text-white">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-white/85">
                <GraduationCap className="size-[15px]" />
                <span>{profile.university}</span>
                <BadgeCheck className="size-[14px] fill-[#f8dce8] text-[#7e2253]" />
              </div>
              <div className="flex items-end justify-between gap-3">
                <div>
                  <h2 className="text-[30px] font-semibold leading-none tracking-[-0.045em]">
                    {profile.name}, {profile.age}
                  </h2>
                  <p className="mt-2 text-[12px] leading-5 text-white/85">
                    {profile.major}{" "}
                    <span className="mx-1 text-white/45">·</span>{" "}
                    {profile.distance}
                  </p>
                </div>
                <button
                  aria-label={`Lihat lebih banyak tentang ${profile.name}`}
                  className="pointer-events-auto grid size-10 shrink-0 place-items-center rounded-full border border-white/60 bg-white/20 text-white backdrop-blur-md transition hover:bg-white/35 focus-visible:outline-2 focus-visible:outline-white"
                  onClick={() => onDetails(profile.id)}
                  type="button"
                >
                  <ArrowRight className="size-[18px]" />
                </button>
              </div>
              <p className="mt-3 line-clamp-2 max-w-[330px] text-[12px] leading-[1.55] text-white/90">
                {profile.bio}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {profile.sharedInterests.slice(0, 2).map((interest) => (
                  <span
                    className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-medium backdrop-blur-sm"
                    key={interest}
                  >
                    Sama-sama suka {interest.toLowerCase()}
                  </span>
                ))}
              </div>
            </div>
          </article>
          <div className="mx-auto flex h-[75px] w-full max-w-[350px] shrink-0 items-center justify-between px-3">
            <button
              aria-label="Kembali ke profil sebelumnya"
              className="grid size-10 place-items-center rounded-full border border-[#ead7e2] bg-white text-[#9a7188] transition hover:-translate-y-0.5 hover:border-[#c18aa7] focus-visible:outline-2 focus-visible:outline-[#ad2063]"
              onClick={onUndo}
              type="button"
            >
              <RotateCcw className="size-[17px]" />
            </button>
            <button
              aria-label={`Lewati ${profile.name}`}
              className="grid size-[54px] place-items-center rounded-full border border-[#ead7e2] bg-white text-[#7c6071] shadow-[0_5px_14px_rgba(84,30,63,0.06)] transition hover:-translate-y-1 hover:text-[#9a3f62] focus-visible:outline-2 focus-visible:outline-[#ad2063]"
              onClick={onPass}
              type="button"
            >
              <X className="size-[25px]" strokeWidth={1.8} />
            </button>
            <button
              aria-label={`Super like ${profile.name}`}
              className="grid size-10 place-items-center rounded-full bg-[#f6eaf1] text-[#b64076] transition hover:-translate-y-0.5 hover:bg-[#f0d8e4] focus-visible:outline-2 focus-visible:outline-[#ad2063]"
              onClick={onSuperLike}
              type="button"
            >
              <Sparkles className="size-[18px]" />
            </button>
            <button
              aria-label={`Suka ${profile.name}`}
              className="grid size-[58px] place-items-center rounded-full bg-[#7e2253] text-white shadow-[0_8px_18px_rgba(126,34,83,0.22)] transition hover:-translate-y-1 hover:bg-[#641c48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ad2063]"
              onClick={onLike}
              type="button"
            >
              <Heart className="size-[25px] fill-current" strokeWidth={1.7} />
            </button>
          </div>
          <p className="pb-1 text-center text-[10px] text-[#a58c9b]">
            Geser foto untuk lewat atau memberi like · {remaining} profil
          </p>
        </>
      ) : (
        <div className="my-auto flex flex-col items-center px-7 pb-16 text-center">
          <span className="grid size-16 place-items-center rounded-[22px] bg-[#f7e6ef] text-[#7e2253]">
            <HeartHandshake className="size-8" />
          </span>
          <h2 className="mt-5 text-[23px] font-semibold tracking-[-0.04em] text-[#3d1734]">
            Kamu sudah lihat semuanya
          </h2>
          <p className="mt-2 max-w-[270px] text-[13px] leading-6 text-[#806778]">
            Coba ubah jarak atau kampus di preferensi untuk melihat profil lain.
          </p>
          <button
            className="mt-5 rounded-full bg-[#7e2253] px-5 py-3 text-[12px] font-semibold text-white"
            onClick={onFilters}
            type="button"
          >
            Ubah preferensi
          </button>
        </div>
      )}
    </section>
  );
}

function LikesScreen({
  likes,
  onLikeBack,
  onView,
}: {
  likes: string[];
  onLikeBack: (id: string) => void;
  onView: (id: string) => void;
}) {
  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-5 pt-5 lg:px-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[23px] font-semibold tracking-[-0.05em] text-[#3d1734]">
            Mereka suka kamu
          </h1>
          <p className="mt-1 text-[12px] text-[#806778]">
            Mulai obrolan dengan satu like balik.
          </p>
        </div>
        <span className="rounded-full bg-[#f6e6ee] px-3 py-1.5 text-[10px] font-semibold text-[#7e2253]">
          {likes.length} baru
        </span>
      </div>
      {likes.length ? (
        <>
          <div className="mt-5 grid grid-cols-3 gap-2.5">
            {likes.map((id) => {
              const profile = getProfile(id);
              return (
                <button
                  className="group text-left"
                  key={id}
                  onClick={() => onView(id)}
                  type="button"
                >
                  <div className="relative aspect-[0.78] overflow-hidden rounded-[18px] bg-[#f0dce6]">
                    <ProfilePhoto
                      className="object-cover transition duration-300 group-hover:scale-[1.04]"
                      profile={profile}
                      sizes="120px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 text-[12px] font-semibold text-white">
                      {profile.name}
                    </span>
                  </div>
                  <span className="mt-2 block text-[10px] leading-4 text-[#806778]">
                    {profile.university}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="mt-7 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#eedfe7]" />
            <span className="text-[10px] font-medium text-[#a58c9b]">
              Kenalan baru
            </span>
            <span className="h-px flex-1 bg-[#eedfe7]" />
          </div>
          <div className="mt-3 space-y-2">
            {likes.map((id) => {
              const profile = getProfile(id);
              return (
                <div
                  className="flex items-center gap-3 rounded-[19px] border border-[#f0e2e9] bg-white p-3"
                  key={id}
                >
                  <button
                    aria-label={`Lihat profil ${profile.name}`}
                    className="relative"
                    onClick={() => onView(id)}
                    type="button"
                  >
                    <PhotoAvatar profile={profile} size="size-[54px]" />
                  </button>
                  <button
                    className="min-w-0 flex-1 text-left"
                    onClick={() => onView(id)}
                    type="button"
                  >
                    <span className="block truncate text-[13px] font-semibold text-[#3d1734]">
                      {profile.name}, {profile.age}
                    </span>
                    <span className="mt-1 block truncate text-[10px] text-[#806778]">
                      {profile.sharedInterests.join(" · ")}
                    </span>
                  </button>
                  <button
                    aria-label={`Like balik ${profile.name}`}
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-[#7e2253] text-white transition hover:bg-[#641c48] focus-visible:outline-2 focus-visible:outline-[#ad2063]"
                    onClick={() => onLikeBack(id)}
                    type="button"
                  >
                    <Heart className="size-[17px] fill-current" />
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="my-auto flex flex-col items-center pb-10 text-center">
          <span className="grid size-16 place-items-center rounded-[22px] bg-[#f7e6ef] text-[#7e2253]">
            <Heart className="size-7" />
          </span>
          <h2 className="mt-5 text-[20px] font-semibold text-[#3d1734]">
            Belum ada like baru
          </h2>
          <p className="mt-2 max-w-[250px] text-[12px] leading-5 text-[#806778]">
            Saat ada orang yang menyukai profilmu, mereka akan muncul di sini.
          </p>
        </div>
      )}
    </section>
  );
}

function ChatsScreen({
  matchIds,
  messages,
  onOpenChat,
}: {
  matchIds: string[];
  messages: Record<string, SeedMessage[]>;
  onOpenChat: (id: string) => void;
}) {
  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-5 pt-5 lg:px-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[23px] font-semibold tracking-[-0.05em] text-[#3d1734]">
            Obrolan
          </h1>
          <p className="mt-1 text-[12px] text-[#806778]">
            Lanjutkan cerita dari sini.
          </p>
        </div>
        <button
          aria-label="Notifikasi obrolan"
          className="grid size-10 place-items-center rounded-full border border-[#ead7e2] bg-white text-[#7e2253]"
          type="button"
        >
          <Bell className="size-[17px]" />
        </button>
      </div>
      <div className="mt-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[12px] font-semibold text-[#4c2e42]">
            Match baru
          </h2>
          <span className="text-[10px] text-[#9b8291]">
            {matchIds.length} orang
          </span>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {matchIds.map((id) => {
            const profile = getProfile(id);
            return (
              <button
                className="flex w-[62px] shrink-0 flex-col items-center gap-2"
                key={id}
                onClick={() => onOpenChat(id)}
                type="button"
              >
                <span className="relative">
                  <PhotoAvatar profile={profile} ring size="size-[56px]" />
                  {profile.online ? (
                    <span className="absolute bottom-0 right-0 size-3 rounded-full border-2 border-white bg-[#5bb87b]" />
                  ) : null}
                </span>
                <span className="max-w-full truncate text-[10px] text-[#604354]">
                  {profile.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="h-px flex-1 bg-[#eedfe7]" />
        <span className="text-[10px] font-medium text-[#a58c9b]">
          Semua pesan
        </span>
        <span className="h-px flex-1 bg-[#eedfe7]" />
      </div>
      <div className="mt-2">
        {matchIds.map((id) => {
          const profile = getProfile(id);
          const lastMessage = messages[id]?.at(-1);
          return (
            <button
              className="flex w-full items-center gap-3 border-b border-[#f1e7ec] py-3.5 text-left transition hover:bg-[#fff5f8] focus-visible:outline-2 focus-visible:outline-[#ad2063]"
              key={id}
              onClick={() => onOpenChat(id)}
              type="button"
            >
              <PhotoAvatar profile={profile} size="size-[52px]" />
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-3">
                  <span className="truncate text-[13px] font-semibold text-[#3d1734]">
                    {profile.name}
                  </span>
                  <span className="shrink-0 text-[9px] text-[#a58c9b]">
                    {lastMessage?.time ?? "Baru"}
                  </span>
                </span>
                <span className="mt-1 block truncate text-[11px] text-[#806778]">
                  {lastMessage?.text ?? "Kalian match! Mulai obrolan."}
                </span>
              </span>
              {id === "nadia" ? (
                <span className="size-2 shrink-0 rounded-full bg-[#ba3a72]" />
              ) : null}
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex items-start gap-2.5 rounded-[16px] bg-[#f8edf2] p-3.5 text-[#745369]">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#7e2253]" />
        <p className="text-[10px] leading-4">
          Jaga obrolan tetap nyaman. Bagikan data pribadi hanya saat kamu siap.
        </p>
      </div>
    </section>
  );
}

function ChatThread({
  profile,
  messages,
  draft,
  onDraft,
  onBack,
  onSend,
}: {
  profile: SeedProfile;
  messages: SeedMessage[];
  draft: string;
  onDraft: (value: string) => void;
  onBack: () => void;
  onSend: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <section className="flex min-h-0 flex-1 flex-col">
      <header className="flex h-[62px] shrink-0 items-center gap-3 border-b border-[#f0e2e9] px-4">
        <button
          aria-label="Kembali ke obrolan"
          className="grid size-9 place-items-center rounded-full text-[#604354] hover:bg-[#f8edf2]"
          onClick={onBack}
          type="button"
        >
          <ArrowLeft className="size-[18px]" />
        </button>
        <PhotoAvatar profile={profile} size="size-9" />
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] font-semibold text-[#3d1734]">
            {profile.name}
          </span>
          <span className="mt-0.5 block text-[10px] text-[#806778]">
            {profile.online ? "Aktif sekarang" : "Match kampus"}
          </span>
        </span>
        <button
          aria-label="Opsi obrolan"
          className="grid size-9 place-items-center rounded-full text-[#806778] hover:bg-[#f8edf2]"
          type="button"
        >
          <MoreHorizontal className="size-[19px]" />
        </button>
      </header>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-5">
        <div className="mx-auto mb-5 flex max-w-[290px] flex-col items-center text-center">
          <PhotoAvatar profile={profile} size="size-[76px]" />
          <h1 className="mt-3 text-[18px] font-semibold tracking-[-0.035em] text-[#3d1734]">
            Kamu dan {profile.name} match!
          </h1>
          <p className="mt-1 text-[10px] leading-4 text-[#806778]">
            Sama-sama suka {profile.sharedInterests.join(" dan ").toLowerCase()}{" "}
            · {profile.university}
          </p>
          <span className="mt-3 rounded-full bg-[#f8edf2] px-3 py-1.5 text-[9px] font-medium text-[#7e2253]">
            Mulai dari kesamaan kalian
          </span>
        </div>
        <div className="mt-auto space-y-3">
          <div className="text-center text-[9px] text-[#a58c9b]">Hari ini</div>
          {messages.map((message, index) => (
            <div
              className={`flex ${message.from === "you" ? "justify-end" : "justify-start"}`}
              key={`${message.time}-${index}`}
            >
              {message.from === "them" ? (
                <div className="mr-2 mt-auto relative size-7 shrink-0 overflow-hidden rounded-full">
                  <ProfilePhoto profile={profile} sizes="36px" />
                </div>
              ) : null}
              <div
                className={`max-w-[78%] rounded-[18px] px-3.5 py-2.5 ${message.from === "you" ? "rounded-br-[5px] bg-[#7e2253] text-white" : "rounded-bl-[5px] bg-[#f5eaf0] text-[#3d1734]"}`}
              >
                <p className="text-[12px] leading-[1.55]">{message.text}</p>
                <span
                  className={`mt-1 flex items-center justify-end gap-1 text-[9px] ${message.from === "you" ? "text-white/70" : "text-[#a58c9b]"}`}
                >
                  {message.time}
                  {message.from === "you" ? (
                    <CheckCheck className="size-3" />
                  ) : null}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <form
        className="flex shrink-0 items-center gap-2 border-t border-[#f0e2e9] bg-white px-4 py-3 pb-[calc(12px+env(safe-area-inset-bottom))]"
        onSubmit={onSend}
      >
        <input
          aria-label="Tulis pesan"
          className="h-11 min-w-0 flex-1 rounded-full bg-[#f7edf2] px-4 text-[12px] text-[#3d1734] outline-none placeholder:text-[#a58c9b] focus-visible:ring-2 focus-visible:ring-[#ad2063]"
          onChange={(event) => onDraft(event.target.value)}
          placeholder="Tulis pesan…"
          value={draft}
        />
        <button
          aria-label="Kirim pesan"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-[#7e2253] text-white transition hover:bg-[#641c48] disabled:cursor-not-allowed disabled:opacity-40"
          disabled={!draft.trim()}
          type="submit"
        >
          <Send className="size-[17px]" />
        </button>
      </form>
    </section>
  );
}

function ProfileScreen({
  name,
  bio,
  onEdit,
  onSettings,
}: {
  name: string;
  bio: string;
  onEdit: () => void;
  onSettings: () => void;
}) {
  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pb-6 pt-5 lg:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[23px] font-semibold tracking-[-0.05em] text-[#3d1734]">
            Profilku
          </h1>
          <p className="mt-1 text-[12px] text-[#806778]">
            Tunjukkan hal yang membuatmu jadi kamu.
          </p>
        </div>
        <button
          aria-label="Pengaturan profil"
          className="grid size-10 place-items-center rounded-full border border-[#ead7e2] bg-white text-[#604354]"
          onClick={onSettings}
          type="button"
        >
          <MoreHorizontal className="size-[19px]" />
        </button>
      </div>
      <div className="mt-5 overflow-hidden rounded-[24px] bg-white shadow-[0_8px_24px_rgba(84,30,63,0.08)]">
        <div className="relative h-[290px] overflow-hidden bg-[#e8d7e1]">
          <ProfilePhoto
            className="object-cover object-center"
            profile={{ name: currentUser.name, image: currentUser.image }}
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-14 text-white">
            <span className="flex items-center gap-1 text-[10px] text-white/85">
              <GraduationCap className="size-3.5" />
              {currentUser.university}
            </span>
            <h2 className="mt-1.5 text-[27px] font-semibold tracking-[-0.05em]">
              {name}, {currentUser.age}
            </h2>
          </div>
          <button
            className="absolute right-3 top-3 flex h-9 items-center gap-1.5 rounded-full bg-white/90 px-3 text-[10px] font-semibold text-[#7e2253] shadow-sm"
            onClick={onEdit}
            type="button"
          >
            <Pencil className="size-3" /> Edit profil
          </button>
          <span className="absolute bottom-4 right-4 rounded-full bg-white/20 px-2.5 py-1 text-[9px] font-medium text-white backdrop-blur">
            1 / 6 foto
          </span>
        </div>
        <div className="p-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#3d1734]">
              Profil lengkap
            </span>
            <span className="text-[10px] font-semibold text-[#7e2253]">
              80%
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#f2e4eb]">
            <span className="block h-full w-4/5 rounded-full bg-[#ba3a72]" />
          </div>
          <p className="mt-2.5 text-[10px] leading-4 text-[#806778]">
            Tambah satu foto lagi supaya orang bisa melihat lebih banyak sisi
            dirimu.
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {currentUser.interests.map((interest) => (
              <span
                className="rounded-full bg-[#f7eaf0] px-2.5 py-1.5 text-[10px] text-[#6e425c]"
                key={interest}
              >
                {interest}
              </span>
            ))}
          </div>
          <p className="mt-4 text-[12px] leading-[1.65] text-[#604354]">
            {bio}
          </p>
        </div>
      </div>
      <button
        className="mt-4 flex items-center gap-3 rounded-[18px] border border-[#ead7e2] bg-white p-4 text-left"
        onClick={onEdit}
        type="button"
      >
        <span className="grid size-10 place-items-center rounded-[13px] bg-[#f7e6ef] text-[#7e2253]">
          <Sparkles className="size-[17px]" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[12px] font-semibold text-[#3d1734]">
            Prompt profil
          </span>
          <span className="mt-1 block text-[10px] text-[#806778]">
            Bantu orang memulai obrolan
          </span>
        </span>
        <ArrowRight className="size-4 text-[#96788a]" />
      </button>
      <div className="mt-4 flex items-center gap-2 rounded-[16px] bg-[#edf5ef] p-3.5 text-[#426a50]">
        <ShieldCheck className="size-[17px] shrink-0" />
        <p className="text-[10px] leading-4">
          Profil kampusmu terverifikasi. Informasi kontak tetap privat.
        </p>
      </div>
    </section>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#281422]/45 p-0 backdrop-blur-[2px] lg:items-center lg:p-6">
      <section
        aria-label={title}
        aria-modal="true"
        className="max-h-[88dvh] w-full max-w-[450px] overflow-y-auto rounded-t-[26px] bg-[#fffafc] px-5 pb-[calc(22px+env(safe-area-inset-bottom))] pt-4 shadow-[0_18px_55px_rgba(35,15,29,0.25)] lg:rounded-[26px]"
        role="dialog"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#e7d4df] lg:hidden" />
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[18px] font-semibold tracking-[-0.04em] text-[#3d1734]">
            {title}
          </h2>
          <button
            aria-label="Tutup"
            className="grid size-9 place-items-center rounded-full bg-[#f7eaf0] text-[#604354]"
            onClick={onClose}
            type="button"
          >
            <X className="size-[17px]" />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

export function MobileDatingApp() {
  const [activeTab, setActiveTab] = useState<AppTab>("discover");
  const [profileIndex, setProfileIndex] = useState(0);
  const [likes, setLikes] = useState(seedLikes);
  const [matchIds, setMatchIds] = useState(seedMatchIds);
  const [messages, setMessages] =
    useState<Record<string, SeedMessage[]>>(seedMessages);
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(
    null,
  );
  const [filterOpen, setFilterOpen] = useState(false);
  const [campusOpen, setCampusOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [matchNoticeId, setMatchNoticeId] = useState<string | null>(null);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [campus, setCampus] = useState(campusOptions[0]);
  const [distance, setDistance] = useState(25);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Kopi",
    "Film indie",
  ]);
  const [profileName, setProfileName] = useState(currentUser.name);
  const [profileBio, setProfileBio] = useState(currentUser.bio);
  const [profilePaused, setProfilePaused] = useState(false);
  const [toast, setToast] = useState("");

  const filteredProfiles = seedProfiles.filter((profile) => {
    const sharesInterest =
      selectedInterests.length === 0 ||
      profile.interests.some((interest) =>
        selectedInterests.includes(interest),
      );
    return (
      profile.university === campus &&
      profile.distanceKm <= distance &&
      sharesInterest
    );
  });
  const currentProfile =
    profileIndex < filteredProfiles.length
      ? filteredProfiles[profileIndex]
      : null;
  const selectedProfile = selectedProfileId
    ? getProfile(selectedProfileId)
    : null;
  const activeChatProfile = activeChatId ? getProfile(activeChatId) : null;

  function advanceProfile() {
    setProfileIndex((index) => index + 1);
  }

  function handlePass() {
    advanceProfile();
  }

  function handleLike(profile = currentProfile, superLike = false) {
    if (!profile) return;
    if (likes.includes(profile.id)) {
      setLikes((current) => current.filter((id) => id !== profile.id));
      setMatchIds((current) =>
        current.includes(profile.id) ? current : [profile.id, ...current],
      );
      setMessages((current) => ({
        ...current,
        [profile.id]: current[profile.id] ?? [],
      }));
      setMatchNoticeId(profile.id);
    } else {
      setToast(
        superLike
          ? `Super like terkirim ke ${profile.name}`
          : `Like terkirim ke ${profile.name}`,
      );
      window.setTimeout(() => setToast(""), 2200);
    }
    if (profile === currentProfile) advanceProfile();
  }

  function handleLikeBack(id: string) {
    setLikes((current) => current.filter((likeId) => likeId !== id));
    setMatchIds((current) =>
      current.includes(id) ? current : [id, ...current],
    );
    setMessages((current) => ({ ...current, [id]: current[id] ?? [] }));
    setMatchNoticeId(id);
  }

  function handleUndo() {
    setProfileIndex((index) => Math.max(index - 1, 0));
  }

  function toggleInterest(interest: string) {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest],
    );
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !activeChatId) return;
    const now = new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMessages((current) => ({
      ...current,
      [activeChatId]: [
        ...(current[activeChatId] ?? []),
        { from: "you", text, time: now },
      ],
    }));
    setDraft("");
  }

  return (
    <MobileAppFrame>
      <AppHeader
        campus={campus}
        onCampus={() => setCampusOpen(true)}
        onFilters={() => setFilterOpen(true)}
      />
      {activeChatProfile ? (
        <ChatThread
          draft={draft}
          messages={messages[activeChatProfile.id] ?? []}
          onBack={() => setActiveChatId(null)}
          onDraft={setDraft}
          onSend={sendMessage}
          profile={activeChatProfile}
        />
      ) : activeTab === "discover" ? (
        <DiscoverScreen
          onDetails={setSelectedProfileId}
          onFilters={() => setFilterOpen(true)}
          onLike={() => handleLike()}
          onPass={handlePass}
          onSuperLike={() => handleLike(currentProfile, true)}
          onUndo={handleUndo}
          profile={currentProfile}
          remaining={Math.max(filteredProfiles.length - profileIndex, 0)}
        />
      ) : activeTab === "likes" ? (
        <LikesScreen
          likes={likes}
          onLikeBack={handleLikeBack}
          onView={setSelectedProfileId}
        />
      ) : activeTab === "chats" ? (
        <ChatsScreen
          matchIds={matchIds}
          messages={messages}
          onOpenChat={setActiveChatId}
        />
      ) : (
        <ProfileScreen
          bio={profileBio}
          name={profileName}
          onEdit={() => setEditOpen(true)}
          onSettings={() => setSettingsOpen(true)}
        />
      )}
      {!activeChatProfile ? (
        <BottomNavigation
          activeTab={activeTab}
          likeCount={likes.length}
          onChange={setActiveTab}
        />
      ) : null}

      {selectedProfile ? (
        <Modal
          onClose={() => setSelectedProfileId(null)}
          title={`${selectedProfile.name}, ${selectedProfile.age}`}
        >
          <div className="relative mb-4 h-[310px] overflow-hidden rounded-[19px] bg-[#ead8e2]">
            <ProfilePhoto
              className="object-cover object-center"
              profile={selectedProfile}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-4 pt-16 text-white">
              <span className="flex items-center gap-1.5 text-[11px]">
                <GraduationCap className="size-4" />
                {selectedProfile.university}
              </span>
              <p className="mt-1 text-[11px] text-white/85">
                {selectedProfile.major} · {selectedProfile.distance}
              </p>
            </div>
          </div>
          <p className="text-[12px] leading-[1.7] text-[#604354]">
            {selectedProfile.bio}
          </p>
          <div className="mt-4 rounded-[17px] bg-[#f8edf2] p-4">
            <span className="text-[10px] font-semibold text-[#8c5b76]">
              {selectedProfile.prompt}
            </span>
            <p className="mt-1.5 text-[13px] font-medium leading-5 text-[#3d1734]">
              “{selectedProfile.answer}”
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedProfile.interests.map((interest) => (
              <span
                className={`rounded-full px-3 py-1.5 text-[10px] ${selectedProfile.sharedInterests.includes(interest) ? "bg-[#f2dbe7] font-semibold text-[#7e2253]" : "bg-[#f6edf2] text-[#745369]"}`}
                key={interest}
              >
                {interest}
              </span>
            ))}
          </div>
          <button
            className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#7e2253] text-[12px] font-semibold text-white transition hover:bg-[#641c48]"
            onClick={() => handleLike(selectedProfile)}
            type="button"
          >
            <Heart className="size-4 fill-current" /> Kirim like
          </button>
        </Modal>
      ) : null}

      {filterOpen ? (
        <Modal onClose={() => setFilterOpen(false)} title="Preferensi temukan">
          <div className="space-y-5">
            <div>
              <label
                className="mb-2 block text-[11px] font-semibold text-[#4c2e42]"
                htmlFor="distance-range"
              >
                Jarak maksimal · {distance} km
              </label>
              <input
                className="w-full accent-[#7e2253]"
                id="distance-range"
                max="50"
                min="2"
                onChange={(event) => setDistance(Number(event.target.value))}
                type="range"
                value={distance}
              />
              <div className="mt-1 flex justify-between text-[9px] text-[#9b8291]">
                <span>2 km</span>
                <span>50 km</span>
              </div>
            </div>
            <div>
              <span className="mb-2 block text-[11px] font-semibold text-[#4c2e42]">
                Kampus yang ingin kamu temukan
              </span>
              <div className="space-y-2">
                {campusOptions.map((option) => (
                  <button
                    className={`flex w-full items-center justify-between rounded-[14px] border px-3.5 py-3 text-left text-[11px] ${campus === option ? "border-[#c77e9f] bg-[#fcf0f5] text-[#7e2253]" : "border-[#eee0e8] bg-white text-[#604354]"}`}
                    key={option}
                    onClick={() => {
                      setCampus(option);
                      setProfileIndex(0);
                    }}
                    type="button"
                  >
                    {option}
                    {campus === option ? <Check className="size-4" /> : null}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="mb-2 block text-[11px] font-semibold text-[#4c2e42]">
                Minat yang ingin dibagikan
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  "Kopi",
                  "Film indie",
                  "Buku",
                  "Musik",
                  "Kuliner",
                  "Jalan kaki",
                  "Seni",
                  "Olahraga",
                ].map((interest) => {
                  const selected = selectedInterests.includes(interest);
                  return (
                    <button
                      className={`rounded-full px-3 py-2 text-[10px] transition ${selected ? "bg-[#7e2253] text-white" : "bg-[#f6eaf0] text-[#745369] hover:bg-[#eedce6]"}`}
                      key={interest}
                      onClick={() => toggleInterest(interest)}
                      type="button"
                    >
                      {selected ? "✓ " : "+ "}
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <button
            className="mt-6 h-12 w-full rounded-full bg-[#7e2253] text-[12px] font-semibold text-white"
            onClick={() => {
              setProfileIndex(0);
              setFilterOpen(false);
            }}
            type="button"
          >
            Terapkan preferensi
          </button>
        </Modal>
      ) : null}

      {campusOpen ? (
        <Modal onClose={() => setCampusOpen(false)} title="Pilih kampusmu">
          <p className="mb-3 text-[11px] leading-5 text-[#806778]">
            Kami akan menampilkan kenalan dari kampus terdekat.
          </p>
          <div className="space-y-2">
            {campusOptions.map((option) => (
              <button
                className={`flex w-full items-center gap-3 rounded-[15px] border p-3.5 text-left ${campus === option ? "border-[#c77e9f] bg-[#fcf0f5]" : "border-[#eee0e8] bg-white"}`}
                key={option}
                onClick={() => {
                  setCampus(option);
                  setProfileIndex(0);
                  setCampusOpen(false);
                }}
                type="button"
              >
                <span className="grid size-9 place-items-center rounded-[12px] bg-[#f4e2eb] text-[#7e2253]">
                  <GraduationCap className="size-4" />
                </span>
                <span className="min-w-0 flex-1 text-[11px] font-medium text-[#4c2e42]">
                  {option}
                </span>
                {campus === option ? (
                  <Check className="size-4 text-[#7e2253]" />
                ) : null}
              </button>
            ))}
          </div>
          <button
            className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#e8d6e0] text-[11px] font-semibold text-[#7e2253]"
            onClick={() => {
              setCampusOpen(false);
              setFilterOpen(true);
            }}
            type="button"
          >
            <SlidersHorizontal className="size-4" /> Atur jarak dan minat
          </button>
        </Modal>
      ) : null}

      {editOpen ? (
        <Modal onClose={() => setEditOpen(false)} title="Edit profil">
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              setEditOpen(false);
              setToast("Profil berhasil diperbarui");
              window.setTimeout(() => setToast(""), 2200);
            }}
          >
            <div>
              <label
                className="mb-1.5 block text-[10px] font-semibold text-[#604354]"
                htmlFor="profile-name"
              >
                Nama
              </label>
              <input
                className="h-11 w-full rounded-[12px] border border-[#ead7e2] bg-white px-3 text-[12px] outline-none focus-visible:ring-2 focus-visible:ring-[#ad2063]"
                id="profile-name"
                onChange={(event) => setProfileName(event.target.value)}
                value={profileName}
              />
            </div>
            <div>
              <label
                className="mb-1.5 block text-[10px] font-semibold text-[#604354]"
                htmlFor="profile-bio"
              >
                Tentang aku
              </label>
              <textarea
                className="min-h-[100px] w-full resize-none rounded-[12px] border border-[#ead7e2] bg-white p-3 text-[12px] leading-5 outline-none focus-visible:ring-2 focus-visible:ring-[#ad2063]"
                id="profile-bio"
                onChange={(event) => setProfileBio(event.target.value)}
                value={profileBio}
              />
            </div>
            <button
              className="h-12 w-full rounded-full bg-[#7e2253] text-[12px] font-semibold text-white"
              type="submit"
            >
              Simpan perubahan
            </button>
          </form>
        </Modal>
      ) : null}

      {settingsOpen ? (
        <Modal onClose={() => setSettingsOpen(false)} title="Pengaturan">
          <div className="space-y-1">
            {[
              {
                icon: ShieldCheck,
                title: "Keamanan",
                text: "Kontrol siapa yang bisa menghubungimu",
              },
              {
                icon: Bell,
                title: "Notifikasi",
                text: "Atur pengingat match dan pesan",
              },
              {
                icon: GraduationCap,
                title: "Verifikasi kampus",
                text: "Terverifikasi · Universitas Indonesia",
              },
            ].map(({ icon: Icon, title, text }) => (
              <button
                className="flex w-full items-center gap-3 rounded-[15px] p-3 text-left hover:bg-[#f8edf2]"
                key={title}
                type="button"
              >
                <span className="grid size-9 place-items-center rounded-[12px] bg-[#f4e2eb] text-[#7e2253]">
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-semibold text-[#3d1734]">
                    {title}
                  </span>
                  <span className="mt-1 block text-[9px] text-[#806778]">
                    {text}
                  </span>
                </span>
                <ArrowRight className="size-4 text-[#96788a]" />
              </button>
            ))}
            <div className="flex items-center justify-between border-t border-[#f0e2e9] px-3 py-4">
              <span>
                <span className="block text-[11px] font-semibold text-[#3d1734]">
                  Jeda profil
                </span>
                <span className="mt-1 block text-[9px] text-[#806778]">
                  Sembunyikan profil sementara
                </span>
              </span>
              <button
                aria-checked={profilePaused}
                aria-label="Jeda profil"
                className={`h-6 w-10 rounded-full p-0.5 text-left transition-colors ${profilePaused ? "bg-[#7e2253]" : "bg-[#d8c5d0]"}`}
                onClick={() => setProfilePaused((paused) => !paused)}
                role="switch"
                type="button"
              >
                <span
                  className={`block size-5 rounded-full bg-white transition-transform ${profilePaused ? "translate-x-4" : "translate-x-0"}`}
                />
              </button>
            </div>
            <button
              className="mt-2 flex h-11 w-full items-center justify-center rounded-full border border-[#e8d6e0] text-[11px] font-semibold text-[#8d4968]"
              onClick={() => setSettingsOpen(false)}
              type="button"
            >
              Selesai
            </button>
          </div>
        </Modal>
      ) : null}

      {matchNoticeId ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2c1627]/55 p-6 backdrop-blur-sm">
          <div className="relative w-full max-w-[340px] overflow-hidden rounded-[28px] bg-[#fffafc] px-6 pb-6 pt-8 text-center shadow-[0_28px_80px_rgba(33,13,27,0.32)]">
            <span className="absolute -right-8 -top-12 size-40 rounded-full bg-[#f6dce8]" />
            <span className="absolute -left-8 top-14 size-16 rounded-full bg-[#f1e2f1]" />
            <span className="relative mx-auto grid size-16 place-items-center rounded-[22px] bg-[#7e2253] text-white shadow-[0_8px_20px_rgba(126,34,83,0.2)]">
              <Heart className="size-8 fill-current" />
            </span>
            <div className="relative mt-4 flex justify-center -space-x-2.5">
              <PhotoAvatar
                profile={{ name: currentUser.name, image: currentUser.image }}
                ring
                size="size-[58px]"
              />
              <PhotoAvatar
                profile={getProfile(matchNoticeId)}
                ring
                size="size-[58px]"
              />
            </div>
            <h2 className="relative mt-4 text-[25px] font-semibold tracking-[-0.055em] text-[#3d1734]">
              Kalian match!
            </h2>
            <p className="relative mx-auto mt-2 max-w-[240px] text-[12px] leading-5 text-[#806778]">
              Kamu dan {getProfile(matchNoticeId).name} sama-sama tertarik.
              Kirim pesan pertama.
            </p>
            <button
              className="relative mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#7e2253] text-[12px] font-semibold text-white"
              onClick={() => {
                setActiveTab("chats");
                setActiveChatId(matchNoticeId);
                setMatchNoticeId(null);
              }}
              type="button"
            >
              <MessageCircle className="size-4" /> Mulai obrolan
            </button>
            <button
              className="relative mt-3 h-9 text-[11px] font-medium text-[#806778]"
              onClick={() => setMatchNoticeId(null)}
              type="button"
            >
              Lanjut temukan orang
            </button>
          </div>
        </div>
      ) : null}

      {toast ? (
        <div className="fixed bottom-[88px] left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#3d1734] px-4 py-3 text-[11px] font-medium text-white shadow-lg lg:bottom-12">
          <Check className="size-4 text-[#f7b8d3]" />
          {toast}
        </div>
      ) : null}
    </MobileAppFrame>
  );
}
