"use client";

import { useEffect, useRef } from "react";
import { shapePoints, type ShapeName } from "@/lib/shapes";

/** Where the figure sits inside the canvas: [centre x, centre y, size]. */
const places = {
  hero: (w: number, h: number) =>
    w > 760
      ? [w / 2 + Math.min(w, 1140) * 0.27, h * 0.5, Math.min(w * 0.42, h * 0.72, 500)]
      : [w / 2, 135, Math.min(w * 0.62, 230)],
  course: (w: number, h: number) =>
    w > 760
      ? [w / 2 + Math.min(w, 1140) * 0.26, h * 0.52, Math.min(w * 0.44, h * 0.8, 560)]
      : [w / 2, h * 0.27, Math.min(w * 0.9, h * 0.42)],
};

export default function DotField({ shape, place }: { shape: ShapeName; place: keyof typeof places }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(shape);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    target.current = shape;
    redraw.current();
  }, [shape]);

  useEffect(() => {
    const cv = canvas.current!;
    const cx = cv.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = Array.from({ length: innerWidth < 760 ? 800 : 1500 }, (_, i) => ({
      x: Math.random() * 1300,
      y: Math.random() * 800,
      r: 1.2 + Math.random() * 2,
      c: i % 9 === 0 ? 2 : i % 3 === 0 ? 1 : 0,
      s: 0.035 + Math.random() * 0.05,
      p: Math.random() * 7,
    }));
    const pointer = { x: -999, y: -999 };
    let w = 0;
    let h = 0;
    let frame = 0;
    let seen = true;

    const draw = (t = 0) => {
      if (!w) return;
      const [ox, oy, size] = places[place](w, h);
      const points = shapePoints(target.current);
      const box = cv.getBoundingClientRect();
      const spark = getComputedStyle(document.body).getPropertyValue("--spark").trim();
      const colours = [spark, "#f1f4ee", "#e0684a"];
      cx.clearRect(0, 0, w, h);
      dots.forEach((dot, i) => {
        const q = points[i % points.length];
        let tx = ox + q[0] * size + Math.sin(t / 900 + dot.p) * 2.5;
        let ty = oy + q[1] * size + Math.cos(t / 1100 + dot.p) * 2.5;
        const dx = dot.x - (pointer.x - box.left);
        const dy = dot.y - (pointer.y - box.top);
        const d = Math.hypot(dx, dy);
        if (d < 90) {
          tx = dot.x + (dx / (d || 1)) * 40;
          ty = dot.y + (dy / (d || 1)) * 40;
        }
        const k = still ? 1 : dot.s;
        dot.x += (tx - dot.x) * k;
        dot.y += (ty - dot.y) * k;
        cx.fillStyle = colours[dot.c];
        cx.beginPath();
        cx.arc(dot.x, dot.y, dot.r, 0, 7);
        cx.fill();
      });
    };
    redraw.current = () => {
      if (still) requestAnimationFrame(() => draw());
    };

    const resize = () => {
      const r = cv.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio, 2);
      w = r.width;
      h = r.height;
      cv.width = w * ratio;
      cv.height = h * ratio;
      cx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (still) draw();
    };
    const move = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const sizes = new ResizeObserver(resize);
    const visible = new IntersectionObserver(([entry]) => (seen = entry.isIntersecting));
    sizes.observe(cv);
    visible.observe(cv);
    addEventListener("pointermove", move);
    const loop = (t: number) => {
      if (seen) draw(t);
      frame = requestAnimationFrame(loop);
    };
    if (!still) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visible.disconnect();
      removeEventListener("pointermove", move);
    };
  }, [place]);

  return <canvas ref={canvas} aria-hidden="true" />;
}
