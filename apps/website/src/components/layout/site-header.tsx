"use client";

import Lenis from "lenis";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/common/brand-logo";
import { LanguagePicker } from "@/components/common/language-picker";
import { MagneticAction } from "@/components/common/magnetic-action";
import { MovingLabel } from "@/components/common/moving-label";
import { sectionLinks } from "@/data/navigation";
import { useI18n } from "@/i18n/client";
import { scrollToSection } from "@/lib/scroll-to-section";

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

export function SiteHeader() {
  const { t } = useI18n();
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
      for (const id of [...sectionLinks.map(([key]) => key), "bottom"]) {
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
      // Hidden while parked outside, or its edge shows inside the padding.
      list.style.setProperty(
        "--nav-indicator-opacity",
        currentLink ? "1" : "0",
      );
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
        aria-label={t.header.mainNavigation}
      >
        <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between">
          {/* biome-ignore lint/a11y/useValidAnchor: The fragment link scrolls to an existing section and updates the URL. */}
          <a
            className="pointer-events-auto flex h-9 items-center"
            href="#top"
            aria-label={t.header.backToTop}
            onClick={scrollToSection}
          >
            <BrandLogo className="h-[30px] max-[420px]:h-[26px]" />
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
              <span className="nav-indicator absolute top-[3px] left-0 h-8 w-[var(--nav-indicator-width,34px)] translate-x-[var(--nav-indicator-x,-31px)] rounded-[32px] [border:var(--glass-line)] bg-surface opacity-[var(--nav-indicator-opacity,0)] shadow-[var(--glass-shadow)] transition-[transform,width,opacity] duration-[1120ms] ease-[var(--nav-indicator-ease)]" />
            </div>
            {sectionLinks.map(([id, key]) => (
              <a
                key={id}
                href={`#${id}`}
                className="group pointer-events-auto relative h-8 rounded-full px-3 text-sm leading-8 text-foreground-secondary max-[420px]:px-1.5 max-[365px]:px-1 max-[365px]:text-[13px] aria-[current]:text-foreground"
                onClick={scrollToSection}
                aria-current={active === id ? "location" : undefined}
              >
                <MovingLabel>{t.header[key]}</MovingLabel>
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <LanguagePicker to="/" />
            <MagneticAction small href="#campuses" onClick={scrollToSection}>
              {t.header.getApp}
            </MagneticAction>
          </div>
        </div>
      </nav>
    </>
  );
}
