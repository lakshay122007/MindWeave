"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { anxiety, branches, cases, goals, inner, myths, overview, quiz, reading, views } from "@/lib/content/psychology";
import TopicActions from "../TopicActions";
import { useStore } from "../store";

const sections = [
  ["what", "What it is"],
  ["goals", "Four goals"],
  ["branches", "Branches"],
  ["together", "Working together"],
  ["views", "Indian and Western views"],
  ["example", "Exam anxiety"],
  ["myths", "Myths"],
  ["check", "Check yourself"],
];

const causes = ["Memory slip", "Stress", "Little motivation", "Poor sleep", "Other people’s demands", "Brain injury"];

export default function WhatPsychologyIs() {
  const { update } = useStore();
  const [at, setAt] = useState("what");
  const [guess, setGuess] = useState<string | null>(null);
  const [goal, setGoal] = useState(0);
  const [kind, setKind] = useState<"research" | "applied">("research");
  const [branch, setBranch] = useState("bio");
  const [problem, setProblem] = useState(0);
  const [view, setView] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    update((p) => ({ recent: ["psychology", ...p.recent.filter((x) => x !== "psychology")].slice(0, 4) }));
  }, [update]);

  // Highlights the section being read in the side list.
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setAt(e.target.id)), { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(([id]) => seen.observe(document.getElementById(id)!));
    return () => seen.disconnect();
  }, []);

  const score = quiz.filter((item, i) => answers[i] === item.answer).length;
  const chosen = branches.find((b) => b.id === branch)!;

  return (
    <>
      <div className="deep story">
        <div className="wrap masthead">
          <Link className="back" href="/course?topic=psychology">
            All topics
          </Link>
          <h1>What psychology is</h1>
          <p>The scientific study of mind and behaviour: how people and other animals think, feel, act, grow and get along.</p>
          <TopicActions id="psychology" title="What psychology is" />
        </div>
      </div>

      <div className="wrap reader">
        <aside>
          <ol>
            {sections.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={at === id || undefined}>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article>
          <section id="what">
            <h2>What it is</h2>
            <p>
              Psychology studies what you can watch, such as actions, and what goes on inside, such as attention, memory, emotion, motivation and awareness. It uses observation, experiments, interviews, tests
              and statistics to build explanations and check them.
            </p>
            <p>
              The word joins two Greek ones: <i>psyche</i> (life, soul or mind) and <i>logos</i> (study). Questions about the mind are far older than the science laboratory.
            </p>
            <p>Therapy is only one part of it. Psychology looks at everyday as well as troubled functioning, in single people, groups, cultures and bodies.</p>
            <div className="ask">
              <h3>Someone misses an important appointment. Why?</h3>
              <p>Pick your first guess.</p>
              <div className="picks">
                {causes.map((c) => (
                  <button key={c} aria-pressed={guess === c} onClick={() => setGuess(c)}>
                    {c}
                  </button>
                ))}
              </div>
              <p role="status">{guess && `“${guess}” is possible. So are the others, and several can act together. Psychology teaches you to ask better questions before deciding.`}</p>
            </div>
          </section>

          <section id="goals">
            <h2>Four goals</h2>
            <p>Each goal builds on the one before it.</p>
            <div className="steps4" role="group" aria-label="Goals">
              {goals.map((g, i) => (
                <button key={g.name} aria-pressed={goal === i} onClick={() => setGoal(i)}>
                  <b>{i + 1}</b>
                  {g.name}
                </button>
              ))}
            </div>
            <div className="answer" key={goal}>
              <h3>{goals[goal].asks}</h3>
              <p>{goals[goal].how}</p>
              <p>
                <b>Example:</b> {goals[goal].example}
              </p>
            </div>
            <p className="note">
              Describing something does not explain it, and two things moving together does not show that one causes the other. Predictions are about chances, not certainties. Any use must respect consent, dignity, culture
              and rights. This is why the last goal is often called “control”, but “ethical influence” says it better.
            </p>
          </section>

          <section id="branches">
            <h2>Branches</h2>
            <p>Branches organise the subject, but the walls between them are thin. Some mainly do research, some mainly apply it.</p>
            <div className="picks">
              {(["research", "applied"] as const).map((k) => (
                <button
                  key={k}
                  aria-pressed={kind === k}
                  onClick={() => {
                    setKind(k);
                    setBranch(branches.find((b) => b.kind === k)!.id);
                  }}
                >
                  {k === "research" ? "Research branches" : "Applied branches"}
                </button>
              ))}
            </div>
            <div className="cloud">
              {branches
                .filter((b) => b.kind === kind)
                .map((b) => (
                  <button key={b.id} aria-pressed={branch === b.id} onClick={() => setBranch(b.id)}>
                    {b.name}
                  </button>
                ))}
            </div>
            <div className="answer" key={branch}>
              <h3>{chosen.name} psychology</h3>
              <p>{chosen.text}</p>
            </div>
          </section>

          <section id="together">
            <h2>Working together</h2>
            <p>Choose a problem and see which branches join in.</p>
            <div className="picks">
              {cases.map((c, i) => (
                <button key={c.problem} aria-pressed={problem === i} onClick={() => setProblem(i)}>
                  {c.problem}
                </button>
              ))}
            </div>
            <ul className="team" key={problem}>
              {cases[problem].uses.map((id) => (
                <li key={id}>{branches.find((b) => b.id === id)!.name}</li>
              ))}
            </ul>
            <p>{cases[problem].adds}</p>
            <p className="formula">Behaviour and experience come from the person, the body and brain, the situation, the culture and development over time, all acting on one another.</p>
          </section>

          <section id="views">
            <h2>Indian and Western views</h2>
            <p>
              Modern academic psychology grew mainly in Europe and North America around measurement and evidence. India has long traditions of analysing mind, self, suffering, attention and meditation. Neither side is one voice, so read
              these as broad tendencies, not rules.
            </p>
            <div className="picks">
              {views.map((v, i) => (
                <button key={v.name} aria-pressed={view === i} onClick={() => setView(i)}>
                  {v.name}
                </button>
              ))}
            </div>
            <div className="split" key={view}>
              {(["western", "indian"] as const).map((side) => (
                <div key={side}>
                  <h3>{side === "western" ? "Western psychology" : "Indian traditions"}</h3>
                  <ul>
                    {views[view][side].map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <h3>The inner instrument, in four parts</h3>
            <dl className="layers">
              {inner.map(([term, meaning]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{meaning}</dd>
                </div>
              ))}
            </dl>
            <h3>Side by side</h3>
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <td />
                    <th>Western</th>
                    <th>Indian</th>
                  </tr>
                </thead>
                <tbody>
                  {overview.map(([row, a, b]) => (
                    <tr key={row}>
                      <th>{row}</th>
                      <td>{a}</td>
                      <td>{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="note">
              The point is not to pick a winner. Keep the words exact: meditation is not the same as relaxation, Atman is not self-esteem, ahamkara is not Freud’s ego, and manas is not simply the “mind” of cognitive science.
            </p>
          </section>

          <section id="example">
            <h2>One case, two readings: exam anxiety</h2>
            <p>A student has racing thoughts, a tense body, fear of failing and a feeling that low marks would make them worthless.</p>
            {anxiety.map(([question, western, indian]) => (
              <div className="reading" key={question}>
                <h3>{question}</h3>
                <div className="split">
                  <p>
                    <b>Western reading:</b> {western}
                  </p>
                  <p>
                    <b>Indian reading:</b> {indian}
                  </p>
                </div>
              </div>
            ))}
            <p className="note">This is a teaching example, not advice. If worry is getting in the way of your life, speak to a counsellor or doctor.</p>
          </section>

          <section id="myths">
            <h2>Myths</h2>
            <p>Open each one to see what is wrong with it.</p>
            {myths.map(([myth, truth]) => (
              <details key={myth}>
                <summary>{myth}</summary>
                <p>{truth}</p>
              </details>
            ))}
          </section>

          <section id="check">
            <h2>Check yourself</h2>
            {quiz.map((item, i) => (
              <fieldset key={item.q}>
                <legend>{item.q}</legend>
                <div className="picks">
                  {item.options.map((option, j) => (
                    <button
                      key={option}
                      className={answers[i] === undefined ? "" : j === item.answer ? "right" : answers[i] === j ? "wrong" : ""}
                      aria-pressed={answers[i] === j}
                      onClick={() => setAnswers((a) => (a[i] === undefined ? { ...a, [i]: j } : a))}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <p role="status">{answers[i] !== undefined && (answers[i] === item.answer ? "Correct." : `Not quite. The answer is “${item.options[item.answer]}”.`)}</p>
              </fieldset>
            ))}
            {Object.keys(answers).length === quiz.length && (
              <p className="formula">
                {score} of {quiz.length} correct.{" "}
                <button className="text inline" onClick={() => setAnswers({})}>
                  Try again
                </button>
              </p>
            )}
            <TopicActions id="psychology" title="What psychology is" />
          </section>

          <section className="sources">
            <h3>Reading list</h3>
            <p>Taken from the course notes this page is based on. The page is not yet reviewed, and these references have not been checked one by one.</p>
            <ul>
              {reading.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <Link className="btn" href="/course?topic=methods">
              Next topic: Research methods
            </Link>
          </section>
        </article>
      </div>
    </>
  );
}
