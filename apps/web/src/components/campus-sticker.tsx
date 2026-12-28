/** The logo of a campus with a white edge that follows its shape, so that it
 * reads on blue. */
export function CampusSticker({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  return (
    // biome-ignore lint/performance/noImgElement: already the right size.
    <img
      src={`/campuses/stickers/${id}.png`}
      alt=""
      loading="lazy"
      draggable={false}
      className={className}
    />
  );
}
