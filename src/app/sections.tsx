"use client";

import Lenis from "lenis";
import { Heart, X } from "lucide-react";
import {
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

const asset = (name: string) => `/good-times/${name}`;
const navigation = [
  ["the-idea", "Why Simetry"],
  ["how-it-works", "How it works"],
  ["features", "Features"],
  ["campuses", "Campuses"],
];
// Five stacked, progressively blurrier backdrop layers (each masked to a
// different band) fake a gradual blur falloff under the fixed nav.
const navBlurLayers = [
  {
    blur: 1.5,
    mask: "linear-gradient(transparent 12.5%, black 25% 37.5%, transparent 50%)",
  },
  {
    blur: 3,
    mask: "linear-gradient(transparent, black 12.5% 25%, transparent 37.5%)",
  },
  { blur: 6, mask: "linear-gradient(black 0% 12.5%, transparent 25%)" },
  { blur: 12, mask: "linear-gradient(black 0% 8%, transparent 18%)" },
  { blur: 24, mask: "linear-gradient(black 0%, transparent 12%)" },
];
const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

function ImageAsset({
  file,
  alt = "",
  className,
  eager = false,
}: {
  file: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    // biome-ignore lint/performance/noImgElement: The supplied images are already sized and encoded for the site.
    <img
      className={className}
      src={asset(file)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
    />
  );
}

function ResponsiveImage({
  file,
  alt = "",
  className,
  imgClassName,
}: {
  file: string;
  alt?: string;
  className: string;
  imgClassName?: string;
}) {
  return (
    <picture className={className}>
      <source
        media="(max-width: 767px)"
        srcSet={asset(file.replace(".webp", "-mobile.webp"))}
      />
      <ImageAsset file={file} alt={alt} className={imgClassName} />
    </picture>
  );
}

export function MovingLabel({ children }: { children: string }) {
  const labelLine =
    "block transition-transform duration-[600ms] ease-[var(--ease-roll)] [@media(hover:hover)]:group-hover:-translate-y-full";
  return (
    <span className="relative block overflow-hidden">
      <span className={labelLine}>{children}</span>
      <span
        aria-hidden="true"
        className={`absolute top-full left-0 w-full ${labelLine}`}
      >
        {children}
      </span>
    </span>
  );
}

/** The shared pill-button look used for every primary/secondary call to
 * action across the site (nav, hero, campus picker, dialogs). `size` can
 * replace the default min-height/radius/padding for a one-off variant
 * (the dialog's close action is a touch narrower than the rest). */
export function actionClass({
  secondary = false,
  small = false,
  size,
  className = "",
}: {
  secondary?: boolean;
  small?: boolean;
  size?: string;
  className?: string;
} = {}) {
  return [
    "group pointer-events-auto relative inline-flex items-center justify-center whitespace-nowrap leading-6 transition-transform duration-[250ms] ease-[var(--ease-roll)] active:scale-[0.97]",
    size ?? (small ? "min-h-10 rounded-xl px-5" : "min-h-13 rounded-2xl px-8"),
    secondary
      ? "bg-surface-glass text-foreground shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/10%),var(--glass-shadow)] backdrop-blur-[8px]"
      : "bg-action-primary text-foreground-on-dark shadow-[inset_0_0_0_1px_rgb(var(--surface-rgb)/10%),var(--dark-shadow)]",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

function MagneticAction({
  children,
  href,
  small = false,
  stretch = false,
  onClick,
}: {
  children: string;
  href: string;
  small?: boolean;
  stretch?: boolean;
  onClick: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  function followPointer(event: PointerEvent<HTMLSpanElement>) {
    if (
      event.pointerType === "touch" ||
      !matchMedia(
        "(any-hover: hover) and (prefers-reduced-motion: no-preference)",
      ).matches
    )
      return;

    const wrapper = event.currentTarget;
    const { left, top, width, height } = wrapper.getBoundingClientRect();
    const x = clamp(((event.clientX - left) / width) * 2 - 1, -1, 1);
    const y = clamp(((event.clientY - top) / height) * 2 - 1, -1, 1);
    wrapper.dataset.following = "";
    wrapper.style.setProperty("--magnetic-x", `${x * 25}px`);
    wrapper.style.setProperty("--magnetic-y", `${y * 25}px`);
  }

  function resetPointer(event: PointerEvent<HTMLSpanElement>) {
    const wrapper = event.currentTarget;
    delete wrapper.dataset.following;
    wrapper.style.removeProperty("--magnetic-x");
    wrapper.style.removeProperty("--magnetic-y");
  }

  return (
    <span
      className="magnetic-action inline-flex"
      onPointerMove={followPointer}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
    >
      <a
        className={actionClass({
          small,
          className: stretch ? "max-[767px]:w-full" : undefined,
        })}
        href={href}
        onClick={onClick}
      >
        <MovingLabel>{children}</MovingLabel>
      </a>
    </span>
  );
}

// The intro plays like someone flicking through a deck. Card 4 is on top.
// Each swipe is one unbroken motion sampled from `swipeX`: the card creeps,
// picks up speed and flies off, so there is never a stop between the drag
// and the flick. The next card starts moving while the last one is still
// leaving. Card 4 wobbles first (a hesitant first pick), card 2 is a double
// take (it leans to "like", then gets turned down), card 1 is instant.
// Card 0 is the match.
type IntroSwipe = {
  card: number;
  side: -1 | 1;
  duration: number;
  // Delay after the previous card has left, in ms.
  gap: number;
  // Exponent of the speed-up: lower starts moving sooner.
  pace?: number;
  shape?: "hesitant" | "double-take";
};
const introSwipes: IntroSwipe[] = [
  { card: 4, side: -1, duration: 1040, gap: 0, shape: "hesitant" },
  { card: 3, side: 1, duration: 620, gap: 40, pace: 2.3 },
  {
    card: 2,
    side: -1,
    duration: 940,
    gap: 20,
    pace: 2.6,
    shape: "double-take",
  },
  { card: 1, side: 1, duration: 460, gap: 70, pace: 1.9 },
];
const introStart = 1080;
// A sin² hump: rises and falls back to 0 by `end`, with no kink at either side.
const hump = (u: number, end: number) =>
  u >= end ? 0 : Math.sin(Math.PI * (u / end)) ** 2;
// Horizontal travel in card widths at progress `u`, toward the chosen side.
const swipeX = (u: number, distance: number, swipe: IntroSwipe) => {
  const travel = distance * u ** (swipe.pace ?? 2.6);
  if (swipe.shape === "hesitant") return travel - 0.07 * hump(u, 0.45);
  if (swipe.shape === "double-take") return travel - 0.24 * hump(u, 0.6);
  return travel;
};
const introCards = [0, 1, 2, 3, 4];
const stackDepth = (card: number) => 4 - card;
const stackPlace = (depth: number) => ({
  translate: `0 ${depth * -33}px`,
  scale: `${1 - depth * 0.1}`,
});

function IntroStamp({ like }: { like: boolean }) {
  const Icon = like ? Heart : X;
  return (
    <span
      data-stamp={like ? "like" : "nope"}
      className={`absolute top-5 flex items-center gap-1.5 rounded-full border-2 bg-surface/90 px-3 py-1 font-semibold text-sm tracking-[0.08em] opacity-0 shadow-[0_6px_20px_#0002] ${
        like
          ? "left-5 -rotate-12 border-accent text-accent-deep"
          : "right-5 rotate-12 border-foreground-muted text-foreground-secondary"
      }`}
    >
      <Icon className="size-4" fill={like ? "currentColor" : "none"} />
      {like ? "LIKE" : "NOPE"}
    </span>
  );
}

export function Intro() {
  const [loading, setLoading] = useState(true);
  const overlayRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (
      sessionStorage.getItem("simetry-intro") ||
      window.location.hash ||
      window.scrollY > 0 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setLoading(false);
      return;
    }
    const overlay = overlayRef.current;
    const stack = stackRef.current;
    if (!overlay || !stack) return;

    const root = getComputedStyle(document.documentElement);
    const spring = root.getPropertyValue("--ease-spring").trim() || "ease-out";
    const roll = root.getPropertyValue("--ease-roll").trim() || "ease-out";
    const width = stack.offsetWidth;
    const offscreen = window.innerWidth / 2 + width * 1.2;
    const animations: Animation[] = [];
    const run = (
      element: Element | null,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions,
    ) => {
      if (element) animations.push(element.animate(keyframes, options));
    };
    const cardAt = (card: number) =>
      stack.querySelector<HTMLElement>(`[data-card="${card}"]`);
    const faceOf = (card: number) => cardAt(card)?.firstElementChild ?? null;
    const stampOf = (card: number, like: boolean) =>
      cardAt(card)?.querySelector(`[data-stamp="${like ? "like" : "nope"}"]`) ??
      null;

    // Deal in: every card rises out of the middle into a fanned stack.
    for (const card of introCards) {
      const depth = stackDepth(card);
      run(
        cardAt(card),
        [
          { translate: "0 0", scale: "0.5" },
          {
            offset: 0.38,
            translate: `0 ${depth * -35}px`,
            scale: `${1.05 - depth * 0.1}`,
          },
          { offset: 0.58, scale: `${1.055 - depth * 0.1}` },
          stackPlace(depth),
        ],
        { duration: 1050, delay: card * 55, easing: "linear", fill: "both" },
      );
    }

    const distance = offscreen / width;
    const samples = 40;
    let start = introStart;
    let leave = introStart;
    introSwipes.forEach((swipe, order) => {
      const { card, side, duration } = swipe;
      start = order === 0 ? introStart : leave + swipe.gap;
      const frames: Keyframe[] = [];
      const like: Keyframe[] = [];
      const nope: Keyframe[] = [];
      let leaveAt = 1;
      for (let step = 0; step <= samples; step++) {
        const u = step / samples;
        const across = side * swipeX(u, distance, swipe);
        const x = across * width;
        const y = Math.abs(x) * (0.2 * u - 0.04);
        frames.push({
          offset: u,
          transform: `translate(${x}px, ${y}px) rotate(${across * 12}deg)`,
        });
        const stamp = (amount: number) => {
          const opacity = clamp((amount - 0.03) / 0.1);
          return { offset: u, opacity, scale: `${0.7 + opacity * 0.3}` };
        };
        like.push(stamp(across));
        nope.push(stamp(-across));
        if (leaveAt === 1 && across * side > 0.5) leaveAt = u;
      }
      const timing: KeyframeAnimationOptions = {
        duration,
        delay: start,
        easing: "linear",
        fill: "forwards",
      };
      run(faceOf(card), frames, timing);
      run(stampOf(card, true), like, timing);
      run(stampOf(card, false), nope, timing);
      leave = start + leaveAt * duration;

      // Every card below steps up one place once this one is on its way out.
      for (const below of introCards.filter((other) => other < card)) {
        const depth = stackDepth(below) - order;
        run(cardAt(below), [stackPlace(depth), stackPlace(depth - 1)], {
          duration: 620,
          delay: leave - 60,
          easing: spring,
          fill: "forwards",
        });
      }
    });

    // The match: the last card pops while it is still settling on top.
    const matchAt = leave + 240;
    run(
      faceOf(0),
      [
        { transform: "scale(1)" },
        { offset: 0.35, transform: "scale(1.07)" },
        { transform: "scale(1)" },
      ],
      { duration: 640, delay: matchAt, easing: spring, fill: "forwards" },
    );
    run(
      cardAt(0)?.querySelector("[data-match]") ?? null,
      [
        { opacity: 0, scale: "0.3", rotate: "-20deg" },
        { opacity: 1, scale: "1", rotate: "0deg" },
      ],
      { duration: 520, delay: matchAt + 60, easing: spring, fill: "forwards" },
    );

    run(overlay, [{ translate: "0 0" }, { translate: "0 100%" }], {
      duration: 900,
      delay: matchAt + 420,
      easing: roll,
      fill: "forwards",
    });

    const exit = animations.at(-1);
    exit?.finished
      .then(() => {
        sessionStorage.setItem("simetry-intro", "seen");
        setLoading(false);
      })
      .catch(() => {});
    return () => {
      for (const animation of animations) animation.cancel();
    };
  }, []);

  if (!loading) return null;
  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-surface-muted motion-reduce:hidden"
      aria-hidden="true"
    >
      <div ref={stackRef} className="relative aspect-[3/4] w-[min(320px,66vw)]">
        {introCards.map((card) => (
          <div
            key={card}
            data-card={card}
            className="absolute inset-0 scale-50"
          >
            <div className="relative size-full origin-[50%_115%] overflow-hidden rounded-2xl shadow-[0_2px_6px_#0002]">
              <ImageAsset
                className="size-full object-cover"
                file={`loader-${card}.webp`}
                eager
              />
              {card === 0 ? (
                <span
                  data-match
                  className="absolute inset-x-0 bottom-6 mx-auto flex w-fit items-center gap-2 rounded-full bg-action-primary px-4 py-2 font-semibold text-foreground-on-dark text-sm opacity-0 shadow-[0_10px_30px_#7e225366]"
                >
                  <Heart className="size-4" fill="currentColor" />
                  It’s a match
                </span>
              ) : (
                <>
                  <IntroStamp like />
                  <IntroStamp like={false} />
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const hash = event.currentTarget.hash;
  const section = document.getElementById(hash.slice(1));
  const scroller = Lenis.get(document.documentElement);
  if (!section || !scroller) return;
  event.preventDefault();
  if (location.hash !== hash) history.pushState(null, "", hash);
  scroller.scrollTo(section, {
    immediate: matchMedia("(prefers-reduced-motion: reduce)").matches,
  });
}

export function Navigation() {
  const [active, setActive] = useState("");
  const [linksVisible, setLinksVisible] = useState(true);
  const navLinks = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = new Lenis({ autoRaf: true, stopInertiaOnNavigate: true });
    let previousY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      if (y !== previousY || y === 0) setLinksVisible(y < 40 || y < previousY);
      previousY = y;
      let current = "";
      for (const id of [...navigation.map(([key]) => key), "bottom"]) {
        const section = document.getElementById(id);
        if (
          section &&
          section.getBoundingClientRect().top <= innerHeight * 0.48
        )
          current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      scroller.destroy();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useLayoutEffect(() => {
    const list = navLinks.current;
    if (!list) return;
    const links = Array.from(list.querySelectorAll("a"));
    const currentLink = links.find((link) => link.hash === `#${active}`);

    const updateIndicator = () => {
      const link =
        currentLink ?? (active === "bottom" ? links.at(-1) : links[0]);
      if (!link) return;
      const bounds = link.getBoundingClientRect();
      const left =
        bounds.left - list.getBoundingClientRect().left - list.clientLeft;
      const width = currentLink ? bounds.width : 34;
      const offset = currentLink
        ? left
        : active === "bottom"
          ? left + bounds.width
          : left - width;
      list.style.setProperty("--nav-indicator-x", `${offset}px`);
      list.style.setProperty("--nav-indicator-width", `${width}px`);
    };

    updateIndicator();
    const observer = new ResizeObserver(updateIndicator);
    for (const link of links) observer.observe(link);
    return () => observer.disconnect();
  }, [active]);

  return (
    <>
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[9] h-36"
        aria-hidden="true"
      >
        {navBlurLayers.map(({ blur, mask }) => (
          <div
            key={blur}
            className="absolute inset-0"
            style={{ backdropFilter: `blur(${blur}px)`, maskImage: mask }}
          />
        ))}
      </div>
      <nav
        className="pointer-events-none fixed top-0 left-0 z-10 h-18 w-full px-[var(--gutter)] py-4"
        aria-label="Main navigation"
      >
        <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between">
          {/* biome-ignore lint/a11y/useValidAnchor: The fragment link scrolls to an existing section and updates the URL. */}
          <a
            className="pointer-events-auto grid h-9 w-21 items-center"
            href="#top"
            aria-label="Simetry, back to top"
            onClick={scrollToSection}
          >
            <span className="text-[26px] leading-none tracking-[-0.07em] text-foreground">
              Simetry
            </span>
          </a>
          <div
            className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full p-[3px] [border:var(--glass-line)] bg-[rgb(var(--surface-rgb)/72%)] shadow-[var(--glass-shadow)] backdrop-blur-[8px] max-[991px]:fixed max-[991px]:top-auto max-[991px]:bottom-[calc(16px+env(safe-area-inset-bottom))] max-[991px]:translate-y-0 max-[991px]:transition-[transform,opacity] max-[991px]:duration-[400ms] max-[991px]:ease-[var(--ease-roll)] max-[991px]:data-[visible=false]:not-has-[:focus-visible]:translate-y-[calc(100%+32px)] max-[991px]:data-[visible=false]:not-has-[:focus-visible]:opacity-0"
            data-visible={linksVisible}
            ref={navLinks}
          >
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
              aria-hidden="true"
            >
              <span className="nav-indicator absolute top-[3px] left-0 h-8 w-[var(--nav-indicator-width,34px)] translate-x-[var(--nav-indicator-x,-31px)] rounded-[32px] [border:var(--glass-line)] bg-surface shadow-[var(--glass-shadow)] transition-[transform,width] duration-[1120ms] ease-[var(--nav-indicator-ease)]" />
            </div>
            {navigation.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="group pointer-events-auto relative h-8 rounded-full px-3 text-sm leading-8 text-foreground-secondary max-[420px]:px-1.5 max-[365px]:px-1 max-[365px]:text-[13px] aria-[current]:text-foreground"
                onClick={scrollToSection}
                aria-current={active === id ? "location" : undefined}
              >
                <MovingLabel>{label}</MovingLabel>
              </a>
            ))}
          </div>
          <MagneticAction small href="#bottom" onClick={scrollToSection}>
            See the preview
          </MagneticAction>
        </div>
      </nav>
    </>
  );
}

export function PreviewActions() {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const opened = useRef(false);

  function openStatus() {
    const element = dialog.current;
    if (!element || element.open) return;
    element.showModal();
    opened.current = true;
  }

  async function closeDownload() {
    const element = dialog.current;
    if (!element || !opened.current) return;
    opened.current = false;
    const animated = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animated) {
      const card = element.querySelector<HTMLElement>(".download-card");
      if (card) {
        const current = getComputedStyle(card);
        card.style.setProperty("--exit-opacity", current.opacity);
        card.style.setProperty(
          "--exit-offset",
          current.translate === "none" ? "0px 0px" : current.translate,
        );
      }
      element.dataset.closing = "";
      await Promise.allSettled(
        element
          .getAnimations({ subtree: true })
          .map((animation) => animation.finished),
      );
      delete element.dataset.closing;
    }
    element.close();
  }

  return (
    <div className="flex flex-col justify-center gap-4 max-[767px]:w-full md:flex-row">
      <MagneticAction stretch href="#how-it-works" onClick={scrollToSection}>
        See how it works
      </MagneticAction>
      <button
        className={actionClass({
          secondary: true,
          className: "max-[767px]:w-full",
        })}
        type="button"
        onClick={openStatus}
      >
        <MovingLabel>Release status</MovingLabel>
      </button>
      <dialog
        ref={dialog}
        className="download-dialog max-h-[calc(100dvh-20px)] max-w-[calc(100vw-32px)] overflow-visible border-0 bg-transparent p-0 text-inherit"
        data-lenis-prevent
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          void closeDownload();
        }}
        onPointerUp={(event) => {
          if (event.target === event.currentTarget) void closeDownload();
        }}
      >
        <div className="download-card relative w-80 max-w-full rounded-[32px] bg-surface px-7 pt-[42px] pb-8 text-center shadow-[var(--glass-shadow)]">
          <button
            className="absolute top-5 right-5 grid h-[27px] w-[27px] place-items-center rounded-[7px] hover:bg-surface-muted"
            type="button"
            aria-label="Close"
            onClick={() => void closeDownload()}
          >
            <span
              aria-hidden="true"
              className="relative before:absolute before:h-px before:w-5 before:bg-current before:![transform:translate(-50%,-50%)_rotate(45deg)] before:content-[''] after:absolute after:h-px after:w-5 after:bg-current after:![transform:translate(-50%,-50%)_rotate(-45deg)] after:content-['']"
            />
          </button>
          <h2
            id={titleId}
            className="mt-[10px] text-[26px] leading-[1.12] tracking-[-0.02em]"
          >
            Still in the works
          </h2>
          <p className="mt-3 mb-5 text-base leading-6">
            You’re looking at a concept preview of Simetry. Campus sign-ups and
            app downloads aren’t open yet.
          </p>
          <button
            type="button"
            className={actionClass({
              size: "min-h-[50px] min-w-0 rounded-2xl px-[25px]",
            })}
            onClick={() => void closeDownload()}
          >
            Back to the preview
          </button>
        </div>
      </dialog>
    </div>
  );
}

export function HeroImage() {
  return (
    <>
      <picture className="absolute inset-x-0 top-0 -z-2 h-[120%]">
        <source media="(max-width: 767px)" srcSet={asset("hero-mobile.webp")} />
        <ImageAsset
          file="hero-bg.webp"
          className="h-full w-full object-cover"
          eager
        />
      </picture>
      <div className="hero-leak absolute inset-0 -z-1 pointer-events-none top" />
      <div className="hero-leak absolute inset-0 -z-1 pointer-events-none warm" />
    </>
  );
}

function useVisibility<T extends HTMLElement>(threshold = 0) {
  const element = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!element.current) return;
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[0].isIntersecting),
      { threshold },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [element, visible] as const;
}

function BackgroundVideo({
  visible,
  file,
  poster,
  className,
}: {
  visible: boolean;
  file: string;
  poster: string;
  className?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (!visible || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      player.pause();
      return;
    }
    if (player.getAttribute("src") !== asset(file)) player.src = asset(file);
    void player.play().catch(() => {});
  }, [file, visible]);
  return (
    <video
      ref={video}
      className={className}
      muted
      loop
      playsInline
      preload="none"
      poster={asset(poster)}
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}

const problemWords = ["the library", "a lecture", "the café", "a club fair"];

function ProblemHeadline({ rotation }: { rotation: number }) {
  const headline = useRef<HTMLHeadingElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const current = rotation % problemWords.length;
  const previous = (rotation - 1) % problemWords.length;

  useLayoutEffect(() => {
    const heading = headline.current;
    const container = slot.current;
    const word = words.current[current];
    if (!heading || !container || !word) return;

    const resize = () => {
      container.style.inlineSize = `${word.getBoundingClientRect().width}px`;
    };
    const animate =
      container.style.inlineSize !== "" &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fragments = Array.from(
      heading.querySelectorAll<HTMLElement>("[data-word-shift]"),
    );
    const previousPositions = animate
      ? fragments.map((fragment) => fragment.getBoundingClientRect().left)
      : [];
    resize();

    const animations: Animation[] = [];
    if (animate) {
      const easing = getComputedStyle(container)
        .getPropertyValue("--word-in")
        .trim();
      fragments.forEach((fragment, index) => {
        const distance =
          previousPositions[index] - fragment.getBoundingClientRect().left;
        if (Math.abs(distance) < 0.1) return;
        // Move from the previous line position without relaying out the text each frame.
        animations.push(
          fragment.animate(
            [
              { transform: `translateX(${distance}px)` },
              { transform: "translateX(0px)" },
            ],
            { duration: 600, easing },
          ),
        );
      });
    }

    const observer = new ResizeObserver(resize);
    observer.observe(word);
    return () => {
      observer.disconnect();
      for (const animation of animations) animation.cancel();
    };
  }, [current]);

  return (
    <h2
      className="mx-auto max-w-[min(832px,calc(100%-2*var(--gutter)))] text-center text-wrap max-[767px]:max-w-none"
      ref={headline}
    >
      <span className="inline-block" data-word-shift>
        You met at
      </span>{" "}
      <br className="problem-break before-word" />
      <span
        className="problem-word relative inline-block text-accent [clip-path:inset(-0.02em_-2em_-0.1em)]"
        ref={slot}
        data-word-shift
      >
        <span className="invisible whitespace-nowrap" aria-hidden="true">
          {problemWords[0]}
        </span>
        {problemWords.map((word, index) => (
          <span
            className="invisible absolute top-0 left-0 w-max whitespace-nowrap data-[state]:visible data-[state=entering]:animate-[problem-word-in_600ms_var(--word-in)_both] data-[state=leaving]:animate-[problem-word-out_600ms_var(--word-out)_both]"
            data-state={
              index === current
                ? rotation === 0
                  ? "initial"
                  : "entering"
                : index === previous
                  ? "leaving"
                  : undefined
            }
            ref={(element) => {
              words.current[index] = element;
            }}
            aria-hidden={index !== current}
            key={word}
          >
            {word}
          </span>
        ))}
      </span>{" "}
      <br className="problem-break after-word" />
      <span className="inline-block" data-word-shift>
        but
      </span>{" "}
      <br className="problem-break after-but" />
      <span className="inline-block" data-word-shift>
        you
      </span>{" "}
      <br className="problem-break after-youre" />
      never said hi. <br className="problem-break after-instead" />
      Next time?
    </h2>
  );
}

// Six decorative wash shapes behind "the idea" section, each a differently
// sized/rotated/blended copy of a vector or ellipse asset. The numbers are
// bespoke art direction (not a formula), so they live as per-shape data
// instead of `nth-child` CSS.
const ideaWashShapes: Array<{
  id: string;
  file: string;
  width: string;
  ratio: number;
  left: string;
  offset: string;
  rotate: number;
  flipY: boolean;
  blend?: "screen" | "color-dodge" | "lighten";
}> = [
  {
    id: "left",
    file: "vector22.webp",
    width: "167.41vw",
    ratio: 2410.7 / 1365.44,
    left: "-56.07%",
    offset: "146.22vw",
    rotate: -157.91,
    flipY: true,
  },
  {
    id: "right",
    file: "vector22.webp",
    width: "167.41vw",
    ratio: 2410.7 / 1365.44,
    left: "118.86%",
    offset: "173.56vw",
    rotate: 22.91,
    flipY: false,
  },
  {
    id: "center",
    file: "ellipse5.webp",
    width: "87.01vw",
    ratio: 1,
    left: "57.55%",
    offset: "168.88vw",
    rotate: 0,
    flipY: false,
    blend: "screen",
  },
  {
    id: "lower",
    file: "ellipse1.webp",
    width: "81.6vw",
    ratio: 1,
    left: "58.72%",
    offset: "156.66vw",
    rotate: 0,
    flipY: false,
    blend: "color-dodge",
  },
  {
    id: "upper",
    file: "ellipse2.webp",
    width: "82.89vw",
    ratio: 1,
    left: "58.45%",
    offset: "192.04vw",
    rotate: 0,
    flipY: false,
    blend: "lighten",
  },
  {
    id: "outer",
    file: "ellipse4.webp",
    width: "87.01vw",
    ratio: 1,
    left: "95.36%",
    offset: "216.59vw",
    rotate: 0,
    flipY: false,
    blend: "screen",
  },
];

export function IdeaWash() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-1 overflow-hidden"
      aria-hidden="true"
    >
      {ideaWashShapes.map(
        ({ id, file, width, ratio, left, offset, rotate, flipY, blend }) => (
          <div
            key={id}
            className="absolute -translate-x-1/2 translate-y-1/2"
            style={{
              width,
              aspectRatio: ratio,
              left,
              top: `calc(100% - ${offset})`,
              rotate: rotate ? `${rotate}deg` : undefined,
              scale: flipY ? "1 -1" : undefined,
              mixBlendMode: blend,
            }}
          >
            <ImageAsset
              file={file}
              className="h-full w-full max-w-none [filter:var(--art-tint)]"
            />
          </div>
        ),
      )}
    </div>
  );
}

export function Problem() {
  const [section, visible] = useVisibility<HTMLElement>();
  const [rotation, setRotation] = useState(0);
  const video = useRef<HTMLDivElement>(null);
  const small = useRef<HTMLDivElement>(null);
  const large = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timer = window.setInterval(
      () => setRotation((value) => value + 1),
      2500,
    );
    return () => window.clearInterval(timer);
  }, [visible]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      if (
        !section.current ||
        !small.current ||
        !large.current ||
        !video.current
      )
        return;
      const origin = section.current.getBoundingClientRect();
      const start = small.current.getBoundingClientRect();
      const end = large.current.getBoundingClientRect();
      const isMobile = matchMedia("(max-width: 767px)").matches;
      const progress = clamp(
        (-origin.top - innerHeight * 0.135) / (innerHeight * 0.865),
      );
      const amount =
        isMobile || matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 0
          : progress;
      const interpolate = (a: number, b: number) => a + (b - a) * amount;
      const media = video.current.style;
      media.left = `${interpolate(start.left, end.left) - origin.left}px`;
      const height = interpolate(start.height, end.height);
      const centered =
        (innerHeight - height) / 2 + Math.min(0, origin.top + innerHeight);
      media.top = `${(amount > 0 ? centered : start.top) - origin.top}px`;
      media.width = `${interpolate(start.width, end.width)}px`;
      media.height = `${height}px`;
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
  }, [section]);

  return (
    <section
      className="relative h-[200svh] max-[767px]:h-auto motion-reduce:min-[768px]:h-[100svh]"
      ref={section}
    >
      <div className="relative flex h-[100svh] flex-col items-center justify-center gap-12 max-[767px]:h-auto max-[767px]:gap-8 max-[767px]:px-[var(--gutter)] max-[767px]:py-10">
        <ProblemHeadline rotation={rotation} />
        <div
          className="w-[320px] aspect-[720/404.4] max-[767px]:w-full max-[767px]:aspect-[4/3]"
          ref={small}
        />
      </div>
      <div
        className="absolute top-[75%] left-1/2 w-[min(calc(100%-2*var(--gutter)-48px),1232px)] aspect-[720/404.4] -translate-x-1/2 -translate-y-1/2 max-[767px]:hidden motion-reduce:min-[768px]:hidden"
        ref={large}
      />
      <div
        className="absolute overflow-hidden rounded-4xl max-[767px]:rounded-3xl"
        ref={video}
      >
        <BackgroundVideo
          className="block h-full w-full object-cover"
          visible={visible}
          file="doomscrolling.mp4"
          poster="doomscrolling-poster.webp"
        />
      </div>
    </section>
  );
}

const activities = [
  ["Swap reading lists", "01-open-something-you-saved"],
  ["Meet at the library", "02-pick-up-a-book"],
  ["Find a student-budget café", "03-check-in-with-your-finances"],
  ["Make a shared playlist", "04-create-your-soundtrack"],
  ["Take a study break", "03-sit-and-breathe", "05-sit-and-breathe"],
  ["Leave a handwritten note", "06-send-a-thank-you"],
  ["Try a campus yoga class", "01-do-a-quick-stretch", "07-do-a-quick-stretch"],
  ["Meet at the rec centre", "08-do-a-5-minute-workout"],
  [
    "Trade writing prompts",
    "02-return-to-your-writing",
    "09-return-to-your-writing",
  ],
  ["Call after class", "10-reach-out-to-a-friend"],
  ["Browse a campus market", "05-clear-a-corner", "11-clear-a-corner"],
];

export function Activities() {
  const [angles, setAngles] = useState([0, 1, 2, 3, 4, 5, -5, -4, -3, -2, -1]);
  const [index, setIndex] = useState(0);
  const fan = useRef<HTMLDivElement>(null);
  // Scrolling past the section turns the whole fan around the same pivot,
  // about 2.5 cards from entering to leaving the viewport. The current card
  // is centred when the section is centred, so the buttons still line up.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let pending = 0;
    function update() {
      const element = fan.current;
      const section = element?.closest("section");
      if (!element || !section) return;
      const rect = section.getBoundingClientRect();
      const progress = clamp(
        (innerHeight - rect.top) / (innerHeight + rect.height),
      );
      element.style.setProperty("--scroll-turn", `${(progress - 0.5) * 2.5}`);
    }
    const schedule = () => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(pending);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);
  function move(direction: number) {
    setIndex(
      (value) => (value + direction + activities.length) % activities.length,
    );
    setAngles((values) =>
      values.map((angle) => {
        const next = angle - direction;
        return next > 5 ? next - 11 : next < -5 ? next + 11 : next;
      }),
    );
  }
  // Per-blur-layer mask (fades the photo into the label gradient) and the
  // height each layer's image is cropped to, as a fraction of the card
  // height. Bespoke per-layer art direction, kept inline rather than as
  // `.blur-1/2/3` CSS modifier classes.
  const blurLayers = [
    {
      maskClass: "[mask-image:linear-gradient(transparent_50%,black_75%)]",
      heightClass: "h-[calc(var(--card-height)*0.55)]",
    },
    {
      maskClass: "[mask-image:linear-gradient(transparent_70%,black_90%)]",
      heightClass: "h-[calc(var(--card-height)*0.35)]",
    },
    {
      maskClass: "[mask-image:linear-gradient(transparent_85%,black_100%)]",
      heightClass: "h-[calc(var(--card-height)*0.2)]",
    },
  ];

  return (
    <section
      className="py-[var(--section-space)] text-center"
      aria-roledescription="carousel"
      aria-label="Campus date ideas"
    >
      <div className="mx-auto max-w-3xl px-[var(--gutter)]">
        <h2 className="mx-auto mb-6 max-w-[640px] max-[767px]:mb-3">
          First dates between classes
        </h2>
        <p>
          Start with something you both like. Even a free hour on campus can be
          a first date.
        </p>
      </div>
      <div className="relative touch-pan-y pt-20 max-[991px]:pt-12 max-[767px]:pt-8 [--angle-step:18deg] [--card-height:420px] [--card-width:320px] [--pivot:1575px] max-[767px]:[--angle-step:12deg] max-[767px]:[--card-height:315px] max-[767px]:[--card-width:240px] max-[767px]:[--pivot:1496.25px]">
        <div
          ref={fan}
          className="relative mx-auto h-[var(--card-height)] w-[var(--card-width)] [transform-origin:center_var(--pivot)] [transform:rotate(calc(var(--scroll-turn,0)*var(--angle-step)*-1))]"
        >
          {activities.map(([title, file, blur = file], item) => (
            <article
              key={file}
              aria-hidden={item !== index}
              className="absolute inset-0 flex items-end overflow-hidden rounded-[20px] bg-surface-dark text-left text-foreground-on-dark shadow-none [transform-origin:center_var(--pivot)] [transform:rotate(calc(var(--angle)*var(--angle-step)))] [transition:transform_var(--slide-duration)_var(--ease-carousel)_-28ms] after:absolute after:inset-0 after:content-[''] after:bg-[linear-gradient(transparent,rgb(var(--shadow-rgb)/64%))]"
              style={
                {
                  "--angle": angles[item],
                  "--slide-duration":
                    Math.abs(angles[item]) >= 5 ? "0ms" : "1000ms",
                } as CSSProperties
              }
            >
              <ResponsiveImage
                className="absolute inset-0 h-full w-full"
                imgClassName="block h-full w-full object-cover"
                file={`${file}.webp`}
              />
              <div className="relative z-[1] w-full before:absolute before:inset-0 before:z-[1] before:content-[''] before:bg-[linear-gradient(transparent,rgb(var(--shadow-rgb)/72%))]">
                {blurLayers.map(({ maskClass, heightClass }, index) => (
                  <div
                    className={`absolute inset-x-0 bottom-0 h-full overflow-visible ${maskClass}`}
                    key={maskClass}
                  >
                    <ImageAsset
                      file={`${blur}-blur${index + 1}.webp`}
                      className={`absolute bottom-0 w-full object-fill ${heightClass}`}
                    />
                  </div>
                ))}
                <h3 className="relative z-[1] p-8 text-[26px] leading-[1.12] tracking-[-0.02em]">
                  {title}
                </h3>
              </div>
            </article>
          ))}
        </div>
        <div className="relative mt-12 mb-20 flex justify-center gap-4 max-[991px]:mb-0 max-[767px]:mt-6">
          <button
            type="button"
            aria-label="Previous date idea"
            className="grid h-10 w-10 place-items-center rounded-full bg-surface-glass shadow-[var(--glass-shadow)] [border:var(--glass-line)] transition-[scale] duration-[250ms] ease-[var(--ease-roll)] hover:scale-[1.06] active:scale-[0.94]"
            onClick={() => move(-1)}
          >
            <ImageAsset className="h-5 w-5" file="previous.svg" />
          </button>
          <button
            type="button"
            aria-label="Next date idea"
            className="grid h-10 w-10 place-items-center rounded-full bg-surface-glass shadow-[var(--glass-shadow)] [border:var(--glass-line)] transition-[scale] duration-[250ms] ease-[var(--ease-roll)] hover:scale-[1.06] active:scale-[0.94]"
            onClick={() => move(1)}
          >
            <ImageAsset className="h-5 w-5" file="next.svg" />
          </button>
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    image: "add-your-actions.webp",
    alt: "Phone mockup showing the empty My Actions screen.",
    title: "Make it yours",
    description:
      "Show your campus, interests and what you’d actually like to do on a first date.",
  },
  {
    image: "pick-one-moment.webp",
    alt: "Phone mockup showing a list of saved activities.",
    title: "Meet someone on campus",
    description:
      "Discover students with something in common, from societies to favourite study spots.",
  },
  {
    image: "start-small-session.webp",
    alt: "Phone mockup showing a running timer.",
    title: "Say hi when you both match",
    description:
      "Start with a shared interest, then see if you’d like to meet.",
  },
] as const;

export function Steps() {
  const [active, setActive] = useState(0);
  return (
    <section
      className="px-[var(--gutter)] py-[var(--section-space)]"
      id="how-it-works"
    >
      <div className="mx-auto grid max-w-[1112px] grid-cols-[1fr_minmax(0,520px)] grid-rows-[auto_1fr] gap-x-14 max-[991px]:flex max-[991px]:flex-col">
        <h2 className="col-start-1 row-start-1 text-wrap">
          From campus to first date
        </h2>
        <div
          className="col-start-1 row-start-2 min-h-[347px] w-[min(100%,480px)] self-end max-[991px]:mt-8 max-[991px]:w-full max-[991px]:self-stretch min-[768px]:max-[991px]:mt-12 min-[768px]:max-[991px]:min-h-[320px] min-[768px]:max-[991px]:pb-0 max-[767px]:min-h-[330px]"
          role="tablist"
          aria-label="How it works"
        >
          {steps.map(({ title, description }, index) => (
            <button
              key={title}
              type="button"
              id={`step-tab-${index + 1}`}
              role="tab"
              aria-selected={active === index}
              aria-controls={`step-panel-${index + 1}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              className="group relative block w-full px-0 pt-6 pb-[31px] text-left text-foreground-muted [border-bottom:var(--glass-line)] aria-selected:text-foreground"
            >
              <span className="flex items-start gap-4 text-[32px] leading-[1.12] tracking-[-0.03em] max-[767px]:min-h-[30px] max-[767px]:text-2xl">
                <span className="grid h-[30px] flex-[0_0_30px] place-items-center rounded-full bg-surface-muted text-center text-[14px] leading-[30px] tracking-[-0.04em] shadow-[var(--glass-shadow)] [font-family:'Geist_Mono',monospace]">
                  0{index + 1}
                </span>
                {title}
              </span>
              <span className="grid max-h-0 overflow-hidden pl-[46px] text-[18px] leading-[27px] tracking-[-0.015em] text-foreground-secondary opacity-0 [transition:max-height_0.5s_var(--ease-roll),opacity_0.35s] group-aria-selected:max-h-40 group-aria-selected:pt-[18px] group-aria-selected:opacity-100 max-[767px]:group-aria-selected:pt-[15px]">
                {description}
              </span>
            </button>
          ))}
        </div>
        <div className="relative isolate col-start-2 row-span-2 row-start-1 aspect-[520/636] overflow-hidden rounded-[32px] border-2 border-[rgb(var(--surface-rgb)/45%)] bg-surface-muted @container max-[991px]:order-[-1] max-[991px]:mb-12 max-[991px]:w-[min(100%,416px)] max-[991px]:self-center max-[767px]:mb-10 max-[767px]:w-full">
          <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
            <ImageAsset
              file="steps-wash.webp"
              className="absolute top-[128.19%] left-[105.17%] h-[168.87%] w-[337.32%] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-[-157.91deg] [filter:var(--art-tint)] [scale:1_-1]"
            />
            <ImageAsset
              file="steps-wash.webp"
              className="absolute top-[23.79%] left-[166.17%] h-[168.87%] w-[337.32%] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-[22.91deg] [filter:var(--art-tint)]"
            />
          </div>
          {steps.map(({ title, image, alt }, index) => (
            <div
              key={title}
              className="absolute inset-0 grid place-items-center opacity-0 transition-opacity [transition-duration:var(--step-crossfade)] data-[active=true]:opacity-100"
              role="tabpanel"
              id={`step-panel-${index + 1}`}
              aria-labelledby={`step-tab-${index + 1}`}
              aria-hidden={active !== index}
              data-active={active === index}
            >
              <ResponsiveImage
                className="w-[83.33%] [height:calc(83.33cqw*1.224)] motion-safe:min-[768px]:animate-[phone-float_14s_ease-in-out_infinite]"
                imgClassName="block h-full w-full object-fill"
                file={image}
                alt={alt}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const notifications = [
  "You and Jamie matched",
  "Alex sent you a message",
  "You and Riley both like live music",
  "Morgan replied to your message",
];
// How far back in the stack a notification sits (0 = front). Bespoke art
// direction per depth, not a formula, so it's data rather than
// `[data-depth]` CSS attribute selectors.
const notificationDepthStyle = [
  { x: 8, y: 0, scale: 1, opacity: 1, dim: false },
  { x: 30, y: 39, scale: 0.8833, opacity: 1, dim: true },
  { x: 65, y: 76, scale: 0.6976, opacity: 1, dim: true },
  { x: 65, y: 76, scale: 0.6976, opacity: 0, dim: true },
] as const;

export function Social() {
  const [section, visible] = useVisibility<HTMLElement>();
  const [message, setMessage] = useState(0);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const query = matchMedia("(max-width: 767px)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!visible || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timer = window.setInterval(
      () => setMessage((value) => (value + 1) % notifications.length),
      2800,
    );
    return () => window.clearInterval(timer);
  }, [visible]);

  return (
    <section
      className="px-[var(--gutter)] py-[var(--section-space)] max-[767px]:px-0"
      ref={section}
    >
      <div className="relative isolate mx-auto aspect-[8/5] max-w-7xl overflow-hidden rounded-[32px] bg-surface-dark text-foreground-on-dark before:absolute before:inset-0 before:-z-1 before:content-[''] before:[background:linear-gradient(rgb(var(--photo-scrim-rgb)/55%)_0%_30%,rgb(var(--photo-scrim-rgb)/0%)_55%)] after:absolute after:inset-0 after:-z-2 after:pointer-events-none after:content-[''] after:[background:radial-gradient(80%_128%_at_50%_100%,rgb(var(--photo-scrim-rgb)/0%)_50%,rgb(var(--photo-scrim-rgb)/50%)_75%,rgb(var(--photo-scrim-rgb))_100%)] max-[767px]:rounded-none max-[767px]:aspect-auto max-[767px]:before:[background:linear-gradient(rgb(var(--photo-scrim-rgb)/68%)_0%_62%,rgb(var(--photo-scrim-rgb)/0%)_88%)]">
        <BackgroundVideo
          className="absolute inset-0 -z-2 h-full w-full object-cover"
          visible={visible}
          file={mobile ? "social-bg-mobile.mp4" : "social-bg.mp4"}
          poster="social-bg-poster.webp"
        />
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,393px)] gap-4 p-16 max-[991px]:grid-cols-1 max-[991px]:gap-7 max-[991px]:p-10 max-[767px]:gap-10 max-[767px]:p-6 max-[767px]:pt-10 max-[767px]:pb-12">
          <div>
            <h2 className="mt-[3.59375px] mb-4 text-[40px] leading-[1.12] text-wrap max-[991px]:mt-0 max-[767px]:text-[28px]">
              Something in common from the start
            </h2>
            <p className="max-w-[607.5px]">
              A shared society, a favourite café, or that lecture you both have
              on Tuesday. Simetry is designed to give students a natural reason
              to say hello.
            </p>
          </div>
          <div
            className="relative mr-4 h-[122px] max-[991px]:w-[min(393px,calc(100%-16px))]"
            aria-hidden="true"
          >
            {notifications.map((text, index) => {
              const depth =
                (index - message + notifications.length) % notifications.length;
              const { x, y, scale, opacity, dim } =
                notificationDepthStyle[depth];
              return (
                <div
                  className={`absolute inset-x-0 top-0 flex items-center gap-1.5 rounded-3xl px-[14px] py-[13px] text-[15px] leading-5 tracking-[-0.4px] text-foreground shadow-[inset_0_0_0_0.5px_#fffa,2px_2px_4px_#0001] [backdrop-filter:blur(20px)_saturate(1.8)] [transition:transform_0.6s_var(--ease-roll),opacity_0.6s] ${dim ? "bg-[rgb(var(--surface-rgb)/44%)]" : "bg-[rgb(var(--surface-rgb)/62%)]"}`}
                  key={text}
                  style={{
                    zIndex: 4 - depth,
                    minHeight: "66px",
                    transformOrigin: "0 0",
                    transform: `translate(${x}px, ${y}px) scale(${scale})`,
                    opacity,
                  }}
                >
                  <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[8.5px] bg-[radial-gradient(52.48px_at_99%_99%,var(--color-accent-soft)_0%,rgb(var(--glow-rgb))_33%,var(--color-accent)_66%,var(--color-accent-deep)_100%)] text-[24px] tracking-[-0.06em] text-foreground-on-dark">
                    <span aria-hidden="true">S</span>
                  </span>
                  <div>
                    <b className="font-medium">Simetry</b>
                    <br />
                    {text}
                  </div>
                  <span className="mr-0 ml-auto self-start pr-1 text-[13px] opacity-55">
                    now
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    title: "Campus-first discovery",
    body: "Find fellow students with shared interests and familiar places.",
    phone: "phone-timer.webp",
  },
  {
    title: "Profiles with a starting point",
    body: "Put a favourite campus spot or a first-date idea on your profile.",
    phone: "phone-activities.webp",
  },
  {
    title: "Chat after a mutual match",
    body: "When you both want to connect, start a conversation at your own pace.",
    phone: "phone-time.webp",
  },
] as const;

export function Features() {
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let pending = 0;
    function update() {
      if (!frame.current) return;
      for (const card of frame.current.children) {
        const element = card as HTMLElement;
        const rect = element.getBoundingClientRect();
        const progress = clamp(
          (innerHeight - rect.top) / (innerHeight + rect.height),
        );
        element.style.setProperty("--travel", `${(progress - 0.5) * 180}px`);
      }
    }
    const schedule = () => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(pending);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  const landscapeClass =
    "absolute top-[-101.52%] h-[303.03%] w-full max-w-none object-fill [filter:var(--art-tint)]";
  // Each card's phone mockup sits at a slightly different offset and (for
  // cards 2-3) counter-scrolls against --travel; bespoke art direction, so
  // it stays per-index data rather than `nth-child` CSS.
  const featurePhoneClass = (index: number) =>
    index === 0
      ? "absolute top-[-45.4%] left-[10.45%] w-[96%] max-w-none [translate:0_var(--travel)]"
      : index === 1
        ? "absolute top-[-5.46%] left-[-9.42%] w-[102.39%] max-w-none [translate:0_calc(-1*var(--travel))]"
        : "absolute top-[10.16%] left-[-3.6%] w-[93.52%] max-w-none [translate:0_calc(-1*var(--travel))]";
  const featureCopyBg =
    "bg-[linear-gradient(transparent,var(--color-surface)_42%)]";
  const featureCopyBgReversed =
    "bg-[linear-gradient(var(--color-surface)_58%,transparent)]";

  return (
    <section
      className="px-[var(--gutter)] py-[var(--section-space)] text-center"
      id="features"
    >
      <div className="mx-auto mb-20 max-w-[768px] min-[768px]:max-[991px]:mb-12 max-[767px]:mb-8">
        <h2 className="mb-6 max-[767px]:mb-3">Dating that fits campus life</h2>
        <p className="text-foreground-secondary">
          A look at what we’re designing for Simetry.
        </p>
      </div>
      <div
        className="mx-auto grid max-w-7xl grid-cols-3 gap-8 max-[991px]:grid-cols-1 max-[991px]:gap-6"
        ref={frame}
      >
        {features.map(({ title, body, phone }, index) => (
          <article
            className={`isolate flex flex-col overflow-hidden rounded-[32px] border border-surface bg-surface text-left shadow-[var(--glass-shadow)] ${index === 1 ? "flex-col-reverse" : ""}`}
            key={title}
          >
            <div className="relative aspect-[403.33/392.05]">
              <ImageAsset
                className={landscapeClass}
                file={`card${index + 1}-bg.webp`}
              />
              <ImageAsset className={featurePhoneClass(index)} file={phone} />
              <ImageAsset
                className={landscapeClass}
                file={`card${index + 1}-fg.webp`}
              />
            </div>
            <div
              className={`relative min-h-[165.84px] px-8 pt-8 pb-2 min-[768px]:max-[991px]:min-h-[138.83px] max-[767px]:min-h-[159.11px] ${index === 1 ? featureCopyBgReversed : featureCopyBg}`}
            >
              <h3 className="mb-3 text-[32px] leading-[1.12] tracking-[-0.03em] max-[767px]:text-[26px]">
                {title}
              </h3>
              <p className="text-foreground-secondary">{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="mx-auto mt-20 max-w-7xl text-left text-foreground-on-dark">
      <div className="mx-auto grid aspect-[648/320] w-[min(648px,100%)] place-items-center text-[clamp(64px,15vw,220px)] leading-none tracking-[-0.075em]">
        Simetry
      </div>
      <div className="mt-10 flex items-center justify-between gap-4 max-[991px]:flex-col max-[991px]:items-start min-[768px]:max-[991px]:gap-4.5 max-[767px]:gap-5">
        <nav
          className="flex gap-6 max-[767px]:[grid-template-columns:auto_auto] max-[767px]:grid max-[767px]:gap-x-6 max-[767px]:gap-y-2"
          aria-label="Footer"
        >
          <a className="hover:underline" href="/privacy">
            Privacy notice
          </a>
          <a className="hover:underline" href="/terms">
            Community guide
          </a>
          <a className="hover:underline" href="/support">
            Support
          </a>
          <a className="hover:underline" href="/changelog">
            Updates
          </a>
        </nav>
        <p className="text-base">© {year} Simetry</p>
      </div>
    </footer>
  );
}

// The two closing-wash accent layers, each a differently sized/rotated/
// blended copy of the wash image. Bespoke art direction (not a formula),
// so it's per-layer data instead of `nth-child`/`:first-child` CSS.
const closingWashLayers = [
  "absolute aspect-square w-[885.05px] left-[calc(50%+32px)] top-[calc(100%-1221.84px)] -translate-x-1/2 translate-y-1/2 rotate-[44.15deg] [mix-blend-mode:color-dodge] max-[767px]:w-[548.72px] max-[767px]:left-[calc(50%+19.83px)] max-[767px]:top-[calc(100%-757.53px)]",
  "absolute aspect-square w-[897.05px] left-[calc(50%+188px)] top-[381.8px] -translate-x-1/2 -translate-y-1/2 rotate-[-135.85deg] [mix-blend-mode:lighten] max-[767px]:w-[556.17px] max-[767px]:left-[calc(50%+116.55px)] max-[767px]:top-[236.72px]",
];

export function Closing() {
  const region = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    function update() {
      if (!region.current) return;
      const progress = clamp(
        region.current.getBoundingClientRect().top / innerHeight,
      );
      region.current.style.setProperty(
        "--mark-rotation",
        `${-30 * progress}deg`,
      );
      region.current.style.setProperty("--mark-offset", `${30 * progress}%`);
    }
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
    };
  }, []);
  return (
    <div
      className="relative -mt-px overflow-x-hidden px-[var(--gutter)] pt-[calc(var(--section-space)+1px)] pb-12 text-center bg-[linear-gradient(var(--color-canvas)_0%,var(--color-accent-soft)_31.049%,var(--color-accent)_84.072%,var(--color-accent-deep)_99.358%)] max-[991px]:pb-28 max-[767px]:pb-26 max-[767px]:bg-[linear-gradient(var(--color-canvas)_0%,var(--color-accent-soft)_26%,var(--color-accent)_60%,var(--color-accent-deep)_82%)]"
      id="bottom"
      ref={region}
    >
      <div className="absolute inset-0 -z-1 opacity-[0.87]" aria-hidden="true">
        {closingWashLayers.map((layerClassName, layer) => (
          <div className={layerClassName} key={layerClassName}>
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet={asset(`closing-wash-${layer + 1}-phone.webp`)}
              />
              <ImageAsset
                file={`closing-wash-${layer + 1}.webp`}
                className="absolute -top-1/4 -left-1/4 h-[150%] w-[150%] max-w-none [filter:var(--art-tint)] max-[767px]:-top-[40%] max-[767px]:-left-[40%] max-[767px]:h-[180%] max-[767px]:w-[180%]"
              />
            </picture>
          </div>
        ))}
      </div>
      <div
        className="pointer-events-none max-[767px]:absolute max-[767px]:-z-1 max-[767px]:inset-x-0 max-[767px]:bottom-0 max-[767px]:h-64 max-[767px]:bg-[linear-gradient(to_top,var(--color-accent-deep),rgb(var(--accent-deep-rgb)/92%)_70%,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-[58.74px] left-1/2 -z-2 aspect-square w-[815.156px] max-w-none rounded-full [border:clamp(24px,6vw,80px)_solid_rgb(var(--surface-rgb)/36%)] [transform:translate(-50%,var(--mark-offset,0%))_rotate(var(--mark-rotation,0deg))] max-[767px]:top-[224.01px] max-[767px]:w-[505.39px]"
        aria-hidden="true"
      />
      <section className="mx-auto max-w-3xl p-16 max-[991px]:p-10 max-[767px]:px-0 max-[767px]:py-6">
        <h2 className="text-wrap">See who’s on your campus</h2>
        <p className="mx-auto mt-6 mb-8 max-[767px]:mt-3">
          Simetry is a dating app concept for university students. Take a look
          at how an introduction could go from a shared interest to a coffee
          after class.
        </p>
        <PreviewActions />
      </section>
      <Footer />
    </div>
  );
}
