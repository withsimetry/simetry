// The app's match timeline (lib/core/ui/match_view.dart), in milliseconds, so
// the page moves exactly as the screen on the phone does.
export const MATCH_MS = 5400;

const roll = [
  0.0, 0.0072, 0.022, 0.0479, 0.0909, 0.1732, 0.3696, 0.6364, 0.7668, 0.8408,
  0.8885, 0.9235, 0.9489, 0.9668, 0.9803, 0.9897, 0.9956, 0.9989, 1.0,
];
const carousel = [
  0.0, 0.0205, 0.0601, 0.1286, 0.2456, 0.3752, 0.4833, 0.5723, 0.6401, 0.6937,
  0.7406, 0.778, 0.8109, 0.84, 0.8637, 0.885, 0.9037, 0.9202, 0.9342, 0.9465,
  0.9571, 0.9662, 0.974, 0.9806, 0.9861, 0.9906, 0.9941, 0.9966, 0.9984, 0.9995,
  1.0,
];
const spring: [number, number][] = [
  [0.0, 0.0],
  [0.06, 0.18],
  [0.14, 0.53],
  [0.23, 0.89],
  [0.31, 1.08],
  [0.37, 1.12],
  [0.45, 1.09],
  [0.56, 1.02],
  [0.67, 0.99],
  [1.0, 1.0],
];

type Curve = (x: number) => number;

const even =
  (values: number[]): Curve =>
  (x) => {
    const at = x * (values.length - 1);
    const i = Math.min(Math.floor(at), values.length - 2);
    return values[i] + (values[i + 1] - values[i]) * (at - i);
  };

const points =
  (list: [number, number][]): Curve =>
  (x) => {
    const i = Math.max(
      1,
      list.findIndex(([at]) => at >= x),
    );
    const [a, from] = list[i - 1];
    const [b, to] = list[i];
    return from + (to - from) * ((x - a) / (b - a || 1));
  };

const bezier =
  (x1: number, y1: number, x2: number, y2: number): Curve =>
  (x) => {
    let low = 0;
    let high = 1;
    const at = (a: number, b: number, t: number) =>
      3 * a * t * (1 - t) ** 2 + 3 * b * t ** 2 * (1 - t) + t ** 3;
    for (let i = 0; i < 18; i++) {
      const mid = (low + high) / 2;
      if (at(x1, x2, mid) < x) low = mid;
      else high = mid;
    }
    return at(y1, y2, low);
  };

export const curves = {
  inOut: bezier(0.42, 0, 0.58, 1),
  inOutCubic: bezier(0.645, 0.045, 0.355, 1),
  push: bezier(0.2, 0, 0, 1),
  roll: even(roll),
  carousel: even(carousel),
  spring: points(spring),
};

/** How far the part that runs from `from` to `to` milliseconds has got. */
export function part(
  t: number,
  from: number,
  to: number,
  curve: Curve = curves.inOutCubic,
) {
  return curve(Math.min(1, Math.max(0, (t - from) / (to - from))));
}
