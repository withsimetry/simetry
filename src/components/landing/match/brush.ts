// The app's MatchBrush: one thick line sweeping up from the bottom, then
// swelling until nothing under it is left.
type Point = [number, number];
type Sweep = [Point, Point, Point, Point];

function sweeps(w: number, h: number, line: number): Sweep[] {
  const rise = h / 6;
  const left = w * 0.08;
  const right = w - left;
  let from: Point = [-line, h];
  let to: Point = [right, h - rise / 2];
  const list: Sweep[] = [[from, [w * 0.3, h], [to[0], to[1] + rise / 2], to]];
  let goingLeft = true;
  while (from[1] > 0) {
    from = to;
    to = [goingLeft ? left : right, from[1] - rise];
    list.push([
      from,
      [from[0], from[1] - rise / 2],
      [to[0], to[1] + rise / 2],
      to,
    ]);
    goingLeft = !goingLeft;
  }
  return list;
}

function lengthOf([a, b, c, d]: Sweep) {
  let total = 0;
  let last = a;
  for (let i = 1; i <= 24; i++) {
    const t = i / 24;
    const u = 1 - t;
    const at: Point = [0, 1].map(
      (k) =>
        u ** 3 * a[k] +
        3 * u ** 2 * t * b[k] +
        3 * u * t ** 2 * c[k] +
        t ** 3 * d[k],
    ) as Point;
    total += Math.hypot(at[0] - last[0], at[1] - last[1]);
    last = at;
  }
  return total;
}

/** Quick across the screen and slow round each turn, as a hand draws it. */
function reachOf(lengths: number[], drawn: number) {
  const target = drawn * lengths.reduce((sum, l) => sum + l, 0);
  let before = 0;
  for (const length of lengths) {
    if (target <= before + length) {
      const u = (target - before) / length;
      return (
        before +
        (u - (0.6 * Math.sin(2 * Math.PI * u)) / (2 * Math.PI)) * length
      );
    }
    before += length;
  }
  return before;
}

export function paintBrush(
  g: CanvasRenderingContext2D,
  paint: CanvasPattern,
  w: number,
  h: number,
  drawn: number,
  swollen: number,
) {
  g.clearRect(0, 0, w, h);
  if (drawn <= 0) return;
  if (drawn >= 1 && swollen >= 1) {
    g.fillStyle = paint;
    g.fillRect(0, 0, w, h);
    return;
  }
  // The phone's proportions, capped so a wide screen still reads as one line.
  const line = Math.min(w * 0.26, h * 0.2);
  const full = Math.max(h * 0.6, Math.min(w * 0.82, h * 0.9));
  const list = sweeps(w, h, line);
  const lengths = list.map(lengthOf);
  g.beginPath();
  g.moveTo(...list[0][0]);
  for (const [, b, c, d] of list) g.bezierCurveTo(...b, ...c, ...d);
  g.strokeStyle = paint;
  g.lineWidth = line + (full - line) * swollen;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.setLineDash([reachOf(lengths, drawn), 1e6]);
  g.stroke();
}

/** Electric blue deepening downwards, with the app's soft light and grain. */
export function backdrop(
  w: number,
  h: number,
  ratio: number,
  grain: HTMLImageElement | null,
) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(w * ratio);
  canvas.height = Math.ceil(h * ratio);
  const g = canvas.getContext("2d");
  if (!g) return canvas;
  g.scale(ratio, ratio);
  const style = getComputedStyle(document.documentElement);
  const rgb = (name: string) =>
    style.getPropertyValue(name).trim().replaceAll(" ", ",");
  const fill = g.createLinearGradient(0, 0, 0, h);
  fill.addColorStop(0, `rgb(${rgb("--accent-rgb")})`);
  fill.addColorStop(1, `rgb(${rgb("--accent-deep-rgb")})`);
  g.fillStyle = fill;
  g.fillRect(0, 0, w, h);
  const glow = g.createRadialGradient(w * 0.9, 0, 0, w * 0.9, 0, w * 0.7);
  glow.addColorStop(0, `rgba(${rgb("--glow-rgb")},0.34)`);
  glow.addColorStop(1, `rgba(${rgb("--glow-rgb")},0)`);
  g.fillStyle = glow;
  g.fillRect(0, 0, w, h);
  const tile = grain && g.createPattern(grain, "repeat");
  if (tile) {
    tile.setTransform(new DOMMatrix().scale(128 / grain.width));
    g.fillStyle = tile;
    g.fillRect(0, 0, w, h);
  }
  return canvas;
}
