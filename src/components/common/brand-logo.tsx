/** The mark and name, as in the app. Give it a height. */
export function BrandLogo({ className }: { className?: string }) {
  return (
    // biome-ignore lint/performance/noImgElement: A small SVG needs no optimising.
    <img
      className={`w-auto max-w-none ${className ?? ""}`}
      src="/brand/logo.svg"
      width={946}
      height={270}
      alt=""
      draggable={false}
    />
  );
}
