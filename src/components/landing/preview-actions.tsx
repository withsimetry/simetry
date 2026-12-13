"use client";

import { useId, useRef } from "react";
import { MagneticAction } from "@/components/common/magnetic-action";
import { MovingLabel } from "@/components/common/moving-label";
import { actionClass } from "@/lib/action-class";
import { prefersReducedMotion } from "@/lib/motion";
import { scrollToSection } from "@/lib/scroll-to-section";

export function PreviewActions() {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const opened = useRef(false);

  function openStatus() {
    const element = dialog.current;
    if (!element || element.open) return;
    element.showModal();
    opened.current = true;
  }

  async function closeDownload() {
    const element = dialog.current;
    if (!element || !opened.current) return;
    opened.current = false;
    const animated = !prefersReducedMotion();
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
    <div className="flex flex-col justify-center gap-4 max-[767px]:w-full md:flex-row">
      <MagneticAction stretch href="#how-it-works" onClick={scrollToSection}>
        See how it works
      </MagneticAction>
      <button
        className={actionClass({
          secondary: true,
          className: "max-[767px]:w-full",
        })}
        type="button"
        onClick={openStatus}
      >
        <MovingLabel>Release status</MovingLabel>
      </button>
      <dialog
        ref={dialog}
        className="download-dialog max-h-[calc(100dvh-20px)] max-w-[calc(100vw-32px)] overflow-visible border-0 bg-transparent p-0 text-inherit"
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
        <div className="download-card relative w-80 max-w-full rounded-[32px] bg-surface px-7 pt-[42px] pb-8 text-center shadow-[var(--glass-shadow)]">
          <button
            className="absolute top-5 right-5 grid h-[27px] w-[27px] place-items-center rounded-[7px] hover:bg-surface-muted"
            type="button"
            aria-label="Close"
            onClick={() => void closeDownload()}
          >
            <span
              aria-hidden="true"
              className="relative before:absolute before:h-px before:w-5 before:bg-current before:![transform:translate(-50%,-50%)_rotate(45deg)] before:content-[''] after:absolute after:h-px after:w-5 after:bg-current after:![transform:translate(-50%,-50%)_rotate(-45deg)] after:content-['']"
            />
          </button>
          <h2
            id={titleId}
            className="mt-[10px] text-[26px] leading-[1.12] tracking-[-0.02em]"
          >
            Still in the works
          </h2>
          <p className="mt-3 mb-5 text-base leading-6">
            You’re looking at a concept preview of Simetry. Campus sign-ups and
            app downloads aren’t open yet.
          </p>
          <button
            type="button"
            className={actionClass({
              size: "min-h-[50px] min-w-0 rounded-2xl px-[25px]",
            })}
            onClick={() => void closeDownload()}
          >
            Back to the preview
          </button>
        </div>
      </dialog>
    </div>
  );
}
