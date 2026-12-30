"use client";

import { useEffect, useRef } from "react";
import { askSearch } from "./Hero";

const lanes = [
  { dir: -1, words: ["memory", "perception", "stress", "neuron", "conformity", "sleep", "motivation"] },
  { dir: 1, words: ["emotion", "dreams", "personality", "therapy", "bias", "habits", "attention"] },
];

export default function WordBand() {
  const band = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const el = band.current;
      if (!el) return;
      const offset = el.getBoundingClientRect().top - innerHeight / 2;
      el.querySelectorAll<HTMLElement>(".lane").forEach((lane) => {
        lane.style.transform = `translateX(${-600 + Number(lane.dataset.dir) * offset * 0.35}px)`;
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="band" ref={band} aria-label="Browse ideas">
      {lanes.map((lane) => (
        <div className="lane" key={lane.dir} data-dir={lane.dir}>
          {[...lane.words, ...lane.words, ...lane.words].map((w, i) => (
            <button key={i} onClick={() => askSearch(w)}>
              {w}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
