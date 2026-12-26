/* biome-ignore-all lint/performance/noImgElement: The supplied images are already sized and encoded for the site. */
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { backdrop, paintBrush } from "@/components/landing/match/brush";
import { curves, part } from "@/components/landing/match/timeline";
import { useI18n } from "@/i18n/client";
import { scrollToId } from "@/lib/scroll-to-section";

export type Person = {
  name: string;
  /** Without one, the frame asks for the visitor's own photo. */
  photo?: string;
  crop?: string;
  logo?: string;
};

/**
 * The app's match screen, `t` milliseconds in, over the whole window. It opens
 * as soon as `t` moves and `onClose` puts `t` back to zero.
 */
export function MatchMoment({
  t,
  top,
  bottom,
  line,
  onClose,
}: {
  t: number;
  top: Person;
  bottom: Person;
  line: string;
  onClose: () => void;
}) {
  const match = useI18n().t.match;
  const dialog = useRef<HTMLDialogElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const painted = useRef<{ from: HTMLCanvasElement; fill: CanvasPattern }>(
    null,
  );
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [grain, setGrain] = useState<HTMLImageElement | null>(null);
  const [leaving, setLeaving] = useState(false);
  const open = t > 0;

  useEffect(() => {
    const image = new Image();
    image.onload = () => setGrain(image);
    image.src = "/brand/grain.png";
    const watched = box.current;
    if (!watched) return;
    // Also runs when a phone's address bar comes and goes.
    const watch = new ResizeObserver(([entry]) =>
      setSize({
        w: entry.contentRect.width,
        h: entry.contentRect.height,
      }),
    );
    watch.observe(watched);
    return () => watch.disconnect();
  }, []);

  // The page behind stays where it was until the screen is closed.
  useEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    el.showModal();
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
      el.close();
    };
  }, [open]);

  const under = useMemo(
    () =>
      open && size.w
        ? backdrop(size.w, size.h, Math.min(2, window.devicePixelRatio), grain)
        : null,
    [open, size, grain],
  );

  const drawn = part(t, 0, 2100, curves.inOut);
  const swollen = part(t, 1500, 2600);

  useEffect(() => {
    const el = canvas.current;
    const g = el?.getContext("2d");
    if (!el || !g) return;
    if (!under) {
      // Or the last match flashes up when the screen opens again.
      el.width = 0;
      painted.current = null;
      return;
    }
    const ratio = under.width / size.w;
    if (painted.current?.from !== under) {
      el.width = under.width;
      el.height = under.height;
      const fill = g.createPattern(under, "no-repeat");
      if (!fill) return;
      fill.setTransform(new DOMMatrix().scale(1 / ratio));
      painted.current = { from: under, fill };
    }
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    paintBrush(g, painted.current.fill, size.w, size.h, drawn, swollen);
  }, [under, drawn, swollen, size]);

  // A fade on the way out, as in the app.
  const leave = (then?: () => void) => {
    setLeaving(true);
    window.setTimeout(() => {
      setLeaving(false);
      onClose();
      if (then) window.setTimeout(then, 60);
    }, 220);
  };

  const slot = part(t, 2600, 3050, curves.roll);
  // Three soft pushes, like a printer.
  const printed =
    0.4 * part(t, 3050, 3500, curves.push) +
    0.32 * part(t, 3620, 4070, curves.push) +
    0.28 * part(t, 4190, 4700, curves.push);
  const dropped = part(t, 4700, 5200, curves.spring);
  const heart = part(t, 4850, 5400, curves.spring);
  const words = part(t, 4500, 5100, curves.carousel);
  const actions = part(t, 4800, 5400, curves.carousel);

  // Side by side on a laptop, or a phone on its side.
  const wide = size.w >= 900 || (size.w >= 600 && size.w > size.h * 1.3);
  const scale = Math.max(
    0,
    Math.min(
      1.2,
      (wide ? size.w * 0.45 : size.w - 32) / 360,
      (size.h - (wide ? 80 : 270)) / 548,
    ),
  );
  const big = wide && size.h >= 500;
  const rise = (shown: number) => ({
    opacity: shown,
    translate: `0 ${16 * (1 - shown)}px`,
  });

  return (
    <dialog
      ref={dialog}
      data-lenis-prevent
      aria-label={match.dialog}
      className={`fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none touch-none overflow-hidden border-0 bg-transparent p-0 text-foreground-on-dark outline-none transition-opacity duration-200 backdrop:bg-transparent ${leaving ? "opacity-0" : ""}`}
      onCancel={(event) => {
        event.preventDefault();
        leave();
      }}
      onClose={onClose}
    >
      <div ref={box} className="relative size-full">
        <canvas ref={canvas} className="absolute inset-0 size-full" />
        {t > 2500 && (
          <div
            className={`relative flex size-full items-center justify-center px-4 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] ${wide ? "flex-row gap-[clamp(24px,6vw,80px)]" : "flex-col gap-4"}`}
          >
            <div
              className="relative shrink-0"
              style={{ width: 360 * scale, height: 548 * scale }}
            >
              <div
                className="absolute top-0 left-0 h-[548px] w-[360px] origin-top-left"
                style={{ scale }}
              >
                <SlotPart part="body" shown={slot} />
                {/* Cut at the middle of the opening, so the strip comes out of it. */}
                <div
                  className="absolute inset-0"
                  style={{ clipPath: "inset(14px -100% -100% -100%)" }}
                >
                  <Strip
                    top={top}
                    bottom={bottom}
                    style={{
                      top: 14 - 576 * (1 - printed) + 12 * dropped,
                      rotate: `${-0.035 * dropped}rad`,
                    }}
                  />
                </div>
                {/* The shade inside the opening, over the paper. */}
                <SlotPart part="lip" shown={slot} />
                {heart > 0 && (
                  <img
                    className="absolute top-[166px] right-0 size-32"
                    style={{ scale: heart, rotate: "0.18rad" }}
                    src="/match/match-heart-pink.webp"
                    alt=""
                  />
                )}
              </div>
            </div>
            <div
              className={`flex flex-col items-center text-center ${wide ? "w-[min(360px,45vw)]" : ""}`}
            >
              <div style={rise(words)}>
                <p
                  className={`m-0 leading-tight tracking-[-0.02em] ${big ? "text-[52px]" : "text-[32px]"}`}
                >
                  {match.headline}
                </p>
                <p className="m-0 mt-2 text-base opacity-80">{line}</p>
              </div>
              <div
                className={`mt-5 flex flex-col items-center gap-1 ${actions > 0 ? "" : "pointer-events-none"}`}
                style={rise(actions)}
              >
                <button
                  type="button"
                  className="flex h-13 cursor-pointer items-center gap-2 rounded-full border-0 bg-surface pr-8 pl-6 text-base text-foreground transition-transform active:scale-[0.97]"
                  onClick={() => leave(() => scrollToId("bottom"))}
                >
                  <img
                    className="size-9"
                    src="/match/wave-hand-yellow.webp"
                    alt=""
                  />
                  {match.sayHello}
                </button>
                <button
                  type="button"
                  className="h-11 cursor-pointer border-0 bg-transparent px-5 text-[15px] text-foreground-on-dark"
                  onClick={() => leave()}
                >
                  {match.keepLooking}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

// The printer's mouth the strip comes out of, drawn as two layers of one size.
function SlotPart({ part, shown }: { part: "body" | "lip"; shown: number }) {
  return (
    <img
      className="pointer-events-none absolute -top-3.5 left-[15px] w-[330px] max-w-none"
      style={{ scale: `${shown} 1` }}
      src={`/match/slot/${part}.svg`}
      alt=""
      draggable={false}
    />
  );
}

function Strip({
  top,
  bottom,
  style,
}: {
  top: Person;
  bottom: Person;
  style: React.CSSProperties;
}) {
  return (
    <div
      className="absolute left-14 flex h-[516px] w-[248px] flex-col gap-2 rounded-xl bg-surface p-3 pb-0 text-left shadow-[0_24px_48px_rgb(0_0_0/0.25)]"
      style={style}
    >
      <Frame person={top} corner="top-2 left-2 -rotate-8" />
      <Frame person={bottom} corner="right-2 bottom-2 rotate-7" />
      <div className="flex grow flex-col justify-center">
        <span className="text-2xl leading-7 text-accent">simetry</span>
        <span className="text-xs leading-4 text-foreground-muted">
          {top.name} & {bottom.name} · 23.12.26
        </span>
      </div>
    </div>
  );
}

function Frame({ person, corner }: { person: Person; corner: string }) {
  const match = useI18n().t.match;
  return (
    <span className="relative block h-[200px] w-[224px] shrink-0">
      {person.photo ? (
        <img
          className={`size-full rounded-md object-cover ${person.crop ?? ""}`}
          src={person.photo}
          alt={person.name}
          draggable={false}
        />
      ) : (
        <span className="grid size-full place-items-center rounded-md border-2 border-accent border-dashed bg-accent-soft text-lg text-accent">
          {match.yourPhoto}
        </span>
      )}
      {person.logo && (
        // A university mark cut out like a sticker.
        <img
          className={`absolute size-12 object-contain [filter:drop-shadow(2px_0_0_white)_drop-shadow(-2px_0_0_white)_drop-shadow(0_2px_0_white)_drop-shadow(0_-2px_0_white)] ${corner}`}
          src={person.logo}
          alt=""
        />
      )}
    </span>
  );
}
