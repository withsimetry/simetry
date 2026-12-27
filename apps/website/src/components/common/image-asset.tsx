import { asset } from "@/lib/assets";

export function ImageAsset({
  file,
  alt = "",
  className,
  eager = false,
}: {
  file: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    // biome-ignore lint/performance/noImgElement: The supplied images are already sized and encoded for the site.
    <img
      className={className}
      src={asset(file)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
    />
  );
}

export function ResponsiveImage({
  file,
  alt = "",
  className,
  imgClassName,
}: {
  file: string;
  alt?: string;
  className: string;
  imgClassName?: string;
}) {
  return (
    <picture className={className}>
      <source
        media="(max-width: 767px)"
        srcSet={asset(file.replace(".webp", "-mobile.webp"))}
      />
      <ImageAsset file={file} alt={alt} className={imgClassName} />
    </picture>
  );
}
