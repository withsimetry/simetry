"use client";

import { useEffect, useState } from "react";

export function DocumentContents({ links }: { links: string[][] }) {
  const [active, setActive] = useState(links[0]?.[0]);

  useEffect(() => {
    const sections = links.map(([href]) =>
      document.getElementById(href.slice(1)),
    );
    let frame = 0;

    function update() {
      let current = links[0]?.[0];
      for (const [index, section] of sections.entries()) {
        if (!section) continue;
        const margin = Number.parseFloat(
          getComputedStyle(section).scrollMarginTop,
        );
        if (section.getBoundingClientRect().top > margin + 1) break;
        current = links[index][0];
      }
      // On short pages the browser can reach the end before the target
      // reaches its scroll margin.
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1;
      const hash = window.location.hash;
      const targetIndex = links.findIndex(([href]) => href === hash);
      const target = sections[targetIndex];
      if (atEnd && target) {
        const top = target.getBoundingClientRect().top;
        if (top >= 0 && top < window.innerHeight) current = hash;
      }
      setActive(current);
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [links]);

  return (
    <aside className="sticky top-[calc(40*var(--page-unit))] max-[991px]:static">
      <p className="mb-[calc(16*var(--page-unit))] text-[calc(14*var(--page-unit))] tracking-normal">
        On this page
      </p>
      <nav aria-label="On this page" className="grid">
        {links.map(([href, title]) => (
          <a
            key={href}
            href={href}
            aria-current={active === href ? "location" : undefined}
            className="border-l border-[rgb(var(--scrim-rgb)/10%)] py-[calc(7*var(--page-unit))] pr-[calc(7*var(--page-unit))] pl-[calc(14*var(--page-unit))] text-[calc(14*var(--page-unit))] tracking-normal text-foreground-secondary transition-[color,border-color] duration-[250ms] ease-[var(--page-ease)] hover:border-foreground hover:text-foreground aria-[current]:border-foreground aria-[current]:text-foreground"
          >
            {title}
          </a>
        ))}
      </nav>
    </aside>
  );
}
