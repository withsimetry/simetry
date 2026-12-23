"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { clamp } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";

// The app's opening, without the name: the two hooks of the mark rush in from
// opposite corners, brake almost to a stop, snap together and settle into the
// paper. Timings and colours follow `simetry_logo_intro.dart` in the app, on
// the same 1024 square. The logo colours are its own, not theme colours.
const hooks = [
  {
    id: "upper",
    side: -1,
    path: "M230 428C230 316.17 318.78 226.5 429.5 226.5H579C636.23 226.5 676 266.27 676 323.5S636.23 420.5 579 420.5H473.5C443.95 420.5 420 444.45 420 474V532C420 575.45 384.45 611 341 611H256C241.64 611 230 599.36 230 585Z",
  },
  {
    id: "lower",
    side: 1,
    path: "M794 596C794 707.83 705.22 797.5 594.5 797.5H445C387.77 797.5 348 757.73 348 700.5S387.77 603.5 445 603.5H550.5C580.05 603.5 604 579.55 604 550V492C604 448.55 639.55 413 683 413H768C782.36 413 794 424.64 794 439Z",
  },
] as const;

const duration = 2200;
const contact = 1.34;

/** The same curve as CSS `cubic-bezier`, solved for y at x. */
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (a: number, b: number, t: number) =>
    3 * a * t * (1 - t) ** 2 + 3 * b * t ** 2 * (1 - t) + t ** 3;
  return (x: number) => {
    let low = 0;
    let high = 1;
    for (let step = 0; step < 24; step++) {
      const middle = (low + high) / 2;
      if (at(x1, x2, middle) < x) low = middle;
      else high = middle;
    }
    return at(y1, y2, low);
  };
}
const brake = bezier(0.16, 1, 0.3, 1);
const snapIn = bezier(0.6, 0, 0.9, 0.4);
const easeOut = bezier(0, 0, 0.58, 1);
const easeInOut = bezier(0.42, 0, 0.58, 1);
const easeInOutSine = bezier(0.37, 0, 0.63, 1);
const linear = (x: number) => x;

/** Where everything is, `seconds` after the start. */
function frame(seconds: number) {
  const phase = (from: number, to: number, curve = linear) =>
    curve(clamp((seconds - from) / (to - from)));
  const rush = phase(0.1, 0.75, brake);
  const creep = phase(0.55, 1.2, easeInOutSine);
  const snap = phase(1.18, contact, snapIn);
  const apart = 1500 * (1 - rush) + (170 - 55 * creep) * (1 - snap) * rush;
  return {
    shade: phase(0.1, 0.9, easeOut),
    seen: clamp(rush * 3),
    offset: (apart * Math.SQRT2) / 2,
    swell: 1 + 0.07 * Math.sin(Math.PI * brake(phase(contact, 1.9))),
    press: phase(1.45, 2, easeInOut),
  };
}

export function IntroLoader() {
  const [loading, setLoading] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (
      sessionStorage.getItem("simetry-intro") ||
      window.location.hash ||
      window.scrollY > 0 ||
      prefersReducedMotion()
    ) {
      setLoading(false);
      return;
    }
    const overlay = overlayRef.current;
    if (!overlay) return;
    const find = (name: string) =>
      Array.from(overlay.querySelectorAll<SVGElement | HTMLElement>(name));
    const paper = find("[data-paper]")[0];
    const mark = find("[data-mark]")[0];
    const halves = find("[data-side]");
    const presses = find("[data-press]");

    let request = 0;
    let started = 0;
    let exit: Animation | undefined;
    const draw = (now: number) => {
      started ||= now;
      const elapsed = now - started;
      const { shade, seen, offset, swell, press } = frame(elapsed / 1000);
      paper.style.opacity = `${shade}`;
      mark.style.opacity = `${seen}`;
      mark.setAttribute(
        "transform",
        `translate(512 512) scale(${swell}) translate(-512 -512)`,
      );
      for (const half of halves) {
        const move = Number(half.dataset.side) * offset;
        half.setAttribute("transform", `translate(${move} ${move})`);
      }
      for (const layer of presses) layer.style.opacity = `${press}`;
      if (elapsed < duration) {
        request = requestAnimationFrame(draw);
        return;
      }
      exit = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 350,
        easing: "ease-in-out",
        fill: "forwards",
      });
      exit.finished
        .then(() => {
          sessionStorage.setItem("simetry-intro", "seen");
          setLoading(false);
        })
        .catch(() => {});
    };
    request = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(request);
      exit?.cancel();
    };
  }, []);

  if (!loading) return null;
  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-surface motion-reduce:hidden"
      aria-hidden="true"
    >
      <div
        data-paper
        className="absolute inset-0 bg-[linear-gradient(#fff,#e4e7ef)] opacity-0"
      />
      <svg
        className="relative w-[min(65vmin,400px)] overflow-visible"
        viewBox="0 0 1024 1024"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="intro-mark"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="226.5"
            x2="0"
            y2="797.5"
          >
            <stop stopColor="#1230d8" />
            <stop offset="1" stopColor="#4f7bff" />
          </linearGradient>
          {[4, 5, 6, 15].map((blur) => (
            <filter
              key={blur}
              id={`intro-blur-${blur}`}
              filterUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="1024"
              height="1024"
            >
              <feGaussianBlur stdDeviation={blur} />
            </filter>
          ))}
          {hooks.map(({ id, path }) => (
            <clipPath key={id} id={`intro-clip-${id}`}>
              <path d={path} />
            </clipPath>
          ))}
        </defs>
        <g data-mark opacity="0">
          {hooks.map(({ id, side, path }) => (
            <g key={id} data-side={side}>
              <g data-press opacity="0">
                <path
                  d={path}
                  transform="translate(0 -6)"
                  fill="#8c93a8"
                  fillOpacity="0.25"
                  filter="url(#intro-blur-5)"
                />
                <path
                  d={path}
                  transform="translate(0 10)"
                  fill="#fff"
                  filter="url(#intro-blur-4)"
                />
              </g>
              <path d={path} fill="url(#intro-mark)" />
              <g data-press opacity="0" clipPath={`url(#intro-clip-${id})`}>
                {/* Everything but the hook, moved a little: an inner shadow. */}
                <path
                  d={`M-120 -120H1144V1144H-120Z${path}`}
                  transform="translate(0 18)"
                  fill="#000a55"
                  fillOpacity="0.55"
                  fillRule="evenodd"
                  filter="url(#intro-blur-15)"
                />
                <path
                  d={`M-120 -120H1144V1144H-120Z${path}`}
                  transform="translate(0 -8)"
                  fill="#fff"
                  fillOpacity="0.45"
                  fillRule="evenodd"
                  filter="url(#intro-blur-6)"
                />
              </g>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
