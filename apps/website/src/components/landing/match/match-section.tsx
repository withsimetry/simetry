/* biome-ignore-all lint/performance/noImgElement: The supplied images are already sized and encoded for the site. */
"use client";

import { Heart, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MatchMoment } from "@/components/landing/match/match-moment";
import { SwipeStamp } from "@/components/landing/match/swipe-stamp";
import { usePlay } from "@/components/landing/match/use-play";
import { VerifiedSeal } from "@/components/landing/match/verified-seal";
import { useI18n } from "@/i18n/client";
import { clamp } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";

// The card moves as the app's does, and decides at 28% of its width.
const CARD = 300;
const DECIDES = CARD * 0.28;

// A passed card swings clear of the deck, then slides in at the back of it.
const AWAY = CARD * 1.1;
const LEAVES_MS = 320;

// Sample profiles, in the order they are swiped; the deck goes round.
const profiles = [
  {
    name: "Maya",
    major: "psychology",
    university: "Universitas Indonesia",
    photo: "/good-times/step-maya.webp",
    crop: "object-center",
    logo: "/campuses/ui.webp",
  },
  {
    name: "Sinta",
    major: "communication",
    university: "Universitas Gadjah Mada",
    photo: "/good-times/match-sinta.webp",
    crop: "object-[50%_30%]",
    logo: "/campuses/ugm.png",
  },
  {
    name: "Clara",
    major: "architecture",
    university: "National University of Singapore",
    photo: "/good-times/match-clara.webp",
    crop: "object-[50%_30%]",
    logo: "/campuses/nus.webp",
  },
] as const;

type Profile = (typeof profiles)[number];

// Where the two waiting cards peek out: the next one on the right, the one
// after it on the left. `--fan` goes from 0, one pile, to 1 with the scroll.
const waiting = [
  "z-[1] translate-x-[calc(56px*var(--fan,1))] rotate-[calc(6deg*var(--fan,1))] scale-90 max-[400px]:translate-x-[calc(36px*var(--fan,1))]",
  "translate-x-[calc(-56px*var(--fan,1))] rotate-[calc(-6deg*var(--fan,1))] scale-90 max-[400px]:translate-x-[calc(-36px*var(--fan,1))]",
];

/** What a swipe card shows: the photo, the name, faculty and university. */
function CardFace({ profile, alt }: { profile: Profile; alt: string }) {
  const { t: copy } = useI18n();
  return (
    <>
      <img
        className={`size-full object-cover ${profile.crop}`}
        src={profile.photo}
        alt={alt}
        draggable={false}
      />
      {/* The app's cover: a white foot, the name and faculty in dark type,
          and the university's own logo. */}
      <span className="absolute inset-0 bg-[linear-gradient(transparent_calc(100%-100px),rgb(var(--surface-rgb)/70%)_calc(100%-50px),rgb(var(--surface-rgb)/90%))]" />
      <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-5 pb-6 text-left text-foreground">
        <span className="min-w-0 flex-1">
          <span className="block text-[22px] leading-[1.2] tracking-[-0.02em]">
            {profile.name}
          </span>
          <span className="flex items-center gap-1 text-base leading-6">
            {copy.majors[profile.major]}
            <VerifiedSeal className="size-[18px] shrink-0" />
          </span>
        </span>
        <img className="h-11 w-auto" src={profile.logo} alt="" />
      </span>
    </>
  );
}

// The visitor passes or likes sample profiles, on cards like the app's, and
// each like back gets the app's match screen.
export function MatchSection() {
  const { t: copy } = useI18n();
  const words = copy.match;
  const { t, play, reset } = usePlay();
  const [pulled, setPulled] = useState(0);
  // Counts swiped cards, so each new card is a new element.
  const [swiped, setSwiped] = useState(0);
  const [passing, setPassing] = useState(false);
  const liked = useRef(false);
  const start = useRef<number | null>(null);
  const deck = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const update = () => {
      const element = deck.current;
      if (!element) return;
      const { top } = element.getBoundingClientRect();
      const fan = clamp((innerHeight * 0.65 - top) / (innerHeight * 0.35));
      element.style.setProperty("--fan", `${fan}`);
      // While the scroll drives the cards, they follow it without easing.
      element.toggleAttribute("data-fanning", fan > 0 && fan < 1);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  const settling = start.current === null;
  const profile = profiles[swiped % profiles.length];
  const named = (text: string) => text.replace("{name}", profile.name);
  const altOf = (shown: Profile) =>
    words.cardAlt
      .replace("{name}", shown.name)
      .replace("{major}", copy.majors[shown.major])
      .replace("{university}", shown.university);

  const next = () => {
    setSwiped((count) => count + 1);
    setPulled(0);
  };
  const like = () => {
    if (passing) return;
    start.current = null;
    liked.current = true;
    setPulled(120);
    play();
  };
  const pass = () => {
    if (passing) return;
    start.current = null;
    setPassing(true);
    setPulled(-AWAY);
    window.setTimeout(() => {
      next();
      setPassing(false);
    }, LEAVES_MS);
  };
  const settle = () => {
    if (start.current === null) return;
    start.current = null;
    if (pulled >= DECIDES) like();
    else if (pulled <= -DECIDES) pass();
    else setPulled(0);
  };

  return (
    <section className="relative flex h-[clamp(560px,100svh,800px)] flex-col items-center justify-center gap-6 overflow-hidden px-4 pt-16 text-center">
      <div>
        <h2 className="m-0">{named(words.title)}</h2>
        <p className="m-0 mt-3 text-balance text-foreground-secondary">
          {words.body}
        </p>
      </div>
      <div
        className="group/deck relative h-[clamp(260px,calc(100svh-300px),440px)] w-[300px] shrink-0"
        ref={deck}
      >
        {/* One element per profile, so a card slides from place to place. */}
        {profiles.map((shown, index) => {
          const place =
            (index - (swiped % profiles.length) + profiles.length) %
            profiles.length;
          const front = place === 0;
          return (
            <div
              key={shown.name}
              aria-hidden={!front}
              className={`absolute inset-0 select-none overflow-hidden rounded-[28px] bg-surface shadow-[0_16px_48px_rgb(0_0_0/0.10)] motion-reduce:transition-none ${!front || settling ? "transition-[translate,rotate,scale,filter] duration-500 ease-[var(--ease-spring)]" : ""} ${front ? "z-10 cursor-grab touch-pan-y active:cursor-grabbing" : `pointer-events-none brightness-[0.6] group-data-[fanning]/deck:transition-none ${waiting[place - 1]}`} ${front && passing ? "pointer-events-none" : ""}`}
              style={
                front
                  ? {
                      translate: `${pulled}px ${Math.abs(pulled) * 0.08}px`,
                      rotate: `${(pulled / CARD) * 0.22}rad`,
                      // Pivots low, like a card held at the bottom.
                      transformOrigin: "50% 90%",
                    }
                  : { transformOrigin: "50% 90%" }
              }
              onPointerDown={(event) => {
                if (!front) return;
                start.current = event.clientX - pulled;
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerMove={(event) => {
                if (start.current !== null)
                  setPulled(event.clientX - start.current);
              }}
              onPointerUp={settle}
              onPointerCancel={() => {
                start.current = null;
                setPulled(0);
              }}
            >
              <CardFace profile={shown} alt={front ? altOf(shown) : ""} />
              {front && (
                <>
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
                </>
              )}
            </div>
          );
        })}
      </div>
      <div className="flex gap-5">
        <button
          type="button"
          aria-label={words.pass}
          className="grid size-14 cursor-pointer place-items-center rounded-full border-0 bg-surface text-foreground shadow-[var(--glass-shadow)] active:scale-95"
          onClick={pass}
        >
          <X className="size-6" />
        </button>
        <button
          type="button"
          aria-label={named(words.likeBack)}
          className="grid size-14 cursor-pointer place-items-center rounded-full border-0 bg-accent text-foreground-on-dark active:scale-95"
          onClick={like}
        >
          <Heart className="size-6 fill-current" />
        </button>
      </div>
      <MatchMoment
        t={t}
        top={{ name: words.you }}
        bottom={profile}
        line={named(words.line)}
        onClose={() => {
          reset();
          // The screen reports closing twice; only one card is used up.
          if (!liked.current) return;
          liked.current = false;
          next();
        }}
      />
    </section>
  );
}
