"use client";

import { useEffect, useState } from "react";
import { useStore } from "./store";

type Phase = { name: "idle"; message: string } | { name: "show" | "answer" | "right"; digits: string };

const makeDigits = (length: number) => Array.from({ length }, () => Math.floor(Math.random() * 10)).join("");

export default function DigitSpan() {
  const { progress, update } = useStore();
  const [phase, setPhase] = useState<Phase>({ name: "idle", message: "Ready when you are." });
  const [shown, setShown] = useState("");
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (phase.name === "right") {
      const t = setTimeout(() => setPhase({ name: "show", digits: makeDigits(phase.digits.length + 1) }), 900);
      return () => clearTimeout(t);
    }
    if (phase.name !== "show") return;
    const timers = [...phase.digits].flatMap((d, i) => [
      setTimeout(() => setShown(d), i * 1000),
      setTimeout(() => setShown(""), i * 1000 + 800),
    ]);
    timers.push(
      setTimeout(() => {
        setTyped("");
        setPhase({ name: "answer", digits: phase.digits });
      }, phase.digits.length * 1000),
    );
    return () => timers.forEach(clearTimeout);
  }, [phase]);

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase.name !== "answer") return;
    const length = phase.digits.length;
    if (typed.replace(/\D/g, "") === phase.digits) {
      update((p) => ({ span: Math.max(p.span, length) }));
      setPhase({ name: "right", digits: phase.digits });
    } else {
      const held = length > 3 ? `You held ${length - 1} digits. Try again to beat it.` : "Have another go.";
      setPhase({ name: "idle", message: `It was ${phase.digits}. ${held}` });
    }
  };

  return (
    <div className="spanbox" aria-live="polite">
      {phase.name === "idle" && (
        <>
          <p>
            {phase.message}
            {progress.span > 0 && (
              <>
                <br />
                Your best so far: {progress.span} digits.
              </>
            )}
          </p>
          <button className="btn" onClick={() => setPhase({ name: "show", digits: makeDigits(3) })}>
            Start
          </button>
        </>
      )}
      {phase.name === "show" && <div className="digit">{shown || "\u00a0"}</div>}
      {phase.name === "right" && <p>Correct. One more digit.</p>}
      {phase.name === "answer" && (
        <form onSubmit={check}>
          <label htmlFor="ans">Type the {phase.digits.length} digits</label>
          <input id="ans" inputMode="numeric" autoComplete="off" autoFocus value={typed} onChange={(e) => setTyped(e.target.value)} />
          <button className="btn">Check</button>
        </form>
      )}
    </div>
  );
}
