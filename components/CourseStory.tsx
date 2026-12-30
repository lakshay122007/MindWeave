"use client";

import { useEffect, useRef, useState } from "react";
import type { ShapeName } from "@/lib/shapes";
import DotField from "./DotField";

const steps: { shape: ShapeName; title: string; text: string }[] = [
  { shape: "brain", title: "The brain", text: "Nerve cells, chemical messengers and the regions that work together when you think, move and feel." },
  { shape: "eye", title: "Seeing is building", text: "These dots read as an eye only because your mind groups them." },
  { shape: "spiral", title: "What stays", text: "Why some things are remembered for years and others slip away in seconds." },
  { shape: "network", title: "Other people", text: "How the people around you shape what you think and do." },
];

export default function CourseStory() {
  const root = useRef<HTMLDivElement>(null);
  const [shape, setShape] = useState<ShapeName>("question");

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      root.current?.querySelectorAll<HTMLElement>(".step").forEach((step) => {
        const r = step.getBoundingClientRect();
        if (r.top < innerHeight / 2 && r.bottom > innerHeight / 2) setShape(step.dataset.shape as ShapeName);
      });
      if (!still)
        root.current?.querySelectorAll<HTMLElement>(".ring").forEach((ring) => {
          ring.style.transform = `translateY(${scrollY * Number(ring.dataset.speed)}px)`;
        });
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="deep story" ref={root}>
      <div className="stage" aria-hidden="true">
        <div className="ring one" data-speed="0.25" />
        <div className="ring two" data-speed="-0.18" />
        <DotField place="course" shape={shape} />
      </div>
      <div className="steps wrap">
        <div className="step" data-shape="question">
          <div>
            <h1>Introduction to psychology</h1>
            <p className="intro">Thirteen topics on how people sense, learn, decide, feel and get along. Scroll, and watch the same dots become each idea.</p>
            <button className="btn" onClick={() => document.getElementById("topics")?.scrollIntoView({ behavior: "smooth" })}>
              See all topics
            </button>
          </div>
        </div>
        {steps.map((s) => (
          <div className="step" data-shape={s.shape} key={s.shape}>
            <div>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
