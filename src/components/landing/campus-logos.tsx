"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { clamp } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";

// The campus logos scattered around the headline at different depths. They
// burst out from the middle, drift, move away from the pointer like a magnet,
// and fly past the edges as the page scrolls on.

// Depth 3 is closest: larger and sharp. Depth 1 is farthest: small and soft.
// `x`/`y` place a logo from 992px, `mx`/`my` under that, all in % of the
// section. A logo without `mx` is left out on narrow screens.
const logos = [
  { name: "nus", depth: 3, x: 16, y: 22, mx: 19, my: 16 },
  { name: "ui", depth: 1, x: 7, y: 45, mx: 49, my: 12 },
  { name: "upm", depth: 3, x: 13, y: 75, mx: 15, my: 86 },
  { name: "binus", depth: 1, x: 28, y: 15, mx: 68, my: 16 },
  { name: "ugm", depth: 1, x: 23, y: 53, mx: 7, my: 25 },
  { name: "unair", depth: 1, x: 30, y: 85, mx: 38, my: 92 },
  { name: "ntu", depth: 3, x: 81, y: 18, mx: 86, my: 16 },
  { name: "um", depth: 3, x: 90, y: 43, mx: 80, my: 85 },
  { name: "unimelb", depth: 2, x: 83, y: 74, mx: 85, my: 93 },
  { name: "itb", depth: 1, x: 72, y: 87, mx: 58, my: 87 },
  { name: "unsw", depth: 1, x: 79, y: 26 },
  { name: "monash", depth: 2, x: 54, y: 89 },
  { name: "uitm", depth: 1, x: 61, y: 15 },
  { name: "smu", depth: 2, x: 77, y: 56 },
];
// Wide wordmarks, which look small unless they get more room.
const wide = new Set(["binus", "um", "monash", "unsw", "uitm", "smu"]);

const sizes = [0, 46, 68, 96];

const introTime = 2250; // the opening animation covers the page this long
const reach = 260; // how close the pointer gets before a logo moves

export function CampusLogos() {
  const [shown, setShown] = useState(false);
  const layer = useRef<HTMLDivElement>(null);

  // Burst in, after the opening animation when this visit plays it.
  useEffect(() => {
    const intro =
      !sessionStorage.getItem("simetry-intro") &&
      !window.location.hash &&
      window.scrollY === 0 &&
      !prefersReducedMotion();
    const enter = window.setTimeout(
      () => setShown(true),
      intro ? introTime : 120,
    );
    return () => window.clearTimeout(enter);
  }, []);

  useEffect(() => {
    const element = layer.current;
    const section = element?.parentElement;
    if (!element || !section || prefersReducedMotion()) return;
    const items = Array.from(element.children, (child, index) => ({
      outer: child as HTMLElement,
      inner: child.firstElementChild as HTMLElement,
      depth: logos[index].depth,
      x: 0,
      y: 0,
      near: 0,
    }));
    // A touch screen has no resting pointer, so an unseen one wanders there.
    const wanders = window.matchMedia("(hover: none)").matches;
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    function tick(time: number) {
      frame = requestAnimationFrame(tick);
      if (!element || !section) return;
      const { offsetWidth: width, offsetHeight: height } = section;
      const gone = window.scrollY / Math.max(1, height);
      element.style.setProperty("--leave", `${clamp(gone / 0.8)}`);
      if (gone > 1) return;
      const seconds = time / 1000;
      const at =
        pointer ??
        (wanders
          ? {
              x: width * (0.5 + 0.4 * Math.cos(seconds * 0.45)),
              y: height * (0.5 + 0.38 * Math.sin(seconds * 0.7)),
            }
          : null);
      items.forEach((item, index) => {
        const { depth, outer } = item;
        // A slow drift of its own, wider for the closer ones.
        const sway = wanders ? 0.6 : 1;
        let x = Math.sin(seconds * (0.45 + index * 0.03) + index) * depth * 3;
        let y = Math.cos(seconds * (0.55 + index * 0.02) + index) * depth * 4;
        x *= sway;
        y *= sway;
        let near = 0;
        if (at) {
          const dx = outer.offsetLeft - at.x;
          const dy = outer.offsetTop - at.y;
          const distance = Math.max(1, Math.hypot(dx, dy));
          near = Math.max(0, 1 - distance / reach);
          // The unseen pointer only nudges, so no logo is carried into the text.
          const strength = pointer ? 1 : 0.2;
          const push = near * near * (50 + depth * 30) * strength;
          const lean = 0.01 * depth * strength;
          x += (dx / distance) * push + (width / 2 - at.x) * lean;
          y += (dy / distance) * push + (height / 2 - at.y) * lean;
        }
        item.x += (x - item.x) * 0.07;
        item.y += (y - item.y) * 0.07;
        item.near += (near - item.near) * 0.1;
        item.inner.style.translate = `${item.x}px ${item.y}px`;
        item.inner.style.setProperty("--near", item.near.toFixed(3));
      });
    }

    const follow = (event: PointerEvent) => {
      const box = section.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
    };
    const forget = () => {
      pointer = null;
    };
    const lift = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") forget();
    };
    frame = requestAnimationFrame(tick);
    section.addEventListener("pointermove", follow);
    section.addEventListener("pointerdown", follow);
    section.addEventListener("pointerup", lift);
    section.addEventListener("pointercancel", forget);
    section.addEventListener("pointerleave", forget);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", follow);
      section.removeEventListener("pointerdown", follow);
      section.removeEventListener("pointerup", lift);
      section.removeEventListener("pointercancel", forget);
      section.removeEventListener("pointerleave", forget);
    };
  }, []);

  return (
    <div
      ref={layer}
      className="pointer-events-none absolute inset-0 -z-1 [--u:clamp(0.55px,0.17vw,0.85px)] min-[992px]:[--u:clamp(0.72px,0.0694vw,1.2px)]"
      aria-hidden="true"
    >
      {logos.map(({ name, depth, x, y, mx, my }, index) => (
        // Where it sits, and its way out as the page scrolls.
        <span
          key={name}
          className={`absolute top-[calc(var(--py)*1%)] left-[calc(var(--px)*1%)] block size-0 [--px:var(--mx)] [--py:var(--my)] [opacity:calc(1-var(--leave,0))] [scale:calc(1+var(--leave,0)*var(--depth)*0.25)] [translate:calc((var(--px)-50)*var(--leave,0)*var(--depth)*0.35vw)_calc((var(--py)-50)*var(--leave,0)*var(--depth)*0.35vh)] min-[992px]:[--px:var(--x)] min-[992px]:[--py:var(--y)] ${mx === undefined ? "max-[991px]:hidden" : ""}`}
          style={
            {
              "--x": x,
              "--y": y,
              "--mx": mx ?? x,
              "--my": my ?? y,
              "--depth": depth,
            } as CSSProperties
          }
        >
          {/* Pushed around by the drift and the pointer. */}
          <span className="block">
            <span
              className="absolute block size-[calc(var(--size)*var(--u))] -translate-x-1/2 -translate-y-1/2 transition-[opacity,scale,translate] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:data-[shown=false]:scale-[0.2] motion-safe:data-[shown=false]:opacity-0 motion-safe:data-[shown=false]:[translate:calc((50-var(--px))*1vw-50%)_calc((50-var(--py))*1vh-50%)]"
              data-shown={shown}
              style={
                {
                  "--size": sizes[depth] * (wide.has(name) ? 1.3 : 1),
                  transitionDelay: `${index * 45}ms`,
                } as CSSProperties
              }
            >
              {/* Decoration: it loads at once but after what is read. */}
              <Image
                className={`size-full object-contain [scale:calc(1+var(--near,0)*0.35)] ${depth < 3 ? "[filter:blur(calc((1-var(--near,0))*(3-var(--depth))*0.8px))] [opacity:calc(0.4+var(--depth)*0.2+var(--near,0))]" : ""}`}
                src={`/campuses/${name}.png`}
                width={200}
                height={200}
                alt=""
                loading="eager"
                fetchPriority="low"
                draggable={false}
              />
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
