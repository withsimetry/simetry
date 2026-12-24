// A 3D phone with a real app screen on it (`public/app`). Each file is the
// phone artwork with the screenshot laid onto its screen, so the pose and the
// screen come as one image.
const phones = {
  "feature-friends": [779, 1146],
  "feature-profile-common": [831, 1252],
  "feature-date-logo": [759, 1192],
} as const;

export type AppPhoneName = keyof typeof phones;

export function AppPhone({
  name,
  alt,
  className,
}: {
  name: AppPhoneName;
  alt: string;
  className?: string;
}) {
  const [width, height] = phones[name];
  return (
    // biome-ignore lint/performance/noImgElement: The artwork is already sized and encoded for the site.
    <img
      className={`h-auto ${className ?? ""}`}
      src={`/app/${name}.webp`}
      width={width}
      height={height}
      alt={alt}
      loading="lazy"
      draggable={false}
    />
  );
}
