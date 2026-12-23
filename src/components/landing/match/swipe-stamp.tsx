import { useI18n } from "@/i18n/client";

// The badges on the app's swipe card (discovery/ui/swipe_card.dart), with its
// HugeIcons glyphs: they grow in with the pull and are fully there at the
// distance where letting go decides.
const HEART =
  "M2 8.69444C2 13.0348 7.58942 17.858 10.4107 19.9677C11.3601 20.6776 12.6399 20.6776 13.5893 19.9677C16.4106 17.858 22 13.0348 22 8.69444C22 5.82563 19.8947 3.5 17 3.5C15.5 3.5 14 4 12 6C10 4 8.5 3.5 7 3.5C4.10526 3.5 2 5.82563 2 8.69444Z";
const CROSS = "M18.9991 19L5 5.00098M19 5L5.00092 18.999";

export function SwipeStamp({
  like,
  strength,
  settling,
}: {
  like: boolean;
  /** 0 at rest, 1 where letting go decides. */
  strength: number;
  /** The card is moving back by itself, so the badge follows it. */
  settling: boolean;
}) {
  const words = useI18n().t.match;
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute top-12 flex items-center gap-2 rounded-full px-5 py-3 text-[22px] leading-[1.2] tracking-[-0.02em] shadow-[0_24px_48px_rgb(var(--shadow-rgb)/0.28)] ${like ? "left-8 -rotate-[0.22rad] bg-accent text-foreground-on-dark" : "right-8 rotate-[0.22rad] bg-surface text-foreground"} ${settling ? "transition-[opacity,scale] duration-500 ease-[var(--ease-spring)]" : ""}`}
      style={{ opacity: strength, scale: 0.6 + 0.4 * strength }}
    >
      <svg
        aria-hidden="true"
        className="size-8"
        viewBox="0 0 24 24"
        fill={like ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={like ? HEART : CROSS} />
      </svg>
      {like ? words.like : words.pass}
    </span>
  );
}
