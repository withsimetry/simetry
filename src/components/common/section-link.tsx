"use client";

import type { ReactNode } from "react";
import { scrollToSection } from "@/lib/scroll-to-section";

/** A quiet text link that scrolls to a section of the page. */
export function SectionLink({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <a
      className="pointer-events-auto inline-flex min-h-11 items-center gap-1.5 text-[15px] underline-offset-4 hover:underline"
      href={`#${id}`}
      onClick={scrollToSection}
    >
      {children}
    </a>
  );
}
