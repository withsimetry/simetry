"use client";

import type { MouseEvent, PointerEvent } from "react";
import { MovingLabel } from "@/components/common/moving-label";
import { actionClass } from "@/lib/action-class";
import { clamp } from "@/lib/math";

export function MagneticAction({
  children,
  href,
  small = false,
  stretch = false,
  onAccent = false,
  onClick,
}: {
  children: string;
  href: string;
  small?: boolean;
  stretch?: boolean;
  onAccent?: boolean;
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
          onAccent,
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
