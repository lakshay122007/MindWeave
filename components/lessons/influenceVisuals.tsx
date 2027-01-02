"use client";

import { useState } from "react";
import * as c from "@/lib/content/perception";
import { actionLine, acts } from "@/lib/perception";
import { Picks, Slider } from "./parts";

/** Two screens with different designs; the reader picks, then sees what differed. */
export function TwoScreens() {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <figure className="diagram">
      <p className="label">Decide quickly. Which of these would you be more likely to tap?</p>
      <div className="twin screens">
        {["Cancel", "Continue"].map((word, i) => (
          <button key={word} onClick={() => setPick(i)} aria-pressed={pick === i}>
            <span className="lines" aria-hidden="true" />
            <span className={i ? "big-btn" : "thin-btn"}>{word}</span>
          </button>
        ))}
      </div>
      <p role="status">
        {pick !== null &&
          `${pick ? "Most people lean this way." : "You went against the pull."} One button is large, filled and easy to reach; the other is small and faint. You did not change between the two screens. The design did.`}
      </p>
    </figure>
  );
}

/** The six things a design can turn up or down. */
export function Levers() {
  const [at, setAt] = useState(0);
  return (
    <div className="diagram">
      <div className="levers" role="group" aria-label="Six levers">
        {c.levers.map(([name], i) => (
          <button key={name} aria-pressed={at === i} onClick={() => setAt(i)}>
            <svg viewBox="0 0 60 60" aria-hidden="true">
              <circle cx="30" cy="30" r="20" />
              <path d="M30 30V14" style={{ transform: `rotate(${at === i ? 60 : -60}deg)` }} />
            </svg>
            {name}
          </button>
        ))}
      </div>
      <div className="answer" key={at} aria-live="polite">
        <p>
          <b>{c.levers[at][1]}</b> For example: {c.levers[at][2]}
        </p>
      </div>
    </div>
  );
}

/** Motivation and ability set where you stand; a prompt only works above the line. */
export function FoggModel() {
  const [m, setM] = useState(0.4);
  const [a, setA] = useState(0.35);
  const [prompt, setPrompt] = useState(false);
  const yes = acts(m, a, prompt);
  const x = (v: number) => 60 + v * 500;
  const y = (v: number) => 260 - v * 240;
  const curve = "M" + Array.from({ length: 51 }, (_, i) => `${x(i / 50).toFixed(1)} ${y(actionLine(i / 50)).toFixed(1)}`).join("L");
  const verdict = !prompt
    ? "No prompt, so nothing happens, however keen and able you are."
    : yes
      ? "Above the line: the prompt works and you act."
      : "Below the line: the prompt is ignored, or just annoys. Make it easier, or raise motivation.";
  return (
    <figure className="diagram">
      <svg viewBox="0 0 600 310" role="img" aria-label={verdict}>
        <path className="zone" d={`${curve}V20H${x(0)}Z`} />
        <path className="axis" d="M60 12V260H572" />
        <path className="fit" d={curve} />
        <text x={x(0.72)} y={y(actionLine(0.72)) - 12} className="tag">
          action line
        </text>
        <circle className={yes ? "me yes" : "me"} r="11" style={{ transform: `translate(${x(a)}px, ${y(m)}px)` }} />
        <text x="316" y="296" textAnchor="middle" className="name">
          Ability: hard to do → easy to do
        </text>
        <text transform="translate(30 140) rotate(-90)" textAnchor="middle" className="name">
          Motivation
        </text>
      </svg>
      <div className="knobs">
        <Slider label="Motivation" value={m} min={0} max={1} step={0.05} onChange={setM} shown={m < 0.35 ? "low" : m < 0.7 ? "medium" : "high"} />
        <Slider label="Ability (how easy it is)" value={a} min={0} max={1} step={0.05} onChange={setA} shown={a < 0.35 ? "hard" : a < 0.7 ? "manageable" : "easy"} />
      </div>
      <div className="controls">
        <button aria-pressed={prompt} onClick={() => setPrompt(!prompt)}>
          {prompt ? "Prompt sent (tap to remove)" : "Send a prompt"}
        </button>
      </div>
      <p role="status">{verdict}</p>
      <figcaption>A teaching sketch of the model’s shape, without real units.</figcaption>
    </figure>
  );
}

/** Cue, routine, reward, stepped through with a streak example. */
export function HabitLoop() {
  const steps = [
    ["Cue", "A reminder arrives: “Keep your streak.” A prompt that works starts the loop."],
    ["Routine", "You open the app and do one short lesson."],
    ["Reward", "Points, praise and a longer streak. The behaviour is reinforced."],
    ["Back to the cue", "The reward raises motivation, so the next cue is more likely to work. The loop keeps itself going."],
  ];
  const [at, setAt] = useState(0);
  const spots = [
    [210, 45],
    [325, 225],
    [95, 225],
  ];
  return (
    <figure className="diagram">
      <svg viewBox="0 0 420 300" role="img" aria-label={steps[at][1]}>
        {["M262 58Q330 95 336 180", "M278 248Q210 285 142 248", "M84 180Q90 95 158 58"].map((d, i) => (
          <path key={d} className={at === i + 1 || (at === 3 && i === 2) ? "cycle-step lit" : "cycle-step"} d={d} markerEnd="url(#loop-end)" />
        ))}
        <marker id="loop-end" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path className="tip" d="M0 0L10 5L0 10Z" />
        </marker>
        {spots.map(([x, y], i) => (
          <g key={i} className={at % 3 === i ? "node on" : "node"} onClick={() => setAt(i)}>
            <circle cx={x} cy={y} r="42" />
            <text x={x} y={y + 5} textAnchor="middle">
              {steps[i][0]}
            </text>
          </g>
        ))}
        <text x="210" y="165" textAnchor="middle" className="name">
          Streak: {at >= 2 ? 8 : 7} days
        </text>
      </svg>
      <div className="controls">
        <button onClick={() => setAt((at + 1) % 4)}>{at === 3 ? "Go round again" : "Next"}</button>
      </div>
      <div className="answer" key={at} aria-live="polite">
        <p>
          <b>{steps[at][0]}.</b> {steps[at][1]}
        </p>
      </div>
    </figure>
  );
}

export function Prompts() {
  const [at, setAt] = useState(0);
  return (
    <div className="diagram">
      <Picks label="Example prompt" items={c.prompts.map((p) => p[0])} value={at} onPick={setAt} />
      <div className="phone" key={at} aria-hidden="true">
        {at === 0 && (
          <>
            <span>Your year</span>
            <strong>Top 5%</strong>
            <span>of listeners</span>
          </>
        )}
        {at === 1 && (
          <>
            <span>Your order</span>
            <strong>14:59</strong>
            <span>to delivery</span>
          </>
        )}
        {at === 2 && (
          <>
            <span>Profile setup</span>
            <i />
            <span>4 of 5 done</span>
          </>
        )}
      </div>
      <p className="answer" key={`t${at}`} aria-live="polite">
        {c.prompts[at][1]}
      </p>
    </div>
  );
}

/** Feel the difference: joining takes one tap, leaving takes a maze. */
export function Friction() {
  const leaving = ["Open settings, then look for “Membership” under “Other”.", "“Are you sure? You will lose your perks.”", "Choose a reason from a list.", "Here is an offer. Decline it.", "A link in grey small print: “request a cancellation email”."];
  const [joined, setJoined] = useState(false);
  const [step, setStep] = useState(-1);
  const taps = (joined ? 1 : 0) + Math.max(0, step);
  return (
    <figure className="diagram">
      {!joined ? (
        <div className="claim">
          <p className="label">A streaming plan, first month free.</p>
          <button className="one-tap" onClick={() => setJoined(true)}>
            Start now in 1 tap
          </button>
        </div>
      ) : step < 0 ? (
        <div className="claim">
          <p className="label">Done. That was one tap. Now try to leave.</p>
          <button className="faint-link" onClick={() => setStep(0)}>
            cancel membership
          </button>
        </div>
      ) : step < leaving.length ? (
        <div className="claim" key={step}>
          <p className="label">{leaving[step]}</p>
          <button className="faint-link" onClick={() => setStep(step + 1)}>
            continue cancelling
          </button>
          <button className="one-tap" onClick={() => setStep(-1)}>
            Keep my plan
          </button>
        </div>
      ) : (
        <div className="claim">
          <p className="label">
            Cancelled after {taps - 1} taps, against 1 to join. That gap is <b>sludge</b>.
          </p>
          <button
            className="one-tap"
            onClick={() => {
              setJoined(false);
              setStep(-1);
            }}
          >
            Start again
          </button>
        </div>
      )}
    </figure>
  );
}

const cases = [
  { text: "A study app reminds you at the time you chose.", user: 1, firm: 1, why: "You wanted the habit and the company gains a regular user." },
  { text: "A pre-ticked box quietly adds insurance you did not ask for.", user: 0, firm: 1, why: "Money moves one way, because you did not notice." },
  { text: "A free help page, with no account or advert, shows how to delete your data.", user: 1, firm: 0, why: "It serves you and earns the company little directly." },
  { text: "A pop-up so confusing that people close the app and never return.", user: 0, firm: 0, why: "Nobody gains. It is just bad design." },
];
const boxes = [
  { user: 0, firm: 1, name: "Manipulation" },
  { user: 1, firm: 1, name: "Mutual value" },
  { user: 0, firm: 0, name: "Bad design" },
  { user: 1, firm: 0, name: "Service" },
];

/** Place a design by who it helps. */
export function Benefit() {
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const item = cases[at];
  const right = boxes.findIndex((b) => b.user === item.user && b.firm === item.firm);
  return (
    <figure className="diagram">
      <p className="formula">{item.text}</p>
      <div className="matrix">
        <span className="up">Business gains ↑</span>
        {boxes.map((b, i) => (
          <button key={b.name} disabled={pick !== null} className={pick !== null && i === right ? "right" : pick === i ? "wrong" : ""} onClick={() => setPick(i)}>
            {b.name}
          </button>
        ))}
        <span className="along">User gains →</span>
      </div>
      <p role="status">{pick !== null && `${pick === right ? "Yes." : `It sits in “${boxes[right].name}”.`} ${item.why}`}</p>
      <div className="controls">
        <button
          onClick={() => {
            setAt((at + 1) % cases.length);
            setPick(null);
          }}
        >
          Next design
        </button>
      </div>
    </figure>
  );
}
