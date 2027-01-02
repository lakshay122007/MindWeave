"use client";

import { useEffect, useState } from "react";
import * as c from "@/lib/content/memory";
import { response, rest, serialPosition, trial, untrained } from "@/lib/memory";
import { Picks } from "./parts";

/** The same sound again and again, or after a fright. */
export function Habituation() {
  const [times, setTimes] = useState(0);
  const [scared, setScared] = useState(false);
  const strength = Math.min(1, (scared ? 1.4 : 0.9) * 0.75 ** Math.max(0, times - 1));
  return (
    <figure className="diagram">
      <div className="gauge" role="img" aria-label={times ? `Startle response ${Math.round(strength * 100)} percent` : "No response yet"}>
        <i style={{ width: `${times ? strength * 100 : 0}%` }} />
      </div>
      <div className="controls">
        <button onClick={() => setTimes(times + 1)}>A fan clicks</button>
        <button
          onClick={() => {
            setScared(true);
            setTimes(1);
          }}
        >
          A loud bang first
        </button>
        <button
          onClick={() => {
            setScared(false);
            setTimes(0);
          }}
        >
          Reset
        </button>
      </div>
      <p role="status">
        {!times
          ? "Press the click a few times and watch the response."
          : scared && times < 3
            ? "Sensitization: after the bang you react more strongly than usual."
            : times > 3
              ? "Habituation: a harmless, repeated sound gets less and less response."
              : "A response. Do it again."}
      </p>
      <figcaption>A sketch of the pattern, not measured data.</figcaption>
    </figure>
  );
}

/** Pavlov, trial by trial. */
export function Pavlov() {
  const [s, setS] = useState(untrained);
  const [last, setLast] = useState<"food" | "tone" | "rest" | null>(null);
  const now = response(s);
  const line = "M" + s.history.map((v, i) => `${(50 + i * 18).toFixed(0)} ${(150 - v * 130).toFixed(1)}`).join("L");
  const say =
    last === null
      ? "The tone means nothing yet. Pair it with food a few times."
      : last === "food"
        ? now > 0.8
          ? "Acquisition is nearly complete. Now try the tone on its own."
          : "Acquisition: each pairing adds to the link."
        : last === "tone"
          ? now < 0.15
            ? s.excite > 0.3
              ? "Extinction. The old link is not erased: let a day pass."
              : "No link yet, so no response."
            : "Tone without food: the response is shrinking."
          : now > 0.15
            ? "Spontaneous recovery: some of the response is back after a rest."
            : "A day passes.";
  return (
    <figure className="diagram">
      <p className="readout">
        <b>Response to the tone: {Math.round(now * 100)}%</b>
      </p>
      <svg viewBox="0 0 600 180" role="img" aria-label={`Conditioned response over trials, now ${Math.round(now * 100)} percent`}>
        <path className="axis" d="M50 14V150H580" />
        <path className="fit" d={line} />
        {s.history.map((v, i) => (
          <circle key={i} className="hot" cx={50 + i * 18} cy={(150 - v * 130).toFixed(1)} r="3.5" />
        ))}
        <text x="315" y="172" textAnchor="middle" className="name">
          Trials
        </text>
        <text transform="translate(26 82) rotate(-90)" textAnchor="middle" className="name">
          Response
        </text>
      </svg>
      <div className="controls">
        <button onClick={() => (setS(trial(s, true)), setLast("food"))}>Tone, then food</button>
        <button onClick={() => (setS(trial(s, false)), setLast("tone"))}>Tone alone</button>
        <button onClick={() => (setS(rest(s)), setLast("rest"))}>Let a day pass</button>
        <button onClick={() => (setS(untrained), setLast(null))}>Reset</button>
      </div>
      <p role="status">{say}</p>
      <figcaption>A simplified model in the spirit of Rescorla and Wagner, not data from real dogs.</figcaption>
    </figure>
  );
}

/** Two questions decide which of the four procedures it is. */
export function Consequences() {
  const [add, setAdd] = useState(true);
  const [more, setMore] = useState(true);
  const found = c.consequences.find((x) => x.add === add && x.more === more)!;
  return (
    <figure className="diagram">
      <p className="label">Is something added or removed?</p>
      <Picks label="Added or removed" items={["Added (positive)", "Removed (negative)"]} value={add ? 0 : 1} onPick={(i) => setAdd(i === 0)} />
      <p className="label">Does the behaviour then happen more or less?</p>
      <Picks label="More or less" items={["More (reinforcement)", "Less (punishment)"]} value={more ? 0 : 1} onPick={(i) => setMore(i === 0)} />
      <div className="answer" key={found.name} aria-live="polite">
        <h3>{found.name}</h3>
        <p>{found.text}</p>
      </div>
    </figure>
  );
}

// The characteristic shapes, as points of (time, total responses) on a 100 by 100 field.
const records = [
  "0,0 18,20 25,20 43,40 50,40 68,60 75,60 93,80 100,80",
  "0,0 11,14 23,27 36,43 47,55 61,71 74,84 87,100",
  "0,0 14,3 22,9 25,18 39,21 47,27 50,36 64,39 72,45 75,54 89,57 97,63 100,72",
  "0,0 20,12 38,24 61,37 80,49 100,62",
];
const marks = [
  [25, 50, 75, 100],
  [11, 36, 47, 74],
  [25, 50, 75, 100],
  [20, 38, 80],
];

/** How a schedule changes the shape of responding over time. */
export function Schedules() {
  const [at, setAt] = useState(0);
  const points = records[at].split(" ").map((p) => p.split(",").map(Number));
  const x = (v: number) => 50 + v * 5.2;
  const y = (v: number) => 180 - v * 1.6;
  const height = (t: number) => {
    const i = Math.max(1, points.findIndex((p) => p[0] >= t));
    const [a, b] = [points[i - 1], points[i] ?? points[i - 1]];
    return b[0] === a[0] ? b[1] : a[1] + ((t - a[0]) / (b[0] - a[0])) * (b[1] - a[1]);
  };
  const s = c.schedules[at];
  return (
    <figure className="diagram">
      <Picks label="Schedule" items={c.schedules.map((x) => x.name)} value={at} onPick={setAt} />
      <svg viewBox="0 0 600 212" role="img" aria-label={s.pattern}>
        <path className="axis" d="M50 12V180H580" />
        <path key={at} className="fit draw" pathLength={1} d={"M" + points.map(([t, v]) => `${x(t)} ${y(v)}`).join("L")} />
        {marks[at].map((t) => (
          <path key={t} className="tick" d={`M${x(t)} ${y(height(t)).toFixed(1)}l8 8`} />
        ))}
        <text x="315" y="204" textAnchor="middle" className="name">
          Time
        </text>
        <text transform="translate(28 96) rotate(-90)" textAnchor="middle" className="name">
          Total responses
        </text>
      </svg>
      <div className="answer" key={at} aria-live="polite">
        <p>
          <b>{s.rule}</b> {s.pattern} For example: {s.example.charAt(0).toLowerCase() + s.example.slice(1)}
        </p>
      </div>
      <figcaption>Characteristic shapes; ticks mark rewards. Real curves depend on the task, the learner and the setting.</figcaption>
    </figure>
  );
}

/** Encode, store, retrieve, and what can go wrong at each. */
export function Stores() {
  const [at, setAt] = useState(0);
  const parts = [
    ["Sensory memory", "A very brief trace of what just reached your senses: iconic for sight, echoic for hearing. It is not the same as still perceiving, or as deliberately holding something in mind."],
    ["Short-term store", "A small amount held for a short time. Attention brings information here; without rehearsal or use, much of it is soon gone."],
    ["Long-term store", "Holds information from hours to decades. Encoding puts it there; retrieval brings it back to use."],
  ];
  return (
    <figure className="diagram">
      <div className="boxes">
        {parts.map(([name], i) => (
          <button key={name} aria-pressed={at === i} onClick={() => setAt(i)}>
            {name}
          </button>
        ))}
      </div>
      <p className="between" aria-hidden="true">
        <span>attention →</span>
        <span>encoding → ← retrieval</span>
      </p>
      <div className="answer" key={at} aria-live="polite">
        <p>{parts[at][1]}</p>
      </div>
    </figure>
  );
}

const consonants = "BCDFGHJKLMNPQRSTVWXZ";
const grid = () => {
  const pool = [...consonants].sort(() => Math.random() - 0.5);
  return [pool.slice(0, 4), pool.slice(4, 8), pool.slice(8, 12)];
};

/** Sperling’s partial report: the cue comes only after the letters have gone. */
export function PartialReport() {
  const [letters, setLetters] = useState<string[][] | null>(null);
  const [phase, setPhase] = useState<"idle" | "ready" | "show" | "answer" | "done">("idle");
  const [row, setRow] = useState(0);
  const [typed, setTyped] = useState("");
  useEffect(() => {
    if (phase !== "ready" && phase !== "show") return;
    const t = setTimeout(() => setPhase(phase === "ready" ? "show" : "answer"), phase === "ready" ? 900 : 250);
    return () => clearTimeout(t);
  }, [phase]);
  const start = () => {
    setLetters(grid());
    setRow(Math.floor(Math.random() * 3));
    setTyped("");
    setPhase("ready");
  };
  const right = letters ? [...new Set(typed.toUpperCase())].filter((l) => letters[row].includes(l)).length : 0;
  const where = ["top", "middle", "bottom"][row];
  return (
    <figure className="diagram">
      <div className="flash" aria-live="assertive">
        {phase === "idle" && <p>Twelve letters will flash for a quarter of a second. Then you are told which row to report.</p>}
        {phase === "ready" && <p className="cross">+</p>}
        {(phase === "show" || phase === "done") &&
          letters!.map((r, i) => (
            <p key={i} className={phase === "done" && i === row ? "letters hl" : "letters"}>
              {r.join(" ")}
            </p>
          ))}
        {phase === "answer" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setPhase("done");
            }}
          >
            <label htmlFor="row">Type the {where} row</label>
            <input id="row" autoFocus autoComplete="off" autoCapitalize="characters" maxLength={4} value={typed} onChange={(e) => setTyped(e.target.value)} />
            <button className="btn">Check</button>
          </form>
        )}
      </div>
      {(phase === "idle" || phase === "done") && (
        <div className="controls">
          <button onClick={start}>{phase === "idle" ? "Flash the letters" : "Try again"}</button>
        </div>
      )}
      <p role="status">{phase === "done" && `You got ${right} of 4. You could not know the row in advance, so this suggests how much of the whole grid was briefly available.`}</p>
    </figure>
  );
}

/** Twelve words, then free recall, scored by where each word sat in the list. */
const words = ["river", "candle", "ticket", "monkey", "window", "pepper", "jacket", "planet", "hammer", "cotton", "violin", "garden"];
export function SerialRecall() {
  const [list, setList] = useState(words);
  const [at, setAt] = useState(-1);
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  const showing = at >= 0 && at < list.length;
  useEffect(() => {
    if (!showing) return;
    const t = setTimeout(() => setAt(at + 1), 1200);
    return () => clearTimeout(t);
  }, [at, showing]);
  const said = typed.toLowerCase().split(/[^a-z]+/);
  const recalled = list.map((w) => said.includes(w));
  const parts = serialPosition(recalled);
  const start = () => {
    setList([...words].sort(() => Math.random() - 0.5));
    setTyped("");
    setDone(false);
    setAt(0);
  };
  return (
    <figure className="diagram">
      <div className="flash">
        {at < 0 && <p>Twelve words appear one at a time. Then type all you can, in any order.</p>}
        {showing && (
          <p className="letters" aria-live="assertive">
            {list[at]}
          </p>
        )}
        {at >= list.length && !done && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <label htmlFor="recall">Words you remember</label>
            <textarea id="recall" rows={3} autoFocus value={typed} onChange={(e) => setTyped(e.target.value)} />
            <button className="btn">Show my result</button>
          </form>
        )}
        {done && (
          <div className="bars">
            {["First four", "Middle four", "Last four"].map((name, i) => (
              <div key={name}>
                <b>{parts[i]}%</b>
                <i style={{ height: `${parts[i] * 0.9 + 3}px` }} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {(at < 0 || done) && (
        <div className="controls">
          <button onClick={start}>{done ? "Try again" : "Start the list"}</button>
        </div>
      )}
      <p role="status">{done && `You recalled ${recalled.filter(Boolean).length} of 12. One attempt is noisy; across many people the ends of a list usually do better than the middle.`}</p>
    </figure>
  );
}

export function WorkingMemory() {
  const [at, setAt] = useState(0);
  const box = (i: number, x: number, y: number) => (
    <g className={at === i ? "node on" : "node"} onClick={() => setAt(i)}>
      <rect x={x} y={y} width="170" height="54" rx="14" />
      <text x={x + 85} y={y + 32} textAnchor="middle">
        {c.working[i][0].replace("Visuospatial sketchpad", "Sketchpad")}
      </text>
    </g>
  );
  return (
    <figure className="diagram">
      <svg viewBox="0 0 600 250" role="img" aria-label="The four parts of Baddeley’s model">
        <path className="link" d="M300 70L110 130M300 70V130M300 70L490 130M110 184V210H490V184M300 184V210" />
        {box(0, 215, 16)}
        {box(1, 25, 130)}
        {box(3, 215, 130)}
        {box(2, 405, 130)}
        <text x="300" y="238" textAnchor="middle" className="name">
          Long-term memory
        </text>
      </svg>
      <Picks label="Part" items={c.working.map((w) => w[0])} value={at} onPick={setAt} />
      <div className="answer" key={at} aria-live="polite">
        <p>
          <b>{c.working[at][0]}.</b> {c.working[at][1]}
        </p>
      </div>
    </figure>
  );
}

/** The same twelve letters, hard or easy depending on the grouping. */
export function Chunking() {
  const [grouped, setGrouped] = useState(false);
  return (
    <figure className="diagram">
      <p className="chunks">
        {(grouped ? ["USA", "NASA", "DNA", "TV"] : ["US", "ANA", "SAD", "NAT", "V"]).map((part) => (
          <span key={part}>{part}</span>
        ))}
      </p>
      <div className="controls">
        <button aria-pressed={grouped} onClick={() => setGrouped(!grouped)}>
          {grouped ? "Break the groups" : "Group by meaning"}
        </button>
      </div>
      <figcaption>{grouped ? "Four familiar units instead of twelve separate letters." : "Twelve letters. Try holding them in mind, then group them."}</figcaption>
    </figure>
  );
}

export function LongTermTree() {
  const [kind, setKind] = useState(0);
  const [item, setItem] = useState(0);
  const branch = c.longTerm[kind];
  return (
    <figure className="diagram">
      <p className="label">Long-term memory splits like this.</p>
      <Picks label="Kind" items={c.longTerm.map((k) => k.name)} value={kind} onPick={(i) => (setKind(i), setItem(0))} />
      <p>{branch.note}</p>
      <ul className="tree">
        <li>
          <ul>
            {branch.items.map(([name], i) => (
              <li key={name}>
                <button aria-pressed={item === i} onClick={() => setItem(i)}>
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </li>
      </ul>
      <div className="answer" key={`${kind}${item}`} aria-live="polite">
        <p>{branch.items[item][1]}</p>
      </div>
    </figure>
  );
}

/** The shape of forgetting, with and without coming back to the material. */
export function Spacing() {
  const [reviews, setReviews] = useState(0);
  const days = [2, 7, 16];
  const points: string[] = [];
  let strength = 2;
  let since = 0;
  for (let d = 0; d <= 30; d += 0.5) {
    const kept = 0.25 + 0.75 * Math.exp(-since / strength);
    points.push(`${50 + d * 17.5} ${(170 - kept * 150).toFixed(1)}`);
    if (days.slice(0, reviews).includes(d)) {
      points.push(`${50 + d * 17.5} 20`);
      since = 0;
      strength *= 2.5;
    }
    since += 0.5;
  }
  return (
    <figure className="diagram">
      <svg viewBox="0 0 600 206" role="img" aria-label={`Retention over a month with ${reviews} reviews`}>
        <path className="axis" d="M50 14V170H580" />
        <path className="fit" d={"M" + points.join("L")} />
        <text x="315" y="196" textAnchor="middle" className="name">
          Days after learning
        </text>
        <text transform="translate(26 92) rotate(-90)" textAnchor="middle" className="name">
          Still recalled
        </text>
      </svg>
      <div className="controls">
        {["Study once", "One review", "Two reviews", "Three reviews"].map((name, i) => (
          <button key={name} aria-pressed={reviews === i} onClick={() => setReviews(i)}>
            {name}
          </button>
        ))}
      </div>
      <figcaption>A sketch of the usual shape: quick early loss, then slower. Each well-timed retrieval slows it further. The amounts are not real percentages.</figcaption>
    </figure>
  );
}
