"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";

export function DocumentContents({ links }: { links: [string, string][] }) {
  const { t } = useI18n();
  const [active, setActive] = useState(links[0]?.[0]);

  useEffect(() => {
    let frame = 0;

    function update() {
      let current = links[0]?.[0];
      for (const [id] of links) {
        const section = document.getElementById(id);
        if (!section) continue;
        const margin = Number.parseFloat(
          getComputedStyle(section).scrollMarginTop,
        );
        if (section.getBoundingClientRect().top > margin + 1) break;
        current = id;
      }
      // On short pages the browser can reach the end before the target
      // reaches its scroll margin.
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1;
      const hash = window.location.hash.slice(1);
      const target = links.some(([id]) => id === hash)
        ? document.getElementById(hash)
        : null;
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
    <aside className="sticky top-8 max-h-[calc(100svh-64px)] overflow-y-auto max-[991px]:static max-[991px]:max-h-none">
      <p className="mb-4 text-base text-foreground-muted">
        {t.documents.onThisPage}
      </p>
      <nav aria-label={t.documents.onThisPage} className="grid">
        {links.map(([id, title]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className="border-l border-divider py-[7px] pl-4 text-sm leading-snug text-foreground-secondary transition-colors duration-[250ms] hover:border-foreground hover:text-foreground aria-[current]:border-foreground aria-[current]:text-foreground"
          >
            {title}
          </a>
        ))}
      </nav>
    </aside>
  );
}
