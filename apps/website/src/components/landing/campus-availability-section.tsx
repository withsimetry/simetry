"use client";

import Image from "next/image";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { MovingLabel } from "@/components/common/moving-label";
import { CampusWaitlist } from "@/components/landing/campus-waitlist";
import type { CampusCountry } from "@/data/campuses";
import { useI18n } from "@/i18n/client";
import { fill } from "@/i18n/fill";
import { actionClass } from "@/lib/action-class";
import { prefersReducedMotion } from "@/lib/motion";

// The widest a row may get from 768px, so a list does not end on a lone mark:
// ten sit five to a row, thirty-six four to a row, and six three to a row.
const rowWidths = {
  5: "min-[768px]:max-w-[960px]",
  4: "min-[768px]:max-w-[760px]",
  3: "min-[768px]:max-w-[560px]",
};

function rowWidth(count: number) {
  const sizes = [5, 4, 3] as const;
  const perRow =
    sizes.find((size) => count % size === 0) ??
    sizes.find((size) => count % size !== 1) ??
    5;
  return rowWidths[perRow];
}

export function CampusAvailabilitySection({
  countries,
  waitlist,
}: {
  countries: CampusCountry[];
  waitlist: boolean;
}) {
  const words = useI18n().t.campuses;
  // The list comes with English country names; ours come by code.
  const countryViews = countries.map(({ universities, code }) => {
    const name = words.countries[code as keyof typeof words.countries];
    return {
      code,
      name,
      universities: universities.map((university) => ({
        ...university,
        country: name,
      })),
    };
  });
  const campusViews = [
    {
      code: null,
      name: words.all,
      universities: countryViews.flatMap(({ universities }) => universities),
    },
    ...countryViews,
  ];
  const [selected, setSelected] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuAbove, setMenuAbove] = useState(false);
  const picker = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const country = campusViews[selected];
  const logos = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = logos.current;
    if (!strip || prefersReducedMotion()) return;
    if (strip.getBoundingClientRect().top < window.innerHeight) return;

    strip.dataset.reveal = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        strip.dataset.reveal = "visible";
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(strip);
    return () => {
      observer.disconnect();
      delete strip.dataset.reveal;
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    menu.current
      ?.querySelector<HTMLButtonElement>('[aria-checked="true"]')
      ?.focus();

    function dismissOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !picker.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
    };
  }, [menuOpen]);

  function openMenu() {
    const bounds = trigger.current?.getBoundingClientRect();
    const height = window.innerHeight;
    setMenuAbove(
      Boolean(
        bounds &&
          height - bounds.bottom < Math.min(340, height * 0.45) &&
          bounds.top > height - bounds.bottom,
      ),
    );
    setMenuOpen(true);
  }

  function closeMenu() {
    trigger.current?.focus();
    setMenuOpen(false);
  }

  function handleMenuKey(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const count = campusViews.length;
    let next: number;
    switch (event.key) {
      case "ArrowUp":
        next = (index - 1 + count) % count;
        break;
      case "ArrowDown":
        next = (index + 1) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      case "Escape":
        event.preventDefault();
        closeMenu();
        return;
      case "Tab":
        closeMenu();
        return;
      default:
        return;
    }
    event.preventDefault();
    menu.current?.querySelectorAll("button")[next]?.focus();
  }

  // The dropdown can open above or below its trigger, so its resting
  // (closed) slide direction and transform-origin flip accordingly; once
  // open both states converge on the same settled transform.
  const menuPositionClass = menuAbove
    ? "top-auto bottom-[calc(100%+8px)] origin-bottom"
    : "bottom-auto top-[calc(100%+8px)] origin-top";
  const menuVisibilityClass = menuOpen
    ? "visible pointer-events-auto translate-y-0 scale-100 opacity-100"
    : menuAbove
      ? "invisible pointer-events-none translate-y-2 scale-[0.97] opacity-0"
      : "invisible pointer-events-none -translate-y-2 scale-[0.97] opacity-0";

  return (
    <section
      id="campuses"
      aria-labelledby="campuses-title"
      className="scroll-mt-[72px] overflow-x-clip px-[var(--gutter)] py-[var(--section-space)] text-center"
    >
      <div className="mx-auto max-w-7xl">
        <header>
          <h2 id="campuses-title">{words.title}</h2>
          <p className="text-foreground-secondary mx-auto mt-3 max-w-[28rem] text-balance text-base md:mt-4 md:text-lg">
            {words.body}
          </p>
        </header>

        <div
          className="group/picker relative z-[2] mx-auto mt-6 w-fit md:mt-8"
          data-open={menuOpen}
          ref={picker}
        >
          <button
            className={actionClass({ secondary: true, className: "gap-2.5" })}
            type="button"
            ref={trigger}
            aria-label={fill(words.countryButton, { name: country.name })}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-controls="campus-country-menu"
            onClick={() => {
              if (menuOpen) closeMenu();
              else openMenu();
            }}
            onKeyDown={(event) => {
              if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
              event.preventDefault();
              openMenu();
            }}
          >
            <CountryFlag code={country.code} />
            <MovingLabel>{country.name}</MovingLabel>
            <span
              aria-hidden="true"
              className="ml-auto block h-[7px] w-[7px] shrink-0 -translate-y-0.5 rotate-45 border-r-[1.5px] border-b-[1.5px] border-current transition-transform duration-300 ease-[var(--ease-roll)] group-data-[open=true]/picker:translate-y-0.5 group-data-[open=true]/picker:rotate-[225deg]"
            />
          </button>
          <div
            className={`absolute left-1/2 z-[2] max-h-[min(340px,45svh)] w-max min-w-[192px] -translate-x-1/2 overflow-y-auto overscroll-contain rounded-2xl border border-[rgb(var(--scrim-rgb)/10%)] bg-surface p-[5px] shadow-[0_12px_32px_rgb(var(--shadow-rgb)/12%)] transition-[opacity,visibility,translate,scale] duration-300 ease-[var(--ease-roll)] motion-reduce:[transition-delay:0s] ${menuPositionClass} ${menuVisibilityClass}`}
            id="campus-country-menu"
            role="menu"
            aria-label={words.choose}
            inert={!menuOpen}
            data-lenis-prevent
            ref={menu}
          >
            {campusViews.map(({ code, name }, index) => (
              <button
                key={name}
                type="button"
                role="menuitemradio"
                aria-checked={selected === index}
                tabIndex={-1}
                className="flex min-h-10 w-full items-center gap-3 rounded-[10px] px-3 text-left text-[15px] transition-colors duration-200 ease-[var(--ease-roll)] hover:bg-surface-muted aria-checked:bg-surface-muted aria-checked:text-accent-deep focus-visible:-outline-offset-2"
                onClick={() => {
                  setSelected(index);
                  closeMenu();
                }}
                onKeyDown={(event) => handleMenuKey(event, index)}
              >
                <CountryFlag code={code} />
                {name}
                {selected === index && (
                  <span
                    aria-hidden="true"
                    className="mr-1 ml-auto block h-[9px] w-[5px] shrink-0 -translate-y-px rotate-45 border-r-[1.5px] border-b-[1.5px] border-current"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div
          className="relative mx-auto mt-7 mb-6 w-[min(100%,1040px)] [overflow:clip] [overflow-clip-margin:120px] transition-opacity delay-[60ms] duration-[600ms] ease-[cubic-bezier(0.19,1,0.22,1)] data-[reveal=waiting]:opacity-0 motion-reduce:data-[reveal]:opacity-100 motion-reduce:data-[reveal]:delay-0 md:mt-10 md:mb-8"
          ref={logos}
        >
          {campusViews.map(({ code, name, universities }, index) => (
            <section
              key={name}
              className="[grid-area:1/1] grid min-w-0 place-items-center opacity-0 pointer-events-none transition-[opacity] [transition-duration:var(--step-crossfade)] aria-[hidden=true]:absolute aria-[hidden=true]:inset-0 aria-[hidden=false]:z-[1] aria-[hidden=false]:opacity-100 aria-[hidden=false]:pointer-events-auto data-[all=true]:items-start"
              data-all={code === null}
              aria-label={
                code ? fill(words.inCountry, { name }) : words.allUniversities
              }
              aria-hidden={selected !== index}
            >
              <ul
                className={`mx-auto my-0 flex w-full list-none flex-wrap items-center justify-center gap-x-4 gap-y-7 p-0 min-[768px]:gap-x-10 min-[768px]:gap-y-12 ${rowWidth(universities.length)}`}
              >
                {universities.map(({ id, name, short, logo, country }) => (
                  <li className="flex min-w-0" key={id}>
                    <button
                      type="button"
                      className="group relative inline-flex items-center justify-center rounded-xl"
                      aria-label={code === null ? `${name}, ${country}` : name}
                    >
                      {/* The same box for every mark, so a long wordmark does
                          not outgrow a crest. */}
                      <span className="flex h-12 w-24 items-center justify-center md:h-16 md:w-40">
                        {logo ? (
                          <Image
                            src={`/campuses/${logo}.png`}
                            width={160}
                            height={64}
                            className="block h-full w-full object-contain"
                            // The button's label names it for screen
                            // readers; this is for image search.
                            alt={fill(words.logoAlt, { name })}
                          />
                        ) : (
                          <span className="text-base font-medium">{short}</span>
                        )}
                      </span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 z-[3] w-max max-w-[200px] -translate-x-1/2 translate-y-1.5 rounded-2xl bg-surface-glass px-3.5 py-2 text-center text-[13px] leading-[1.3] text-foreground opacity-0 invisible shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/10%),var(--glass-shadow)] backdrop-blur-[8px] transition-[opacity,visibility,translate] duration-200 ease-[var(--ease-roll)] [text-wrap:balance] [overflow-wrap:anywhere] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus:visible group-focus:translate-y-0 group-focus:opacity-100 md:px-4 md:py-2.5 md:text-sm"
                      >
                        {name}
                        {code === null && (
                          <span className="text-foreground-muted mt-0.5 block text-xs">
                            {country}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        {waitlist && <CampusWaitlist />}
      </div>
    </section>
  );
}

function CountryFlag({ code }: { code: string | null }) {
  if (code === null) {
    return (
      <span
        className="block h-4 w-6 shrink-0 text-center text-base leading-4"
        aria-hidden="true"
      >
        🌐
      </span>
    );
  }
  return (
    <Image
      className="h-4 w-6 shrink-0 object-contain"
      src={`/flags/${code.toLowerCase()}.png`}
      alt=""
      width={24}
      height={16}
      unoptimized
    />
  );
}
