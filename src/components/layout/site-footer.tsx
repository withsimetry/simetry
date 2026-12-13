"use client";

import { useEffect, useState } from "react";

export function SiteFooter() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="mx-auto mt-20 max-w-7xl text-left text-foreground-on-dark">
      <div className="mx-auto grid aspect-[648/320] w-[min(648px,100%)] place-items-center text-[clamp(64px,15vw,220px)] leading-none tracking-[-0.075em]">
        {/* Simetry */}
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
