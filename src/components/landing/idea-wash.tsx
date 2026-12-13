import { ImageAsset } from "@/components/common/image-asset";

// Six decorative wash shapes behind "the idea" section, each a differently
// sized/rotated/blended copy of a vector or ellipse asset. The numbers are
// bespoke art direction (not a formula), so they live as per-shape data
// instead of `nth-child` CSS.
const ideaWashShapes: Array<{
  id: string;
  file: string;
  width: string;
  ratio: number;
  left: string;
  offset: string;
  rotate: number;
  flipY: boolean;
  blend?: "screen" | "color-dodge" | "lighten";
}> = [
  {
    id: "left",
    file: "vector22.webp",
    width: "167.41vw",
    ratio: 2410.7 / 1365.44,
    left: "-56.07%",
    offset: "146.22vw",
    rotate: -157.91,
    flipY: true,
  },
  {
    id: "right",
    file: "vector22.webp",
    width: "167.41vw",
    ratio: 2410.7 / 1365.44,
    left: "118.86%",
    offset: "173.56vw",
    rotate: 22.91,
    flipY: false,
  },
  {
    id: "center",
    file: "ellipse5.webp",
    width: "87.01vw",
    ratio: 1,
    left: "57.55%",
    offset: "168.88vw",
    rotate: 0,
    flipY: false,
    blend: "screen",
  },
  {
    id: "lower",
    file: "ellipse1.webp",
    width: "81.6vw",
    ratio: 1,
    left: "58.72%",
    offset: "156.66vw",
    rotate: 0,
    flipY: false,
    blend: "color-dodge",
  },
  {
    id: "upper",
    file: "ellipse2.webp",
    width: "82.89vw",
    ratio: 1,
    left: "58.45%",
    offset: "192.04vw",
    rotate: 0,
    flipY: false,
    blend: "lighten",
  },
  {
    id: "outer",
    file: "ellipse4.webp",
    width: "87.01vw",
    ratio: 1,
    left: "95.36%",
    offset: "216.59vw",
    rotate: 0,
    flipY: false,
    blend: "screen",
  },
];

export function IdeaWash() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-1 overflow-hidden"
      aria-hidden="true"
    >
      {ideaWashShapes.map(
        ({ id, file, width, ratio, left, offset, rotate, flipY, blend }) => (
          <div
            key={id}
            className="absolute -translate-x-1/2 translate-y-1/2"
            style={{
              width,
              aspectRatio: ratio,
              left,
              top: `calc(100% - ${offset})`,
              rotate: rotate ? `${rotate}deg` : undefined,
              scale: flipY ? "1 -1" : undefined,
              mixBlendMode: blend,
            }}
          >
            <ImageAsset
              file={file}
              className="h-full w-full max-w-none [filter:var(--art-tint)]"
            />
          </div>
        ),
      )}
    </div>
  );
}
