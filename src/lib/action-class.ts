/** The shared pill-button look used for every primary/secondary call to
 * action across the site (nav, hero, campus picker, dialogs). `size` can
 * replace the default min-height/radius/padding for a one-off variant
 * (the dialog's close action is a touch narrower than the rest). */
export function actionClass({
  secondary = false,
  small = false,
  onAccent = false,
  size,
  className = "",
}: {
  secondary?: boolean;
  small?: boolean;
  /** Inverted, for buttons that sit on the blue panel. */
  onAccent?: boolean;
  size?: string;
  className?: string;
} = {}) {
  return [
    "group pointer-events-auto relative inline-flex items-center justify-center whitespace-nowrap leading-6 transition-transform duration-[250ms] ease-[var(--ease-roll)] active:scale-[0.97]",
    size ??
      (small ? "min-h-10 rounded-full px-5" : "min-h-13 rounded-full px-8"),
    onAccent
      ? secondary
        ? "bg-[rgb(var(--surface-rgb)/14%)] text-foreground-on-dark shadow-[inset_0_0_0_1px_rgb(var(--surface-rgb)/30%)] focus-visible:outline-surface"
        : "bg-surface text-foreground focus-visible:outline-surface"
      : secondary
        ? "bg-surface text-foreground shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/10%)]"
        : "bg-action-primary text-foreground-on-dark",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
