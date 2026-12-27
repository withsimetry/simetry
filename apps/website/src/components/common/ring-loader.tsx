/** The app's `SimetryLoader` (AppSizes.loader, loaderStroke, AppMotion.loader):
 * a 20px ring of 2.5px, faint all round, with a solid quarter arc from the top
 * turning once every 800ms. It takes the text colour and says nothing to a
 * screen reader; the button around it does. */
export function RingLoader({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={`size-5 animate-[spin_800ms_linear_infinite] fill-none stroke-[2.5] stroke-current motion-reduce:animate-none ${className}`}
    >
      <circle cx="10" cy="10" r="8.75" opacity="0.22" />
      <path d="M10 1.25a8.75 8.75 0 0 1 8.75 8.75" strokeLinecap="round" />
    </svg>
  );
}
