import Image from "next/image";
import { useRef } from "react";

// Keep the original 402 × 420 Flutter CampusField coordinate system.
const marks = [
  ["nus", 201, 142, 112],
  ["ntu", 76, 68, 74],
  ["upm", 318, 74, 72],
  ["monash", 194, 34, 86],
  ["itb", 370, 124, 46],
  ["unimelb", 26, 124, 42],
  ["ui", 62, 188, 56],
  ["um", 336, 198, 104],
  ["ugm", 194, 276, 54],
  ["unsw", 108, 314, 86],
  ["uitm", 280, 310, 70],
  ["binus", 50, 250, 56],
  ["unair", 362, 326, 54],
  ["smu", 196, 386, 72],
] as const;
export function Campuses() {
  const field = useRef<HTMLDivElement>(null);
  function move(x?: number, y?: number) {
    const area = field.current;
    if (!area || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = area.getBoundingClientRect();
    const scale = rect.width / 402;
    marks.forEach(([, cx, cy], i) => {
      const item = area.children[i] as HTMLElement;
      const dx = cx - ((x ?? -500) - rect.left) / scale,
        dy = cy - ((y ?? -500) - rect.top) / scale;
      const distance = Math.hypot(dx, dy) || 1;
      const amount = Math.max(0, 1 - distance / 110);
      item.style.transform =
        "translate(" +
        (dx / distance) * 26 * amount * scale +
        "px," +
        (dy / distance) * 26 * amount * scale +
        "px) scale(" +
        (1 + 0.12 * amount) +
        ")";
    });
  }
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center flex-1 min-h-0 overflow-hidden lg:overflow-visible"
    >
      <div
        ref={field}
        className="relative aspect-[402/420] w-[min(96vw,calc(90svh-318px),450px)] min-w-48 lg:w-[min(36vw,64svh,520px)] select-none"
        onPointerMove={(e) => move(e.clientX, e.clientY)}
        onPointerDown={(e) => move(e.clientX, e.clientY)}
        onPointerLeave={() => move()}
        onPointerCancel={() => move()}
        onPointerUp={() => move()}
      >
        {marks.map(([name, x, y, width], i) => (
          <div
            key={name}
            className="absolute pointer-events-none motion-safe:transition-transform duration-300"
            style={{
              left: `${((x - width / 2) / 402) * 100}%`,
              top: `${((y - width / 2) / 420) * 100}%`,
              width: `${(width / 402) * 100}%`,
              aspectRatio: 1,
            }}
          >
            <Image
              unoptimized
              priority={i < 4}
              alt=""
              src={`/campuses/${name}.png`}
              fill
              className="object-contain motion-safe:animate-[campus-drift_6s_ease-in-out_infinite_alternate]"
              style={{
                animationDelay: `${-i * 1.7}s`,
                animationDuration: `${5 + (i % 4)}s`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
