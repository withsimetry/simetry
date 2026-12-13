export function MovingLabel({ children }: { children: string }) {
  const labelLine =
    "block transition-transform duration-[600ms] ease-[var(--ease-roll)] [@media(hover:hover)]:group-hover:-translate-y-full";
  return (
    <span className="relative block overflow-hidden">
      <span className={labelLine}>{children}</span>
      <span
        aria-hidden="true"
        className={`absolute top-full left-0 w-full ${labelLine}`}
      >
        {children}
      </span>
    </span>
  );
}
