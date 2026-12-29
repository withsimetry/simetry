"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";

export function SiteFooter() {
  const { t, path } = useI18n();
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="mx-auto max-w-7xl text-left text-foreground-secondary">
      <div className="flex items-center justify-between gap-4 max-[991px]:flex-col max-[991px]:items-start min-[768px]:max-[991px]:gap-4.5 max-[767px]:gap-5">
        <nav
          className="flex flex-wrap gap-x-6 gap-y-2 whitespace-nowrap max-[767px]:whitespace-normal max-[767px]:[grid-template-columns:auto_auto] max-[767px]:grid max-[767px]:gap-x-6 max-[767px]:gap-y-2"
          aria-label={t.footer.label}
        >
          <a className="hover:underline" href={path("/privacy")}>
            {t.footer.privacy}
          </a>
          <a className="hover:underline" href={path("/terms")}>
            {t.footer.terms}
          </a>
          <a className="hover:underline" href={path("/community")}>
            {t.footer.guidelines}
          </a>
          <a className="hover:underline" href={path("/support")}>
            {t.footer.support}
          </a>
          <a className="hover:underline" href={path("/child-safety")}>
            {t.footer.childSafety}
          </a>
          <a className="hover:underline" href={path("/changelog")}>
            {t.footer.updates}
          </a>
        </nav>
        <p className="whitespace-nowrap text-base">© {year} Simetry</p>
      </div>
    </footer>
  );
}
