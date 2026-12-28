"use client";
import type { Body, Constraint } from "matter-js";
import { useEffect, useRef } from "react";
import { CampusSticker } from "./campus-sticker";
import { Mark } from "./mark";

// In this order until the space is taken, so wide and round ones mix.
const pieces = [
  "*",
  "ui",
  "unsw",
  "nus",
  "binus",
  "ugm",
  "monash",
  "itb",
  "um",
  "upm",
  "uitm",
  "unair",
  "ntu",
  "utm",
  "undip",
  "ub",
  "unimelb",
  "smu",
  "ipb",
  "its",
  "usyd",
  "unpad",
  "usm",
  "rmit",
  "anu",
  "ukm",
];
const reach = 130;
const fastest = 38;

type Piece = {
  el: HTMLElement;
  body: Body;
  w: number;
  h: number;
  tilt: number;
  phase: number;
};

function play(M: typeof import("matter-js"), box: HTMLElement) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const engine = M.Engine.create({ gravity: { x: 0, y: 0 } });
  let { clientWidth: W, clientHeight: H } = box;
  let walls: Body[] = [];
  function enclose() {
    M.Composite.remove(engine.world, walls);
    const t = 400;
    walls = [
      [W / 2, -t / 2, W + 2 * t, t],
      [W / 2, H + t / 2, W + 2 * t, t],
      [-t / 2, H / 2, t, H + 2 * t],
      [W + t / 2, H / 2, t, H + 2 * t],
    ].map(([x, y, w, h]) =>
      M.Bodies.rectangle(x, y, w, h, { isStatic: true, restitution: 0.5 }),
    );
    M.Composite.add(engine.world, walls);
  }
  enclose();
  const list: Piece[] = [];
  let taken = 0;
  for (const el of box.querySelectorAll<HTMLElement>("[data-piece]")) {
    const art = el.firstElementChild;
    if (!art || taken > W * H * 0.46) break;
    const image = art instanceof HTMLImageElement ? art : null;
    if (image && !image.naturalWidth) continue;
    const scale = (image ? 0.42 : 0.7) + Math.random() * (image ? 0.2 : 0.3);
    const w = (image ? image.naturalWidth : 120) * scale;
    const h = (image ? image.naturalHeight : 121) * scale;
    // The emptiest of some random places.
    let at = { x: W / 2, y: H / 2, room: Number.NEGATIVE_INFINITY };
    for (let i = 0; i < 50; i++) {
      const x = w / 2 + Math.random() * Math.max(1, W - w);
      const y = h / 2 + Math.random() * Math.max(1, H - h);
      const room = Math.min(
        9999,
        ...list.map((p) =>
          Math.max(
            Math.abs(p.body.position.x - x) - (p.w + w) / 2,
            Math.abs(p.body.position.y - y) - (p.h + h) / 2,
          ),
        ),
      );
      if (room > at.room) at = { x, y, room };
    }
    const tilt = (Math.random() - 0.5) * 0.9;
    const body = M.Bodies.rectangle(at.x, at.y, w * 0.94, h * 0.92, {
      angle: tilt,
      chamfer: { radius: Math.min(w, h) * 0.3 },
      restitution: 0.6,
      friction: 0.02,
      frictionAir: 0.035,
    });
    M.Composite.add(engine.world, body);
    list.push({ el, body, w, h, tilt, phase: Math.random() * 6.28 });
    taken += w * h;
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    el.style.transitionDelay = still
      ? "0ms"
      : `${Math.hypot(at.x - W / 2, at.y - H / 2) * 0.7}ms`;
  }
  // A hard throw or a smaller window can press one through a wall.
  const keep = () => {
    for (const { body, w, h } of list) {
      const cos = Math.abs(Math.cos(body.angle));
      const sin = Math.abs(Math.sin(body.angle));
      const x = Math.min(W / 2, (w * cos + h * sin) / 2);
      const y = Math.min(H / 2, (w * sin + h * cos) / 2);
      const at = body.position;
      const to = {
        x: Math.max(x, Math.min(W - x, at.x)),
        y: Math.max(y, Math.min(H - y, at.y)),
      };
      if (to.x !== at.x || to.y !== at.y) M.Body.setPosition(body, to);
    }
  };
  const draw = () => {
    for (const { el, body, w, h } of list)
      el.style.transform = `translate(${body.position.x - w / 2}px,${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
  };
  // Settle whatever still overlaps before anyone sees it.
  for (let i = 0; i < 90; i++) {
    M.Engine.update(engine, 1000 / 60);
    keep();
  }
  draw();
  requestAnimationFrame(() => {
    for (const { el } of list) el.dataset.on = "";
  });

  let pointer: { x: number; y: number } | null = null;
  let held: { piece: Piece; tie: Constraint; moved: boolean } | null = null;
  let trail: { x: number; y: number; t: number }[] = [];
  let clock = 0;
  function step() {
    clock += 1 / 60;
    for (const piece of list) {
      const { body, tilt, phase } = piece;
      // Back to its own tilt, so that every name can be read again.
      body.torque -= Math.sin(body.angle - tilt) * body.inertia * 2e-5;
      if (piece === held?.piece) continue;
      const push = { x: 0, y: 0 };
      if (!still) {
        push.x += Math.cos(clock * 0.5 + phase) * 1.1e-5;
        push.y += Math.sin(clock * 0.4 + phase) * 1.1e-5;
        if (pointer && !held) {
          const dx = body.position.x - pointer.x;
          const dy = body.position.y - pointer.y;
          const far = Math.hypot(dx, dy) || 1;
          // Its neighbours make way; the one under the pointer waits.
          if (far > 45 && far < reach) {
            const force = 3.2e-4 * (1 - far / reach);
            push.x += (dx / far) * force;
            push.y += (dy / far) * force;
          }
        }
      }
      M.Body.applyForce(body, body.position, {
        x: push.x * body.mass,
        y: push.y * body.mass,
      });
      if (body.speed > fastest) M.Body.setSpeed(body, fastest);
    }
    M.Engine.update(engine, 1000 / 60);
    keep();
  }
  let frame = 0;
  let last = 0;
  let left = 0;
  const loop = (now: number) => {
    left += Math.min(50, now - last);
    last = now;
    for (; left >= 1000 / 60; left -= 1000 / 60) step();
    draw();
    // Without the drift there is nothing to draw once they lie still.
    frame =
      still && !held && list.every(({ body }) => body.speed < 0.05)
        ? 0
        : requestAnimationFrame(loop);
  };
  const wake = () => {
    if (frame) return;
    frame = requestAnimationFrame((now) => {
      last = now;
      loop(now);
    });
  };
  wake();

  const place = (e: PointerEvent) => {
    const r = box.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const down = (e: PointerEvent) => {
    const el = (e.target as Element).closest("[data-piece]");
    const piece = list.find((p) => p.el === el);
    if (!piece || held || e.button) return;
    e.preventDefault();
    box.setPointerCapture(e.pointerId);
    const at = place(e);
    pointer = at;
    const tie = M.Constraint.create({
      pointA: at,
      bodyB: piece.body,
      pointB: {
        x: at.x - piece.body.position.x,
        y: at.y - piece.body.position.y,
      },
      length: 0,
      stiffness: 0.12,
      damping: 0.08,
    });
    M.Composite.add(engine.world, tie);
    held = { piece, tie, moved: false };
    trail = [{ ...at, t: e.timeStamp }];
    piece.el.dataset.held = "";
    wake();
  };
  const move = (e: PointerEvent) => {
    pointer = place(e);
    if (!held) return;
    trail = [
      ...trail.filter((p) => e.timeStamp - p.t < 90),
      { ...pointer, t: e.timeStamp },
    ];
    const { pointA } = held.tie;
    if (Math.hypot(pointA.x - pointer.x, pointA.y - pointer.y) > 3)
      held.moved = true;
    held.tie.pointA = pointer;
  };
  const up = (e: PointerEvent) => {
    if (!held) return;
    const { piece, tie, moved } = held;
    M.Composite.remove(engine.world, tie);
    delete piece.el.dataset.held;
    held = null;
    if (moved) {
      // It leaves at the speed of the hand, and stays put after a pause.
      const [from] = trail.filter((p) => e.timeStamp - p.t < 90);
      const to = trail[trail.length - 1];
      const time = from ? Math.max(16, e.timeStamp - from.t) / (1000 / 60) : 0;
      let x = time ? (to.x - from.x) / time : 0;
      let y = time ? (to.y - from.y) / time : 0;
      const over = Math.max(1, Math.hypot(x, y) / fastest);
      x /= over;
      y /= over;
      M.Body.setVelocity(piece.body, { x, y });
      return;
    }
    // A tap scatters the ones around it.
    for (const { body } of list) {
      const dx = body.position.x - piece.body.position.x;
      const dy = body.position.y - piece.body.position.y;
      const far = Math.hypot(dx, dy);
      if (!far || far > 320) continue;
      const speed = 13 * (1 - far / 320);
      M.Body.setVelocity(body, {
        x: (dx / far) * speed,
        y: (dy / far) * speed,
      });
    }
    M.Body.setAngularVelocity(piece.body, 0.18);
  };
  const leave = () => {
    if (!held) pointer = null;
  };
  box.addEventListener("pointerdown", down);
  box.addEventListener("pointermove", move);
  box.addEventListener("pointerup", up);
  box.addEventListener("pointercancel", up);
  box.addEventListener("pointerleave", leave);
  return {
    resize() {
      if (!box.clientWidth) return;
      const from = { W, H };
      ({ clientWidth: W, clientHeight: H } = box);
      if (from.W === W && from.H === H) return;
      enclose();
      for (const { body } of list)
        M.Body.setPosition(body, {
          x: (body.position.x / from.W) * W,
          y: (body.position.y / from.H) * H,
        });
      wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
      box.removeEventListener("pointerleave", leave);
      M.Engine.clear(engine);
    },
  };
}

/** Campus logos lying around on the blue half of a wide screen. They can be
 * dragged, thrown and knocked into each other. */
export function LogoPlayground() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    let game: ReturnType<typeof play> | undefined;
    let asked = false;
    let gone = false;
    // Phones never show this half, so they never load the engine either.
    const watch = new ResizeObserver(async () => {
      if (game) return game.resize();
      if (asked || !box.clientWidth) return;
      asked = true;
      const [M] = await Promise.all([
        import("matter-js"),
        ...[...box.querySelectorAll("img")].map((img) => {
          img.loading = "eager";
          return img.decode().catch(() => {});
        }),
      ]);
      if (!gone && box.clientWidth) game = play(M.default ?? M, box);
      else asked = false;
    });
    watch.observe(box);
    return () => {
      gone = true;
      watch.disconnect();
      game?.stop();
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="sticky top-0 hidden h-svh select-none overflow-hidden bg-accent lg:block"
    >
      {pieces.map((id) => (
        <div
          key={id}
          data-piece={id}
          className="pointer-events-none absolute top-0 left-0 cursor-grab touch-none scale-50 opacity-0 transition-[scale,opacity] duration-500 ease-out data-held:z-10 data-held:scale-108 data-held:cursor-grabbing data-held:delay-0! data-on:pointer-events-auto data-on:opacity-100 data-on:not-data-held:scale-100 motion-reduce:transition-none"
        >
          {id === "*" ? (
            <Mark className="size-full text-white" />
          ) : (
            <CampusSticker id={id} className="size-full" />
          )}
        </div>
      ))}
    </div>
  );
}
