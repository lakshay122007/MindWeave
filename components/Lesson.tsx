"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const steps = [
  ["A question first", "Someone tells you their name. Seconds later it is gone. Did you forget it, or did it never get in?"],
  ["The plain answer", "Often it never got in. What you do not attend to fades within moments, before it can be stored for later."],
  ["The picture", "Atkinson and Shiffrin described three stores. Attention moves information from the first to the second. Rehearsal and meaning help it reach the third. It is a simplified model, and later work has refined it."],
  ["Check yourself", "Answer in the panel. Recalling an idea helps you keep it more than reading it again."],
];
const stores = [
  ["Sensory memory", "a split second to a few seconds"],
  ["Short-term memory", "about 20 to 30 seconds without rehearsal"],
  ["Long-term memory", "minutes to a lifetime"],
];

export default function Lesson() {
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const parts = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      let current = 0;
      parts.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < innerHeight * (innerWidth < 760 ? 0.85 : 0.55)) current = i;
      });
      setStep(current);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="lesson">
      <div className="visual" aria-live="polite">
        <div>
          {step === 0 && (
            <>
              <p className="big center">&quot;Hi, I&apos;m Meera.&quot;</p>
              <p className="center faint">A moment later: what was her name?</p>
            </>
          )}
          {(step === 1 || step === 2) && (
            <div className="stores">
              {stores.map(([name, time], i) => (
                <div key={name} className={`store${i === step - 1 ? " on" : ""}`}>
                  <b>{name}</b>
                  <i>{time}</i>
                </div>
              ))}
            </div>
          )}
          {step === 3 && (
            <>
              <p className="center">
                <b>You look up a code and repeat it until you have typed it. Which store is holding it?</b>
              </p>
              <div className="answers">
                {stores.map(([name], i) => (
                  <button key={name} className={answer === i ? (i === 1 ? "right" : "wrong") : ""} onClick={() => setAnswer(i)}>
                    {name}
                  </button>
                ))}
              </div>
              <p className="center">
                {answer === 1 && (
                  <>
                    Correct. Repeating it keeps it in short-term memory. <Link href="/course?topic=memory">Read the whole topic</Link>
                  </>
                )}
                {answer !== null && answer !== 1 && "Not that one. Think about what repeating does."}
              </p>
            </>
          )}
        </div>
      </div>
      <div>
        {steps.map(([title, text], i) => (
          <div key={title} className={`part${i === step ? " on" : ""}`} ref={(el) => { parts.current[i] = el; }}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
