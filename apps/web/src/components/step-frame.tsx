import type { ReactNode, Ref } from "react";
import { ChevronLeft } from "./icons";

/** One question at a time, laid out as in the mobile app: the way back and
 * the progress, the question, and the action resting at the bottom. */
export function StepFrame({
  box,
  back,
  label,
  progress,
  footer,
  children,
}: {
  box?: Ref<HTMLDivElement>;
  back?: { label: string; run?: () => void };
  /** What the progress is of. */
  label: string;
  progress?: { at: number; of: number; parts?: boolean };
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-1 flex-col px-6 lg:my-auto lg:h-[min(800px,calc(100svh-88px))] lg:min-h-0 lg:flex-none lg:pb-4">
      {(back || progress) && (
        <div className="flex h-12 shrink-0 items-center gap-4">
          {back && (
            <button
              type="button"
              aria-label={back.label}
              disabled={!back.run}
              onClick={back.run}
              className="-ml-1 grid size-11 shrink-0 place-items-center rounded-full bg-surface-muted transition-colors hover:bg-divider/70"
            >
              <ChevronLeft size={20} />
            </button>
          )}
          {progress?.parts && (
            <div
              className="flex flex-1 gap-1.5 pr-2"
              role="progressbar"
              aria-label={label}
              aria-valuemin={0}
              aria-valuenow={progress.at}
              aria-valuemax={progress.of}
            >
              {Array.from({ length: progress.of }, (_, i) => i).map((i) => (
                <span
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i < progress.at ? "bg-accent" : "bg-surface-muted"}`}
                />
              ))}
            </div>
          )}
          {progress && !progress.parts && (
            <progress
              aria-label={label}
              className="block h-2 flex-1 appearance-none overflow-hidden rounded-full bg-accent-soft [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-accent [&::-webkit-progress-bar]:bg-accent-soft [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-accent [&::-webkit-progress-value]:transition-[width] [&::-webkit-progress-value]:duration-300"
              max={progress.of}
              value={progress.at}
            />
          )}
        </div>
      )}
      <div
        ref={box}
        className="-mx-6 flex min-h-0 flex-1 flex-col px-6 pt-5 pb-6 lg:overflow-y-auto lg:overscroll-contain"
      >
        {children}
      </div>
      {footer && (
        <div className="sticky bottom-0 z-10 -mx-6 shrink-0 bg-canvas px-6 pt-3 pb-[calc(1.25rem+env(safe-area-inset-bottom))] lg:static lg:pb-3 [@media(max-height:480px)]:static">
          {footer}
        </div>
      )}
    </div>
  );
}
