"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useStore } from "./store";

const inks = [
  ["Red", "#ff7b61"],
  ["Blue", "#86adff"],
  ["Green", "#6ddb98"],
  ["Yellow", "#ffd447"],
];
type Trial = { ink: number; word: number; same: boolean };

export default function Stroop() {
  const { update, toast } = useStore();
  const [trials, setTrials] = useState<Trial[]>([]);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState("");
  const shownAt = useRef(0);
  const times = useRef<number[]>([]);
  const running = trials.length > 0 && index < trials.length;
  const trial = running ? trials[index] : null;

  useEffect(() => {
    shownAt.current = performance.now();
  }, [index, trials]);

  const start = () => {
    const list = Array.from({ length: 16 }, (_, i) => {
      const ink = Math.floor(Math.random() * 4);
      const same = i % 2 === 1;
      return { ink, same, word: same ? ink : (ink + 1 + Math.floor(Math.random() * 3)) % 4 };
    }).sort(() => Math.random() - 0.5);
    times.current = [];
    setTrials(list);
    setIndex(0);
    setResult("");
  };

  const answer = useCallback(
    (choice: number) => {
      if (!trial) return;
      if (choice !== trial.ink) return toast("Look at the colour of the ink, not the word.");
      times.current[index] = performance.now() - shownAt.current;
      if (index === trials.length - 1) {
        const average = (same: boolean) => Math.round(times.current.filter((_, i) => trials[i].same === same).reduce((sum, ms) => sum + ms, 0) / 8);
        const [a, b] = [average(true), average(false)];
        update(() => ({ stroop: b - a }));
        setResult(
          `Matching words: ${a} ms. Clashing words: ${b} ms. ${
            b > a
              ? `The clash slowed you by ${b - a} ms, because reading is so automatic that it competes with naming the colour.`
              : "The clash did not slow you this time, which can happen in so few turns."
          } This is a demonstration, not a measure of you.`,
        );
      }
      setIndex(index + 1);
    },
    [trial, trials, index, toast, update],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key >= "1" && e.key <= "4" && !(e.target instanceof HTMLInputElement)) answer(Number(e.key) - 1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [answer]);

  return (
    <section className="deep block">
      <div className="wrap">
        <h2>Name the ink, ignore the word</h2>
        <p className="lead">The Stroop task, a classic study of attention. Click the colour of the letters, or press 1 to 4. It takes 16 turns.</p>
        <div className="arena">
          <div id="word" aria-live="polite" style={{ color: trial ? inks[trial.ink][1] : undefined }}>
            {trial ? inks[trial.word][0] : result ? "Done" : "Ready?"}
          </div>
          {running ? (
            <div className="inks">
              {inks.map(([name], i) => (
                <button key={name} onClick={() => answer(i)}>
                  {i + 1}. {name}
                </button>
              ))}
            </div>
          ) : (
            <button className="btn" onClick={start}>
              {result ? "Try again" : "Start the test"}
            </button>
          )}
          <p className="intro">{result}</p>
        </div>
      </div>
    </section>
  );
}
