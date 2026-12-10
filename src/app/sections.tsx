"use client";

import Lenis from "lenis";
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
const appStore = "https://apps.apple.com/app/good-times-timer/id6751048738";
const navigation = [
  ["the-idea", "The idea"],
  ["how-it-works", "How it works"],
  ["features", "Features"],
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
}: {
  file: string;
  alt?: string;
  className: string;
}) {
  return (
    <picture className={className}>
      <source
        media="(max-width: 767px)"
        srcSet={asset(file.replace(".webp", "-mobile.webp"))}
      />
      <ImageAsset file={file} alt={alt} />
    </picture>
  );
}

function MovingLabel({ children }: { children: string }) {
  return (
    <span className="moving-label relative block overflow-hidden">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

function MagneticAction({
  children,
  href,
  small = false,
  onClick,
}: {
  children: string;
  href: string;
  small?: boolean;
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
        className={small ? "action small" : "action"}
        href={href}
        onClick={onClick}
      >
        <MovingLabel>{children}</MovingLabel>
      </a>
    </span>
  );
}

export function Intro() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (
      sessionStorage.getItem("good-times-intro") ||
      window.location.hash ||
      window.scrollY > 0 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setLoading(false);
      return;
    }
    const timeout = window.setTimeout(() => {
      sessionStorage.setItem("good-times-intro", "seen");
      setLoading(false);
    }, 3380);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!loading) return null;
  return (
    <div
      className="intro fixed inset-0 z-50 grid place-items-center"
      aria-hidden="true"
    >
      <div className="intro-stack relative aspect-[3/4]">
        {[0, 1, 2, 3, 4].map((index) => (
          <div
            key={index}
            className="intro-card absolute inset-0 overflow-hidden"
            style={{ "--card-index": index } as CSSProperties}
          >
            <ImageAsset file={`loader-${index}.webp`} eager />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Navigation() {
  const [active, setActive] = useState("");
  const [linksVisible, setLinksVisible] = useState(true);
  const lenis = useRef<Lenis | null>(null);
  const navLinks = useRef<HTMLDivElement>(null);

  function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    const hash = event.currentTarget.hash;
    const section = document.getElementById(hash.slice(1));
    if (!section || !lenis.current) return;
    event.preventDefault();
    if (location.hash !== hash) history.pushState(null, "", hash);
    lenis.current.scrollTo(section);
  }

  useEffect(() => {
    const scroller = new Lenis({ autoRaf: true, stopInertiaOnNavigate: true });
    lenis.current = scroller;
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
      lenis.current = null;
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
      <div className="nav-blur" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((layer) => (
          <div key={layer} />
        ))}
      </div>
      <nav
        className="navigation pointer-events-none fixed top-0 left-0 z-10 h-18 w-full"
        aria-label="Main navigation"
      >
        <div className="navigation-inner relative mx-auto flex w-full max-w-7xl items-center justify-between">
          {/* biome-ignore lint/a11y/useValidAnchor: The fragment link scrolls to an existing section and updates the URL. */}
          <a
            className="logo grid h-9 w-21 items-center"
            href="#top"
            aria-label="Good Times, back to top"
            onClick={scrollToSection}
          >
            <ImageAsset file="logo.svg" eager />
          </a>
          <div
            className="nav-links flex whitespace-nowrap"
            data-visible={linksVisible}
            ref={navLinks}
          >
            <div
              className="nav-indicator-track pointer-events-none absolute inset-0 overflow-hidden"
              aria-hidden="true"
            >
              <span className="nav-indicator" />
            </div>
            {navigation.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={scrollToSection}
                aria-current={active === id ? "location" : undefined}
              >
                <MovingLabel>{label}</MovingLabel>
              </a>
            ))}
          </div>
          <MagneticAction small href="#bottom" onClick={scrollToSection}>
            Get the app
          </MagneticAction>
        </div>
      </nav>
    </>
  );
}

export function DownloadButtons() {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [androidHint, setAndroidHint] = useState(false);
  const opened = useRef(false);

  function openDownload(event: MouseEvent<HTMLAnchorElement>) {
    if (navigator.maxTouchPoints > 0 && matchMedia("(pointer: coarse)").matches)
      return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    event.preventDefault();
    dialog.current?.showModal();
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
    <div className="actions">
      <MagneticAction href={appStore} onClick={openDownload}>
        Download for iPhone
      </MagneticAction>
      <div
        className="android"
        onPointerMove={(event) => {
          if (event.pointerType === "touch") return;
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            "--hint-x",
            `${event.clientX - bounds.left + 8}px`,
          );
          event.currentTarget.style.setProperty(
            "--hint-y",
            `${event.clientY - bounds.top + 16}px`,
          );
        }}
      >
        <button
          className="action secondary"
          type="button"
          aria-label="Download for Android, coming soon"
          onClick={() => setAndroidHint((value) => !value)}
          onBlur={() => setAndroidHint(false)}
          onPointerLeave={() => setAndroidHint(false)}
        >
          <MovingLabel>Download for Android</MovingLabel>
        </button>
        {androidHint && <output className="android-hint">Coming soon</output>}
        <span className="android-pointer" aria-hidden="true">
          Coming soon
        </span>
      </div>
      <dialog
        ref={dialog}
        className="download-dialog"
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
        <div className="download-card relative w-80 max-w-full rounded-[32px] bg-surface text-center">
          <button
            className="download-close"
            type="button"
            aria-label="Close"
            onClick={() => void closeDownload()}
          >
            <span aria-hidden="true" />
          </button>
          <ImageAsset file="app-qr.svg" />
          <h2 id={titleId}>Scan to download</h2>
          <p>
            Point your iPhone camera at the code to get Good Times from the App
            Store.
          </p>
          <a href={appStore} className="action">
            View in the App Store
          </a>
        </div>
      </dialog>
    </div>
  );
}

export function HeroImage() {
  return (
    <>
      <picture className="hero-image">
        <source media="(max-width: 767px)" srcSet={asset("hero-mobile.webp")} />
        <ImageAsset file="hero-bg.webp" eager />
      </picture>
      <div className="hero-leak top" />
      <div className="hero-leak warm" />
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

const problemWords = ["meditate", "write", "journal", "stretch"];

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
    <h2 className="problem-heading" ref={headline}>
      <span data-word-shift>You meant to</span>{" "}
      <br className="problem-break before-word" />
      <span className="problem-word" ref={slot} data-word-shift>
        <span className="problem-word-sizer" aria-hidden="true">
          {problemWords[0]}
        </span>
        {problemWords.map((word, index) => (
          <span
            className="problem-word-value"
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
      <span data-word-shift>but</span>{" "}
      <br className="problem-break after-but" />
      <span data-word-shift>you&apos;re</span>{" "}
      <br className="problem-break after-youre" />
      watching reels <br className="problem-break after-reels" />
      instead. <br className="problem-break after-instead" />
      Again.
    </h2>
  );
}

export function IdeaWash() {
  const shapes = [
    ["left", "vector22.webp"],
    ["right", "vector22.webp"],
    ["center", "ellipse5.webp"],
    ["lower", "ellipse1.webp"],
    ["upper", "ellipse2.webp"],
    ["outer", "ellipse4.webp"],
  ];
  return (
    <div className="idea-wash" aria-hidden="true">
      {shapes.map(([position, file]) => (
        <div key={position}>
          <ImageAsset file={file} />
        </div>
      ))}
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
    <section className="problem relative" ref={section}>
      <div className="problem-intro relative flex flex-col items-center justify-center gap-12">
        <ProblemHeadline rotation={rotation} />
        <div className="problem-small" ref={small} />
      </div>
      <div className="problem-large" ref={large} />
      <div className="problem-video absolute overflow-hidden" ref={video}>
        <BackgroundVideo
          visible={visible}
          file="doomscrolling.mp4"
          poster="doomscrolling-poster.webp"
        />
      </div>
    </section>
  );
}

const activities = [
  ["Open something you saved", "01-open-something-you-saved"],
  ["Pick up a book", "02-pick-up-a-book"],
  ["Check-in with your finances", "03-check-in-with-your-finances"],
  ["Create your soundtrack", "04-create-your-soundtrack"],
  ["Sit and breathe", "03-sit-and-breathe", "05-sit-and-breathe"],
  ["Send a “thank you”", "06-send-a-thank-you"],
  ["Do a quick stretch", "01-do-a-quick-stretch", "07-do-a-quick-stretch"],
  ["Do a 5-minute workout", "08-do-a-5-minute-workout"],
  [
    "Return to your writing",
    "02-return-to-your-writing",
    "09-return-to-your-writing",
  ],
  ["Reach out to a friend", "10-reach-out-to-a-friend"],
  ["Clear a corner now", "05-clear-a-corner", "11-clear-a-corner"],
];

export function Activities() {
  const [angles, setAngles] = useState([0, 1, 2, 3, 4, 5, -5, -4, -3, -2, -1]);
  const [index, setIndex] = useState(0);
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
  return (
    <section
      className="activities text-center"
      aria-roledescription="carousel"
      aria-label="Things worth doing"
    >
      <div className="activities-head mx-auto max-w-3xl">
        <h2>What if things worth doing were just as easy to reach?</h2>
        <p>
          Open the app and see the things you actually wanted to spend time on.
        </p>
      </div>
      <div className="slider relative touch-pan-y">
        <div className="slide-track relative mx-auto">
          {activities.map(([title, file, blur = file], item) => (
            <article
              key={file}
              aria-hidden={item !== index}
              className="slide absolute inset-0 flex items-end overflow-hidden text-left text-foreground-on-dark"
              style={
                {
                  "--angle": angles[item],
                  "--slide-duration":
                    Math.abs(angles[item]) >= 5 ? "0ms" : "1000ms",
                } as CSSProperties
              }
            >
              <ResponsiveImage className="slide-image" file={`${file}.webp`} />
              <div className="slide-label">
                {[1, 2, 3].map((layer) => (
                  <div className={`slide-blur blur-${layer}`} key={layer}>
                    <ImageAsset file={`${blur}-blur${layer}.webp`} />
                  </div>
                ))}
                <h3>{title}</h3>
              </div>
            </article>
          ))}
        </div>
        <div className="slider-controls relative flex justify-center gap-4">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => move(-1)}
          >
            <ImageAsset file="previous.svg" />
          </button>
          <button type="button" aria-label="Next slide" onClick={() => move(1)}>
            <ImageAsset file="next.svg" />
          </button>
        </div>
      </div>
    </section>
  );
}

const stepData = [
  [
    "Add meaningful actions",
    "Create cards for things worth doing.",
    "add-your-actions.webp",
    "The app's My Actions screen before anything has been added, with a button to create your first action.",
  ],
  [
    "Browse your stack",
    "When the time comes, pick one based on mood and energy.",
    "pick-one-moment.webp",
    "A list of saved actions, each with a photograph, the time spent all time and this week, and a progress ring.",
  ],
  [
    "Start the timer",
    "Even a few minutes count. Sessions quickly add up over time.",
    "start-small-session.webp",
    "A running session for a quick stretch, showing a timer at one minute fourteen and a pause button.",
  ],
];

export function Steps() {
  const [active, setActive] = useState(0);
  return (
    <section className="steps" id="how-it-works">
      <div className="steps-layout mx-auto grid max-w-[1112px] gap-x-14">
        <h2>Just three simple steps</h2>
        <div className="step-list" role="tablist" aria-label="How it works">
          {stepData.map(([title, description], index) => (
            <button
              key={title}
              type="button"
              id={`step-tab-${index + 1}`}
              role="tab"
              aria-selected={active === index}
              aria-controls={`step-panel-${index + 1}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
            >
              <span className="step-title">
                <span className="step-number">0{index + 1}</span>
                {title}
              </span>
              <span className="step-description">{description}</span>
            </button>
          ))}
        </div>
        <div className="step-stage relative isolate aspect-[520/636] overflow-hidden rounded-[32px]">
          <div className="step-wash" aria-hidden="true">
            <ImageAsset file="steps-wash.webp" />
            <ImageAsset file="steps-wash.webp" />
          </div>
          {stepData.map(([title, , file, alt], index) => (
            <div
              key={title}
              className="step-panel absolute inset-0 grid place-items-center"
              role="tabpanel"
              id={`step-panel-${index + 1}`}
              aria-labelledby={`step-tab-${index + 1}`}
              aria-hidden={active !== index}
              data-active={active === index}
            >
              <ResponsiveImage className="step-phone" file={file} alt={alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const notifications = [
  "Ada just started stretching",
  "Sam is reading, 20 minutes in",
  "Mia just finished a session",
  "Theo started a quick workout",
];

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
    <section className="social" ref={section} id="features">
      <div className="social-frame relative isolate mx-auto aspect-[8/5] max-w-7xl overflow-hidden rounded-[32px] bg-surface-dark text-foreground-on-dark">
        <BackgroundVideo
          className="social-video"
          visible={visible}
          file={mobile ? "social-bg-mobile.mp4" : "social-bg.mp4"}
          poster="social-bg-poster.webp"
        />
        <div className="social-content grid">
          <div>
            <h2>You don&apos;t have to do it alone</h2>
            <p>
              Invite friends, family or teammates to an action. See when others
              are adding time. No likes or follower counts. Just nudges towards
              a meaningful goal.
            </p>
          </div>
          <div className="notifications relative h-[122px]" aria-hidden="true">
            {notifications.map((text, index) => (
              <div
                className="notification absolute inset-x-0 top-0 flex items-center"
                key={text}
                data-depth={
                  (index - message + notifications.length) %
                  notifications.length
                }
                style={
                  {
                    "--depth":
                      (index - message + notifications.length) %
                      notifications.length,
                  } as CSSProperties
                }
              >
                <span className="notification-icon">
                  <ImageAsset file="app-icon-glyph.svg" />
                </span>
                <div>
                  <b>Good Times</b>
                  <br />
                  {text}
                </div>
                <span className="notification-time">now</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  [
    "Three kinds of timers",
    "Stopwatch, countdown and intervals help you stay focused.",
    "phone-timer.webp",
  ],
  [
    "Simple actions",
    "Add a title and background image, done.",
    "phone-activities.webp",
  ],
  [
    "Time adds up",
    "With every session you reclaim agency over your life.",
    "phone-time.webp",
  ],
];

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

  return (
    <section className="features text-center" id="features-section">
      <div className="features-head">
        <h2>Actually, it&apos;s very simple</h2>
        <p>Just enough features to help you on your journey.</p>
      </div>
      <div className="feature-grid mx-auto grid max-w-7xl" ref={frame}>
        {features.map(([title, body, phone], index) => (
          <article
            className="feature isolate flex flex-col overflow-hidden text-left"
            key={title}
          >
            <div className="feature-media relative">
              <ImageAsset
                className="feature-landscape"
                file={`card${index + 1}-bg.webp`}
              />
              <ImageAsset className="feature-phone" file={phone} />
              <ImageAsset
                className="feature-landscape foreground"
                file={`card${index + 1}-fg.webp`}
              />
            </div>
            <div className="feature-copy relative">
              <h3>{title}</h3>
              <p>{body}</p>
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
    <footer className="site-footer mx-auto mt-20 max-w-7xl text-left text-foreground-on-dark">
      <ImageAsset className="footer-wordmark" file="good-times-wordmark.svg" />
      <div className="footer-bottom mt-10 flex items-center justify-between">
        <nav aria-label="Footer">
          <a href="/privacy">Privacy policy</a>
          <a href="/terms">Terms of service</a>
          <a href="/support">Support</a>
          <a href="/changelog">Changelog</a>
        </nav>
        <p>
          © {year} Achim Rothe,{" "}
          <a href="https://mateo.works">Mateo Szymkowicz</a>
        </p>
      </div>
    </footer>
  );
}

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
      className="closing relative isolate overflow-hidden text-center"
      id="bottom"
      ref={region}
    >
      <div className="closing-wash" aria-hidden="true">
        {[1, 2].map((layer) => (
          <div key={layer}>
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet={asset(`closing-wash-${layer}-phone.webp`)}
              />
              <ImageAsset file={`closing-wash-${layer}.webp`} />
            </picture>
          </div>
        ))}
      </div>
      <div className="closing-floor" aria-hidden="true" />
      <ImageAsset className="closing-mark" file="closing-mark.svg" />
      <section className="closing-cta mx-auto max-w-3xl">
        <h2>Start your first session right away</h2>
        <p>
          Give it a try with something you want to do but struggle to follow
          through on.
          <br />
          Add the action. Start the timer. Make it happen.
        </p>
        <DownloadButtons />
      </section>
      <Footer />
    </div>
  );
}
