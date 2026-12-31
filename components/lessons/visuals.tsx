"use client";

import { useState } from "react";
import { branches, cases, goals, inner, statements } from "@/lib/content/psychology";

const at = (turn: number, r: number) => ({ x: 50 + r * Math.sin(turn * 2 * Math.PI), y: 50 - r * Math.cos(turn * 2 * Math.PI) });

/** The four goals as a loop: what you learn by applying sends you back to describing. */
export function GoalCycle() {
  const [goal, setGoal] = useState(0);
  return (
    <div className="cycle">
      <div className="dialbox" role="group" aria-label="Goals">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="36" />
          <circle className="arc" key={goal} cx="50" cy="50" r="36" pathLength={4} style={{ strokeDasharray: `${goal + 0.001} 4` }} />
        </svg>
        {goals.map((g, i) => {
          const p = at(i / 4, 36);
          return (
            <button key={g.name} style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-pressed={goal === i} onClick={() => setGoal(i)}>
              {g.name}
            </button>
          );
        })}
        <button className="next" onClick={() => setGoal((goal + 1) % 4)}>
          Next
        </button>
      </div>
      <div className="answer" key={goal} aria-live="polite">
        <h3>{goals[goal].asks}</h3>
        <p>{goals[goal].how}</p>
        <p>
          <b>Example:</b> {goals[goal].example}
        </p>
      </div>
    </div>
  );
}

/** A problem in the middle, tied by threads to the branches that help with it. */
export function BranchWeb() {
  const [problem, setProblem] = useState(0);
  const [node, setNode] = useState(0);
  const { uses, adds, problem: title } = cases[problem];
  const spots = uses.map((_, i) => at(i / uses.length, 38));
  const name = (id: string) => branches.find((b) => b.id === id)!.name;
  return (
    <>
      <div className="picks">
        {cases.map((c, i) => (
          <button
            key={c.problem}
            aria-pressed={problem === i}
            onClick={() => {
              setProblem(i);
              setNode(0);
            }}
          >
            {c.problem}
          </button>
        ))}
      </div>
      <div className="web" key={problem}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {spots.map((p, i) => (
            <path key={i} className={node === i ? "lit" : ""} d={`M50 50Q${(50 + p.x) / 2 + (p.y - 50) * 0.25} ${(50 + p.y) / 2 - (p.x - 50) * 0.25} ${p.x} ${p.y}`} pathLength={1} />
          ))}
        </svg>
        <strong>{title}</strong>
        {uses.map((id, i) => (
          <button key={id} style={{ left: `${spots[i].x}%`, top: `${spots[i].y}%` }} aria-pressed={node === i} onClick={() => setNode(i)}>
            {name(id)}
          </button>
        ))}
      </div>
      <p className="answer" key={`${problem}-${node}`} aria-live="polite">
        <b>{name(uses[node])} psychology adds:</b> {adds[node]}
      </p>
    </>
  );
}

const moments = [
  "A sound arrives and attention jumps to it. “Check it, or keep studying?”",
  "Weighs the two and decides: finish this page first.",
  "Makes it personal: “I am someone who keeps a promise to myself.”",
  "Keeps a trace. Next time, the same choice comes a little more easily.",
];

/** Walks one everyday moment through the four parts of the inner instrument. */
export function InnerJourney() {
  const [step, setStep] = useState(0);
  return (
    <div className="journey">
      <p>Your phone buzzes while you study. Follow it through, one part at a time.</p>
      <div className="track4" style={{ "--step": step } as React.CSSProperties}>
        <i aria-hidden="true" />
        {inner.map(([term], i) => (
          <button key={term} aria-pressed={step === i} onClick={() => setStep(i)}>
            {term}
          </button>
        ))}
      </div>
      <div className="answer" key={step} aria-live="polite">
        <p>
          <b>{inner[step][0]}:</b> {inner[step][1]}
        </p>
        <p className="moment">{moments[step]}</p>
      </div>
      <button className="btn" onClick={() => setStep((step + 1) % 4)}>
        {step === 3 ? "Start again" : "Next part"}
      </button>
      <p className="soon">A simplified illustration. Schools describe these parts and their order differently.</p>
    </div>
  );
}

/** One claim at a time: call it myth or fact, and the threads record how you did. */
export function MythOrFact() {
  const [picks, setPicks] = useState<boolean[]>([]);
  const [shown, setShown] = useState(0);
  const done = shown === statements.length;
  const item = statements[Math.min(shown, statements.length - 1)];
  const answered = picks.length > shown;
  const score = picks.filter((p, i) => p === statements[i][1]).length;
  return (
    <div className="game">
      <div className="marks" role="img" aria-label={`${score} right out of ${picks.length} answered`}>
        {statements.map(([text, truth], i) => (
          <i key={text} className={picks[i] === undefined ? "" : picks[i] === truth ? "hit" : "miss"} />
        ))}
      </div>
      {done ? (
        <div className="claim">
          <p className="formula">
            You got {score} of {statements.length}.
          </p>
          <button
            className="btn"
            onClick={() => {
              setPicks([]);
              setShown(0);
            }}
          >
            Play again
          </button>
        </div>
      ) : (
        <div className="claim" key={shown}>
          <p className="formula">“{item[0]}”</p>
          <div className="picks">
            {[false, true].map((truth) => (
              <button key={String(truth)} aria-pressed={answered && picks[shown] === truth} disabled={answered} onClick={() => setPicks([...picks, truth])}>
                {truth ? "Fact" : "Myth"}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            {answered && (
              <>
                <p>
                  <b>{picks[shown] === item[1] ? "Right." : "Not quite."}</b> It is a {item[1] ? "fact" : "myth"}. {item[2]}
                </p>
                <button className="btn" onClick={() => setShown(shown + 1)}>
                  {shown === statements.length - 1 ? "See score" : "Next claim"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
