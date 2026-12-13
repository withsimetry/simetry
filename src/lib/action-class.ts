/** The shared pill-button look used for every primary/secondary call to
 * action across the site (nav, hero, campus picker, dialogs). `size` can
 * replace the default min-height/radius/padding for a one-off variant
 * (the dialog's close action is a touch narrower than the rest). */
export function actionClass({
  secondary = false,
  small = false,
  size,
  className = "",
}: {
  secondary?: boolean;
  small?: boolean;
  size?: string;
  className?: string;
} = {}) {
  return [
    "group pointer-events-auto relative inline-flex items-center justify-center whitespace-nowrap leading-6 transition-transform duration-[250ms] ease-[var(--ease-roll)] active:scale-[0.97]",
    size ?? (small ? "min-h-10 rounded-xl px-5" : "min-h-13 rounded-2xl px-8"),
    secondary
      ? "bg-surface-glass text-foreground shadow-[inset_0_0_0_1px_rgb(var(--scrim-rgb)/10%),var(--glass-shadow)] backdrop-blur-[8px]"
      : "bg-action-primary text-foreground-on-dark shadow-[inset_0_0_0_1px_rgb(var(--surface-rgb)/10%),var(--dark-shadow)]",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
