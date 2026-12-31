"use client";

import { useEffect, useRef } from "react";
import { figures, type Figure } from "@/lib/figures";

const steps: { figure: Figure; title: string; text: string }[] = [
  { figure: "brain", title: "The brain", text: "Nerve cells, chemical messengers and the regions that work together when you think, move and feel." },
  { figure: "eye", title: "Seeing is building", text: "These are only threads and curves. You see an eye because your mind groups them." },
  { figure: "memory", title: "What stays", text: "Why some things are remembered for years and others slip away in seconds." },
  { figure: "people", title: "Other people", text: "How the people around you shape what you think and do." },
];

/** A figure that stitches itself in, thread by thread, when it scrolls into view. */
function Art({ figure }: { figure: Figure }) {
  return (
    <svg className="art" viewBox="0 0 400 400" aria-hidden="true">
      {figures[figure].map((t, i) => (
        <path key={i} d={t.d} className={`t${t.tone}`} pathLength={1} style={{ transitionDelay: `${(i / figures[figure].length) * 1.4}s` }} />
      ))}
    </svg>
  );
}

export default function ThreadStory() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("on")), { threshold: 0.3 });
    root.current!.querySelectorAll(".panel-art").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  return (
    <div className="deep story" ref={root}>
      <div className="wrap">
        <div className="panel-art opening">
          <div>
            <h1>Introduction to psychology</h1>
            <p className="intro">Thirteen topics on how people sense, learn, decide, feel and get along.</p>
            <button className="btn" onClick={() => document.getElementById("topics")?.scrollIntoView({ behavior: "smooth" })}>
              See all topics
            </button>
          </div>
          <Art figure="mind" />
        </div>
        <div className="spine">
          {steps.map((s) => (
            <div className="panel-art stop" key={s.figure}>
              <Art figure={s.figure} />
              <div>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
