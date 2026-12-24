/* biome-ignore-all lint/performance/noImgElement: The supplied images are already sized and encoded for the site. */
"use client";

import { Heart, X } from "lucide-react";
import { useRef, useState } from "react";
import { MatchMoment } from "@/components/landing/match/match-moment";
import { SwipeStamp } from "@/components/landing/match/swipe-stamp";
import { usePlay } from "@/components/landing/match/use-play";
import { VerifiedSeal } from "@/components/landing/match/verified-seal";
import { useI18n } from "@/i18n/client";

// The card moves as the app's does, and decides at 28% of its width.
const CARD = 300;
const DECIDES = CARD * 0.28;

// The visitor likes Maya back, on a card like the app's, and gets the app's
// match screen.
export function MatchSection() {
  const { t: copy } = useI18n();
  const words = copy.match;
  const { t, play, reset } = usePlay();
  const [pulled, setPulled] = useState(0);
  const start = useRef<number | null>(null);

  const settling = start.current === null;

  const like = () => {
    start.current = null;
    setPulled(120);
    play();
  };
  const settle = () => {
    if (start.current === null) return;
    start.current = null;
    if (pulled >= DECIDES) like();
    else setPulled(0);
  };

  return (
    <section className="relative flex h-[clamp(560px,100svh,800px)] flex-col items-center justify-center gap-6 overflow-hidden px-4 pt-16 text-center">
      <div>
        <h2 className="m-0">{words.title}</h2>
        <p className="m-0 mt-3 text-foreground-secondary">{words.body}</p>
      </div>
      <div
        className={`relative h-[clamp(260px,calc(100svh-300px),440px)] w-[300px] shrink-0 cursor-grab touch-pan-y select-none overflow-hidden rounded-[28px] shadow-[0_24px_48px_rgb(0_0_0/0.18)] active:cursor-grabbing ${settling ? "transition-[translate,rotate] duration-500 ease-[var(--ease-spring)]" : ""}`}
        style={{
          translate: `${pulled}px ${Math.abs(pulled) * 0.08}px`,
          rotate: `${(pulled / CARD) * 0.22}rad`,
          // Pivots low, like a card held at the bottom.
          transformOrigin: "50% 90%",
        }}
        onPointerDown={(event) => {
          start.current = event.clientX - pulled;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (start.current !== null) setPulled(event.clientX - start.current);
        }}
        onPointerUp={settle}
        onPointerCancel={() => {
          start.current = null;
          setPulled(0);
        }}
      >
        <img
          className="size-full object-cover"
          src="/good-times/step-maya.webp"
          alt={words.cardAlt}
          draggable={false}
        />
        {/* The app's cover: a white foot, the name and faculty in dark type,
            and the university's own logo. */}
        <span className="absolute inset-0 bg-[linear-gradient(transparent_calc(100%-100px),rgb(var(--surface-rgb)/70%)_calc(100%-50px),rgb(var(--surface-rgb)/90%))]" />
        <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-5 pb-6 text-left text-foreground">
          <span className="min-w-0 flex-1">
            <span className="block text-[22px] leading-[1.2] tracking-[-0.02em]">
              Maya
            </span>
            <span className="flex items-center gap-1 text-base leading-6">
              {copy.majors.psychology}
              <VerifiedSeal className="size-[18px] shrink-0" />
            </span>
          </span>
          <img className="h-11 w-auto" src="/campuses/ui.webp" alt="" />
        </span>
        <SwipeStamp
          like
          strength={Math.min(1, Math.max(0, pulled / DECIDES))}
          settling={settling}
        />
        <SwipeStamp
          like={false}
          strength={Math.min(1, Math.max(0, -pulled / DECIDES))}
          settling={settling}
        />
      </div>
      <div className="flex gap-5">
        <button
          type="button"
          aria-label={words.pass}
          className="grid size-14 cursor-pointer place-items-center rounded-full border-0 bg-surface text-foreground shadow-[var(--glass-shadow)] active:scale-95"
          onClick={() => {
            setPulled(-DECIDES);
            window.setTimeout(() => setPulled(0), 350);
          }}
        >
          <X className="size-6" />
        </button>
        <button
          type="button"
          aria-label={words.likeBack}
          className="grid size-14 cursor-pointer place-items-center rounded-full border-0 bg-accent text-foreground-on-dark active:scale-95"
          onClick={like}
        >
          <Heart className="size-6 fill-current" />
        </button>
      </div>
      <MatchMoment
        t={t}
        top={{ name: words.you }}
        bottom={{
          name: "Maya",
          photo: "/good-times/step-maya.webp",
          logo: "/campuses/ui.webp",
        }}
        line={words.line}
        onClose={() => {
          reset();
          setPulled(0);
        }}
      />
    </section>
  );
}
