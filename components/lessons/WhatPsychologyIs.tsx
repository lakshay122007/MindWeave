"use client";

import Link from "next/link";
import { useState } from "react";
import { anxiety, branches, inner, myths, offers, overview, takeaways, quiz, reading, views } from "@/lib/content/psychology";
import TopicActions from "../TopicActions";
import Shell, { Quiz } from "./Shell";
import { BranchWeb, GoalCycle, InnerJourney, MythOrFact } from "./visuals";

const sections = [
  ["what", "What it is"],
  ["goals", "Four goals"],
  ["branches", "Branches"],
  ["together", "Working together"],
  ["views", "Indian and Western views"],
  ["example", "Exam anxiety"],
  ["myths", "Myth or fact"],
  ["short", "In short"],
  ["check", "Check yourself"],
];

const causes = ["Memory slip", "Stress", "Little motivation", "Poor sleep", "Other people’s demands", "Brain injury"];

export default function WhatPsychologyIs() {
  const [guess, setGuess] = useState<string | null>(null);
  const [kind, setKind] = useState<"research" | "applied">("research");
  const [branch, setBranch] = useState("bio");
  const [view, setView] = useState(0);
  const chosen = branches.find((b) => b.id === branch)!;

  return (
    <Shell id="psychology" title="What psychology is" intro="The scientific study of mind and behaviour: how people and other animals think, feel, act, grow and get along." sections={sections}>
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
            <p>Each goal builds on the one before it, and what you learn sends you round again. Press a goal, or Next.</p>
            <GoalCycle />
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
            <p>Choose a problem, then press a branch on its thread.</p>
            <BranchWeb />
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
            <InnerJourney />
            <details>
              <summary>See all four parts together</summary>
              <ul>
                {inner.map(([term, meaning]) => (
                  <li key={term}>
                    <b>{term}:</b> {meaning}
                  </li>
                ))}
              </ul>
              <p>In this picture the mind is not the same as consciousness: it receives, organises, remembers and responds, while consciousness is what lights it up.</p>
            </details>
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
            <h3>What each side offers</h3>
            <ul>
              {offers.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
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
            <h2>Myth or fact?</h2>
            <MythOrFact />
            <h3>All the myths, explained</h3>
            {myths.map(([myth, truth]) => (
              <details key={myth}>
                <summary>{myth}</summary>
                <p>{truth}</p>
              </details>
            ))}
          </section>

          <section id="short">
            <h2>In short</h2>
            <ul>
              {takeaways.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>

          <section id="check">
            <h2>Check yourself</h2>
            <Quiz items={quiz} />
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
            <Link className="btn" href="/course/methods">
              Next topic: Research methods
            </Link>
          </section>
    </Shell>
  );
}
