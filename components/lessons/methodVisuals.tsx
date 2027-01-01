"use client";

import { useState } from "react";

/** Cause and outcome, with the two kinds of "other factor" switched on or off. */
export function Variables() {
  const [show, setShow] = useState<"clean" | "extra" | "confound">("clean");
  const text = {
    clean: "Only the sleep condition differs between the groups, so a difference in scores can be traced to it.",
    extra: "Extraneous: caffeine, or how good someone already is at the subject, may also affect the score. Control it, or let random assignment spread it evenly.",
    confound: "Confounded: the 4-hour group is tested at 7 am and the 8-hour group at 11 am. Now you cannot tell whether sleep or time of day made the difference.",
  };
  return (
    <div>
      <div className={`flow ${show}`}>
        <p>
          <b>Independent variable</b>
          Sleep: 4 or 8 hours
        </p>
        <i aria-hidden="true" />
        <p>
          <b>Dependent variable</b>
          Morning memory score
        </p>
        <span key={show}>{show === "extra" ? "Caffeine, prior ability" : show === "confound" ? "Time of day moves with sleep" : ""}</span>
      </div>
      <div className="picks">
        {(
          [
            ["clean", "Clean experiment"],
            ["extra", "Add an extraneous factor"],
            ["confound", "Add a confound"],
          ] as const
        ).map(([id, label]) => (
          <button key={id} aria-pressed={show === id} onClick={() => setShow(id)}>
            {label}
          </button>
        ))}
      </div>
      <p className="answer" key={show} aria-live="polite">
        {text[show]}
      </p>
    </div>
  );
}

// Fixed made-up points: x and noise are centred, unrelated and equally spread, so the plotted r is exact.
const N = 40;
const centre = (v: number[]) => {
  const m = v.reduce((a, b) => a + b, 0) / v.length;
  return v.map((x) => x - m);
};
const dot = (a: number[], b: number[]) => a.reduce((sum, x, i) => sum + x * b[i], 0);
const unit = (v: number[]) => v.map((x) => x / Math.sqrt(dot(v, v)));
const xs = unit(centre(Array.from({ length: N }, (_, i) => Math.sin(i * 12.9898) + Math.sin(i * 4.1414))));
const raw = centre(Array.from({ length: N }, (_, i) => Math.sin(i * 78.233 + 1) + Math.cos(i * 2.7)));
const noise = unit(raw.map((v, i) => v - dot(raw, xs) * xs[i]));

/** Drag r and watch the cloud of points tighten or loosen. */
export function Scatter() {
  const [r, setR] = useState(0.7);
  const size = Math.abs(r) < 0.05 ? "No linear link" : `${Math.abs(r) < 0.4 ? "A weak" : Math.abs(r) < 0.7 ? "A moderate" : "A strong"} ${r > 0 ? "positive" : "negative"} link`;
  // Plot area: x from 44 to 404, y from 16 to 256. The line of best fit has slope r.
  // Rounded, so the server and the browser write the same numbers.
  const px = (x: number) => (224 + x * 390).toFixed(1);
  const py = (y: number) => (136 - y * 270).toFixed(1);
  return (
    <figure className="scatter">
      <p className="readout">
        <b>
          r = {r > 0 ? "+" : ""}
          {r.toFixed(1)}
        </b>
        <span>{size}</span>
      </p>
      <svg viewBox="0 0 420 290" role="img" aria-label={`Scatter plot showing r = ${r.toFixed(1)}`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} className="grid" d={`M44 ${16 + i * 60}H404M${44 + i * 90} 16V256`} />
        ))}
        <path className="axis" d="M44 16V256H404" />
        <line className="fit" x1="-165" x2="165" y1="0" y2="0" style={{ transform: `translate(224px, 136px) rotate(${((-Math.atan((r * 270) / 390) * 180) / Math.PI).toFixed(1)}deg)` }} />
        {xs.map((x, i) => (
          <circle key={i} cx="0" cy="0" r="5" style={{ transform: `translate(${px(x)}px, ${py(r * x + Math.sqrt(1 - r * r) * noise[i])}px)` }} />
        ))}
        <text x="44" y="276">low</text>
        <text x="404" y="276" textAnchor="end">high</text>
        <text x="224" y="278" textAnchor="middle" className="name">Variable A</text>
        <text transform="translate(26 136) rotate(-90)" textAnchor="middle" className="name">Variable B</text>
      </svg>
      <div className="slider" style={{ "--at": (r + 1) / 2 } as React.CSSProperties}>
        <div className="rail" aria-hidden="true">
          <i />
        </div>
        <input type="range" min="-1" max="1" step="0.1" value={r} aria-label="Correlation r" aria-valuetext={`${r.toFixed(1)}, ${size}`} onChange={(e) => setR(Number(e.target.value))} />
      </div>
      <div className="stops">
        {[-1, -0.5, 0, 0.5, 1].map((v) => (
          <button key={v} aria-pressed={r === v} onClick={() => setR(v)}>
            {v > 0 ? "+" : ""}
            {v}
          </button>
        ))}
      </div>
      <figcaption>Drag the handle or pick a value. The points are made up, to show what each value looks like.</figcaption>
    </figure>
  );
}

const targets = [
  { name: "Reliable, not valid", text: "The scale gives the same weight each time, but always 5 kg too high.", shots: [[78, 26], [83, 31], [74, 32], [80, 37], [86, 25], [73, 23]] },
  { name: "Neither", text: "The scale gives a very different weight every time you step on it.", shots: [[20, 30], [72, 80], [85, 45], [35, 76], [55, 18], [28, 58]] },
  { name: "Reliable and valid", text: "The scale is consistent and accurate.", shots: [[50, 50], [54, 47], [46, 52], [52, 55], [47, 45], [55, 52]] },
];

export function Targets() {
  const [at, setAt] = useState(0);
  return (
    <div className="aim">
      <div className="picks">
        {targets.map((t, i) => (
          <button key={t.name} aria-pressed={at === i} onClick={() => setAt(i)}>
            {t.name}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 100 100" role="img" aria-label={targets[at].text}>
        {[46, 34, 22, 10].map((r) => (
          <circle key={r} className="ring" cx="50" cy="50" r={r} />
        ))}
        {targets[at].shots.map(([x, y], i) => (
          <circle key={i} className="shot" cx="0" cy="0" r="3" style={{ transform: `translate(${x}px, ${y}px)` }} />
        ))}
      </svg>
      <p className="answer" key={at} aria-live="polite">
        {targets[at].text}
      </p>
    </div>
  );
}
