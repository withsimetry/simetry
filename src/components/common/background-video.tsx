"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/assets";
import { prefersReducedMotion } from "@/lib/motion";

export function BackgroundVideo({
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
    if (!visible || prefersReducedMotion()) {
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
