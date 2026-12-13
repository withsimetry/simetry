"use client";

import { Heart, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

// One profile at a time. Interests that the visitor shares light up one by
// one, then the card suggests what to say first. `shared` must be a subset
// of `interests`.
const people = [
  {
    name: "Riley",
    detail: "Psychology, 2nd year",
    photo: "loader-1.webp",
    interests: [
      "Jazz society",
      "Running club",
      "Stats, Tue 9am",
      "Thrifting",
      "Corner café",
    ],
    shared: ["Jazz society", "Stats, Tue 9am", "Corner café"],
    opener: "the jazz society",
  },
  {
    name: "Morgan",
    detail: "Architecture, 3rd year",
    photo: "loader-2.webp",
    interests: [
      "K-dramas",
      "Film club",
      "Night market",
      "Library, 3rd floor",
      "Sketching",
    ],
    shared: ["Film club", "Library, 3rd floor"],
    opener: "film club",
  },
  {
    name: "Sam",
    detail: "Comp sci, 1st year",
    photo: "loader-4.webp",
    interests: [
      "Badminton",
      "Indie gigs",
      "Thrifting",
      "Corner café",
      "Board games",
    ],
    shared: ["Badminton", "Indie gigs", "Corner café"],
    opener: "indie gigs",
  },
];

// Timeline per profile, in ms.
const firstLightAt = 700;
const lightStep = 450;
const hold = 2200;
const fadeOut = 400;

const glass =
  "rounded-3xl shadow-[inset_0_0_0_0.5px_#fffa,2px_2px_4px_#0001] [backdrop-filter:blur(20px)_saturate(1.8)]";
const accentFill =
  "bg-[radial-gradient(120%_180%_at_100%_100%,var(--color-accent-soft)_0%,rgb(var(--glow-rgb))_30%,var(--color-accent)_62%,var(--color-accent-deep)_100%)]";

type Person = (typeof people)[number];

export function CommonGround({ active }: { active: boolean }) {
  const [index, setIndex] = useState(0);
  const [lit, setLit] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const next = (index + 1) % people.length;

  useEffect(() => {
    if (!active) return;
    const shared = people[index].shared.length;
    if (prefersReducedMotion()) {
      setLit(shared);
      return;
    }
    const timers: number[] = [];
    const at = (ms: number, run: () => void) =>
      timers.push(window.setTimeout(run, ms));
    for (let item = 0; item < shared; item++) {
      at(firstLightAt + item * lightStep, () => setLit(item + 1));
    }
    const leaveAt = firstLightAt + (shared - 1) * lightStep + hold;
    at(leaveAt, () => setLeaving(true));
    at(leaveAt + fadeOut, () => {
      setIndex((value) => (value + 1) % people.length);
      setLit(0);
      setLeaving(false);
    });
    return () => {
      for (const timer of timers) window.clearTimeout(timer);
    };
  }, [active, index]);

  // The front card is the current profile; the one peeking behind it is the
  // real next profile. When the front card lifts away, the next one steps
  // forward into its place and a new one fades in behind.
  const deck = [
    { person: index, place: leaving ? "gone" : "front" },
    { person: next, place: leaving ? "front" : "back" },
  ] as const;

  return (
    <div className="relative grid w-full max-w-[420px] pb-4 max-[991px]:mx-auto min-[992px]:self-end">
      <p className="sr-only">
        Simetry shows what you already have in common. For example, you and
        Riley both go to the jazz society, take stats on Tuesday at 9am, and
        like the corner café.
      </p>
      {deck.map(({ person, place }) => (
        <ProfileCard
          key={person}
          person={people[person]}
          place={place}
          lit={person === index ? lit : 0}
        />
      ))}
    </div>
  );
}

const placeStyle = {
  front: { translate: "0 0", scale: "1", opacity: 1, zIndex: 2 },
  back: { translate: "0 16px", scale: "0.93", opacity: 0.6, zIndex: 1 },
  gone: { translate: "0 -10px", scale: "1", opacity: 0, zIndex: 3 },
} as const;

function ProfileCard({
  person,
  place,
  lit,
}: {
  person: Person;
  place: keyof typeof placeStyle;
  lit: number;
}) {
  const done = lit === person.shared.length;
  return (
    <div
      className={`relative animate-in bg-[rgb(var(--surface-rgb)/62%)] p-5 text-foreground fade-in-0 duration-500 [grid-area:1/1] [transform-origin:50%_100%] [transition:opacity_450ms_ease,translate_600ms_var(--ease-roll),scale_600ms_var(--ease-roll)] ${glass}`}
      style={placeStyle[place]}
      aria-hidden="true"
    >
      {/* Content stays faint until the card reaches the front. */}
      <div
        className="[transition:opacity_450ms_ease]"
        style={{ opacity: place === "back" ? 0.35 : 1 }}
      >
        <div className="flex items-center gap-3">
          {/* biome-ignore lint/performance/noImgElement: The supplied images are already sized and encoded for the site. */}
          <img
            src={`/good-times/${person.photo}`}
            alt=""
            draggable={false}
            className="size-11 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <b className="block font-medium text-[15px] leading-5">
              {person.name}
            </b>
            <span className="block text-[13px] text-foreground-secondary leading-5">
              {person.detail}
            </span>
          </div>
          <span
            className="ml-auto flex shrink-0 items-center gap-1 rounded-full bg-action-primary px-2.5 py-1 font-medium text-[12px] text-foreground-on-dark [transition:opacity_400ms_ease,scale_400ms_var(--ease-spring)]"
            style={{ opacity: done ? 1 : 0, scale: done ? "1" : "0.85" }}
          >
            <Heart className="size-3" fill="currentColor" />
            {person.shared.length} in common
          </span>
        </div>

        <ul className="m-0 mt-4 flex list-none flex-wrap gap-1.5 p-0">
          {person.interests.map((interest) => {
            const order = person.shared.indexOf(interest);
            const on = order >= 0 && lit > order;
            return (
              <li
                key={interest}
                className="relative flex items-center overflow-hidden rounded-full bg-[rgb(var(--scrim-rgb)/6%)] px-3 py-1.5 text-[13px] leading-4 [transition:color_500ms_ease]"
                style={{
                  color: on
                    ? "var(--color-foreground-on-dark)"
                    : "var(--color-foreground-secondary)",
                }}
              >
                <span
                  className={`absolute inset-0 ${accentFill} [transition:opacity_500ms_ease]`}
                  style={{ opacity: on ? 1 : 0 }}
                />
                <Heart
                  className="relative shrink-0 [transition:width_500ms_var(--ease-roll),margin_500ms_var(--ease-roll),opacity_500ms_ease]"
                  fill="currentColor"
                  style={
                    on
                      ? { width: 12, height: 12, marginRight: 6, opacity: 1 }
                      : { width: 0, height: 12, marginRight: 0, opacity: 0 }
                  }
                />
                <span className="relative">{interest}</span>
              </li>
            );
          })}
        </ul>

        {/* Never empty: it searches first, then suggests what to say. */}
        <p className="mt-4 mb-0 flex items-center gap-2 border-[rgb(var(--scrim-rgb)/10%)] border-t pt-3 text-[13px] text-foreground-secondary">
          <MessageCircle className="size-3.5 shrink-0" />
          <span className="grid">
            <span
              className="[grid-area:1/1] [transition:opacity_400ms_ease]"
              style={{ opacity: done ? 0 : 1 }}
            >
              Looking for what you share…
            </span>
            <span
              className="[grid-area:1/1] [transition:opacity_400ms_ease]"
              style={{ opacity: done ? 1 : 0 }}
            >
              Say hi about {person.opener}
            </span>
          </span>
        </p>
      </div>
    </div>
  );
}
