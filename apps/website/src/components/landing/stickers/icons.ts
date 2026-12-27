// The stickers in the rotating headline, one per place, drawn with the
// fun-isometric kit beside it and coloured like the flat step stickers.
import {
  ellipse,
  type Icon,
  line,
  type Palette,
  pill,
  poly,
  rect,
  spark,
  VIEWS,
} from "./fun";
import { float, hop, jolt, twinkle, wiggle } from "./motions";

export const stickerColours: Partial<Palette> = {
  main: "#2848f8",
  deep: "#1c33b8",
  tint: "#c8d0f8",
  ink: "#0b1544",
};

const { tilt, extrude } = VIEWS.right;
const base = {
  line: 7,
  extrude: [extrude[0] * 1.6, extrude[1] * 1.6] as const,
};

const book = (y: number, x: number) => ({
  cover: rect(x - 150, y - 34, 300, 68, 12),
  pages: rect(x - 112, y - 14, 262, 28, 4),
});

export const books: Icon = {
  ...base,
  name: "books",
  frames: 180,
  layers: [
    ...(
      [
        { y: 338, x: 0, fill: "main", turn: -10, at: 0 },
        { y: 254, x: 12, fill: "tint", turn: -5, at: 5 },
        { y: 170, x: -6, fill: "main", turn: -15, at: 10 },
      ] as const
    ).map(({ y, x, fill, turn, at }) => ({
      p: [250 + x, y] as const,
      r: turn,
      m: { ...jolt([0, -16]), at },
      shapes: [
        { d: book(0, 0).cover, fill, depth: 1 },
        { d: book(0, 0).pages, fill: "white" as const },
      ],
    })),
  ],
};

export const cap: Icon = {
  ...base,
  name: "cap",
  frames: 180,
  layers: [
    { id: "cap", p: [250, 250], m: hop, shapes: [] },
    {
      parent: "cap",
      shapes: [
        { d: "M-108 10L108 10L108 92Q0 150 -108 92Z", fill: "deep", depth: 1 },
      ],
    },
    {
      parent: "cap",
      p: [0, -34],
      shapes: [
        {
          d: poly(
            [
              [0, -112],
              [196, -14],
              [0, 84],
              [-196, -14],
            ],
            10,
          ),
          fill: "main",
          depth: 1,
        },
        { d: ellipse(0, -14, 24, 14), fill: "tint", depth: 0.4 },
      ],
    },
    {
      parent: "cap",
      a: [0, 0],
      p: [0, -48],
      m: { ...wiggle, at: 6, k: 0.6 },
      shapes: [
        { d: line([0, 0], [134, 44], [138, 118]), line: 10, round: true },
        {
          d: poly(
            [
              [120, 112],
              [156, 112],
              [168, 178],
              [108, 178],
            ],
            10,
          ),
          fill: "white",
          depth: 0.6,
        },
      ],
    },
  ],
};

export const coffee: Icon = {
  ...base,
  name: "coffee",
  frames: 180,
  layers: [
    ...[-42, 46].map((x, index) => ({
      p: [236 + x, 104] as const,
      m: { ...float, at: index * 20, k: 1.4 },
      shapes: [{ d: "M0 40C-30 14 30 -6 0 -40", line: 16, round: true }],
    })),
    {
      id: "mug",
      a: [0, 120],
      p: [236, 388],
      m: { ...wiggle, k: 0.35 },
      shapes: [],
    },
    {
      parent: "mug",
      p: [0, 0],
      tilt: [-8, 16],
      shapes: [
        {
          d: "M96 -64C196 -76 196 76 92 66L92 30C146 38 146 -36 96 -28Z",
          fill: "tint",
          depth: 0.7,
        },
        {
          d: "M-118 -104L118 -104L106 66Q102 112 56 112L-56 112Q-102 112 -106 66Z",
          fill: "main",
          depth: 1,
        },
        { d: ellipse(0, -104, 118, 34), fill: "white", depth: 0.3 },
        { d: ellipse(0, -101, 90, 21), fill: "deep" },
        {
          d: "M0 48C-20 32 -52 10 -52 -16C-52 -46 -14 -52 0 -26C14 -52 52 -46 52 -16C52 10 20 32 0 48Z",
          fill: "white",
        },
      ],
    },
  ],
};

// The scalloped front edge of the booth's awning, four bites wide.
const awning =
  "M-132 -92L132 -92L168 -10A42 34 0 0 1 84 -10A42 34 0 0 1 0 -10A42 34 0 0 1 -84 -10A42 34 0 0 1 -168 -10Z";

export const booth: Icon = {
  ...base,
  name: "booth",
  frames: 180,
  layers: [
    { id: "booth", p: [252, 266], m: jolt([0, -14]), shapes: [] },
    {
      parent: "booth",
      a: [0, 0],
      p: [0, -92],
      m: { ...wiggle, at: 4, k: 0.7 },
      shapes: [
        { d: line([0, 0], [0, -92]), line: 10 },
        {
          d: poly(
            [
              [4, -92],
              [92, -68],
              [4, -42],
            ],
            6,
          ),
          fill: "white",
          depth: 0.4,
        },
      ],
    },
    {
      parent: "booth",
      tilt: [tilt[0] / 3, tilt[1] / 3],
      shapes: [
        ...[-124, 100].map((x) => ({
          d: rect(x, -20, 24, 130),
          fill: "tint" as const,
          depth: 0.5,
        })),
        { d: rect(-140, 68, 280, 100, 14), fill: "main", depth: 1 },
        { d: pill(-52, 100, 104, 36), fill: "white", depth: 0.2 },
        { d: awning, fill: "main", depth: 1 },
        { d: "M-66 -92L0 -92L0 -10A42 34 0 0 1 -84 -10Z", fill: "white" },
        { d: "M66 -92L132 -92L168 -10A42 34 0 0 1 84 -10Z", fill: "white" },
      ],
    },
    {
      parent: "booth",
      p: [-176, -124],
      m: [twinkle(24), twinkle(130, true)],
      shapes: [{ d: spark(0, 0, 34), fill: "white" }],
    },
  ],
};
