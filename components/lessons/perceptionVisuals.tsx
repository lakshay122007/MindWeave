"use client";

import { useEffect, useMemo, useState } from "react";
import * as c from "@/lib/content/perception";
import { detection, noticeable } from "@/lib/perception";
import { Picks, Slider } from "./parts";

const pct = (v: number) => `${Math.round(v * 100)}%`;

/** The same shape read two ways, depending on its neighbours. */
export function Context() {
  const [row, setRow] = useState(0);
  const items = [["A", "13", "C"], ["12", "13", "14"], ["", "13", ""]][row];
  return (
    <figure className="diagram">
      <p className="glyphs" aria-label={["A, B, C", "12, 13, 14", "The middle shape alone"][row]}>
        {items.map((t, i) => (
          <span key={`${row}-${i}`}>
            {i === 1 ? (
              <svg viewBox="0 0 60 80" aria-hidden="true">
                <path d="M12 12V68M27 12H38C58 12 58 38 38 39C60 40 60 68 38 68H27" />
              </svg>
            ) : (
              t
            )}
          </span>
        ))}
      </p>
      <Picks label="What surrounds it" items={["Among letters", "Among numbers", "Alone"]} value={row} onPick={setRow} />
      <figcaption key={row} className="answer" aria-live="polite">
        {["Here you probably read a B.", "Now the very same marks read as 13.", "Alone it could be either. Your senses receive the same lines every time; your brain decides what they are."][row]}
      </figcaption>
    </figure>
  );
}

/** Which box has more dots? The same extra 8 dots is easy on 20 and hard on 200. */
export function Weber() {
  const [base, setBase] = useState(0);
  const [round, setRound] = useState(1);
  const [pick, setPick] = useState<number | null>(null);
  const start = [20, 80, 200][base];
  const more = round % 3 === 0 || round % 5 === 0 ? 0 : 1;
  const dots = useMemo(() => {
    // A jittered grid keeps dots apart; the shuffle is fixed per round, so server and browser agree.
    const cells = Array.from({ length: 256 }, (_, i) => i);
    const rand = (n: number) => Math.abs(Math.sin(n * 12.9898 + round * 78.233) * 43758.5453) % 1;
    return [0, 1].map((side) => {
      const order = [...cells].sort((a, b) => rand(a + side * 300) - rand(b + side * 300));
      return order.slice(0, start + (side === more ? 8 : 0)).map((i) => [((i % 16) * 10 + 5 + (rand(i + 7) - 0.5) * 5).toFixed(1), (Math.floor(i / 16) * 10 + 5 + (rand(i + 99) - 0.5) * 5).toFixed(1)]);
    });
  }, [start, round, more]);
  const next = (b: number) => {
    setBase(b);
    setPick(null);
    setRound((r) => r + 1);
  };
  return (
    <figure className="diagram">
      <p className="label">Both boxes start with the same number. One gets 8 extra. Which one?</p>
      <div className="twin">
        {dots.map((set, side) => (
          <button key={side} onClick={() => setPick(side)} disabled={pick !== null} className={pick !== null && side === more ? "right" : pick === side ? "wrong" : ""} aria-label={side ? "Right box has more" : "Left box has more"}>
            <svg viewBox="0 0 160 160" aria-hidden="true">
              {set.map(([x, y]) => (
                <circle key={`${x},${y}`} cx={x} cy={y} r="3" />
              ))}
            </svg>
          </button>
        ))}
      </div>
      <p role="status">{pick !== null && `${pick === more ? "Right." : "Not this one."} It was ${start + 8} against ${start}: a change of ${Math.round(800 / start)}%.`}</p>
      <div className="controls">
        {[20, 80, 200].map((n, i) => (
          <button key={n} aria-pressed={base === i} onClick={() => next(i)}>
            Start with {n}
          </button>
        ))}
        <button onClick={() => next(base)}>New pair</button>
      </div>
      <figcaption>The 8 extra dots are a big share of 20 and a tiny share of 200, so they get harder to notice.</figcaption>
    </figure>
  );
}

export function WeberRule() {
  const [i, setI] = useState(100);
  return (
    <figure className="diagram">
      <Slider label="Starting weight" value={i} min={100} max={2000} step={100} onChange={setI} shown={`${i} g`} />
      <p className="readout">
        <b>Add about {noticeable(i, 0.02).toFixed(0)} g</b>
        <span>to feel a difference, if k = 0.02</span>
      </p>
      <figcaption>k here is an example value. Each kind of stimulus has its own fraction.</figcaption>
    </figure>
  );
}

/** Two overlapping bells and a line: move them and watch the four outcomes change. */
export function Detection() {
  const [d, setD] = useState(1.5);
  const [crit, setCrit] = useState(0.75);
  const r = detection(d, crit);
  // The axis runs far enough past both means that each bell comes down to the baseline.
  const x = (v: number) => 40 + (v + 3.5) * 64;
  const bell = (mean: number) =>
    "M" +
    Array.from({ length: 101 }, (_, i) => {
      const v = -3.5 + i * 0.1;
      return `${x(v).toFixed(1)} ${(200 - Math.exp(-((v - mean) ** 2) / 2) * 160).toFixed(1)}`;
    }).join("L") +
    `L${x(6.5)} 200H${x(-3.5)}Z`;
  return (
    <figure className="diagram">
      <svg viewBox="0 0 720 248" role="img" aria-label={`Noise and signal curves. Hits ${pct(r.hit)}, false alarms ${pct(r.falseAlarm)}.`}>
        <path className="curve noise" d={bell(0)} />
        <path className="curve signal" d={bell(d)} />
        <path className="axis" d="M30 200H690" />
        <path className="crit" d={`M${x(crit)} 22V206`} />
        <text x={x(0)} y="240" textAnchor="middle">
          Noise only
        </text>
        <text x={x(d)} y="18" textAnchor="middle">
          With a signal
        </text>
        <text x={x(crit) + 8} y="216" textAnchor="start" className="tag">
          say “yes” from here
        </text>
      </svg>
      <div className="knobs">
        <Slider label="Sensitivity: how far apart they are" value={d} min={0} max={3} step={0.25} onChange={setD} shown={d.toFixed(2)} />
        <Slider label="Criterion: how sure you must be" value={crit} min={-1} max={3} step={0.25} onChange={setCrit} shown={crit < d / 2 ? "says yes easily" : crit > d / 2 ? "cautious" : "balanced"} />
      </div>
      <div className="outcomes" aria-live="polite">
        <p>
          <span>Signal there, said yes</span>
          <b>Hit {pct(r.hit)}</b>
        </p>
        <p>
          <span>Signal there, said no</span>
          <b>Miss {pct(r.miss)}</b>
        </p>
        <p>
          <span>No signal, said yes</span>
          <b>False alarm {pct(r.falseAlarm)}</b>
        </p>
        <p>
          <span>No signal, said no</span>
          <b>Correct rejection {pct(r.correctRejection)}</b>
        </p>
      </div>
      <figcaption>Waiting for an important call, you lower your criterion: more hits, but more false alarms too.</figcaption>
    </figure>
  );
}

/** Stare, then look at blank space: the receptors that adapted leave a ghost image. */
export function Afterimage() {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    if (!left) return;
    const t = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  const done = left === 0;
  return (
    <figure className="diagram">
      <div className="stare">
        <svg viewBox="0 0 200 120" role="img" aria-label={done ? "Blank panel with a centre dot" : "A coloured leaf shape with a centre dot"}>
          {!done && <path className="after" d="M100 8C150 20 158 82 100 112C42 82 50 20 100 8Z" />}
          <circle cx="100" cy="60" r="3.5" />
        </svg>
      </div>
      <div className="controls">
        <button onClick={() => setLeft(20)}>{left === null ? "Start 20 seconds" : done ? "Try again" : "Restart"}</button>
      </div>
      <p role="status">{left === null ? "Press start, then keep your eyes on the dot." : done ? "Keep looking at the dot. A faint shape in a different colour should appear." : `Keep looking at the dot… ${left}`}</p>
      <figcaption>Cells that keep seeing one colour respond less to it. This afterimage is adaptation you can see. It varies between people and screens.</figcaption>
    </figure>
  );
}

type Item = { kind: "circle" | "square" | "triangle"; x: number; y: number; tone: number };
const scene: Item[] = [
  { kind: "circle", x: 60, y: 50, tone: 0 },
  { kind: "square", x: 170, y: 40, tone: 1 },
  { kind: "triangle", x: 280, y: 60, tone: 2 },
  { kind: "square", x: 390, y: 46, tone: 0 },
  { kind: "circle", x: 500, y: 54, tone: 1 },
  { kind: "triangle", x: 90, y: 160, tone: 1 },
  { kind: "circle", x: 210, y: 170, tone: 2 },
  { kind: "square", x: 320, y: 155, tone: 2 },
  { kind: "triangle", x: 430, y: 175, tone: 0 },
  { kind: "circle", x: 540, y: 150, tone: 0 },
  { kind: "square", x: 120, y: 260, tone: 2 },
  { kind: "triangle", x: 250, y: 270, tone: 0 },
  { kind: "circle", x: 370, y: 255, tone: 1 },
  { kind: "square", x: 490, y: 268, tone: 1 },
];
const changes = [7, 2, 12, 5];

const Shape = ({ item }: { item: Item }) => {
  const { kind, x, y, tone } = item;
  const cls = `tone${tone}`;
  if (kind === "circle") return <circle className={cls} cx={x} cy={y} r="24" />;
  if (kind === "square") return <rect className={cls} x={x - 22} y={y - 22} width="44" height="44" rx="4" />;
  return <path className={cls} d={`M${x} ${y - 27}L${x + 27} ${y + 21}H${x - 27}Z`} />;
};

/** The flicker method: two views of a scene with a blank between them, and one thing differs. */
export function ChangeBlindness() {
  const [round, setRound] = useState(0);
  const [running, setRunning] = useState(false);
  const [frame, setFrame] = useState(0);
  const [found, setFound] = useState(false);
  const [misses, setMisses] = useState(0);
  const changed = changes[round % changes.length];
  useEffect(() => {
    if (!running || found) return;
    const t = setTimeout(() => setFrame((f) => (f + 1) % 4), frame % 2 ? 200 : 900);
    return () => clearTimeout(t);
  }, [running, frame, found]);
  const blank = running && !found && frame % 2 === 1;
  const second = frame === 2 || found;
  return (
    <figure className="diagram">
      <svg viewBox="0 0 600 320" role="group" aria-label="A scene of coloured shapes. One changes colour between views." className={running ? "flicker" : ""}>
        {!blank &&
          scene.map((item, i) => {
            const now = i === changed && second ? { ...item, tone: (item.tone + 1) % 3 } : item;
            return (
              <g
                key={i}
                className={found && i === changed ? "found" : ""}
                role="button"
                tabIndex={running && !found ? 0 : -1}
                aria-label={`${["Coral", "Gold", "Blue"][now.tone]} ${item.kind}, number ${i + 1}`}
                onClick={() => running && (i === changed ? setFound(true) : setMisses((m) => m + 1))}
                onKeyDown={(e) => e.key === "Enter" && running && (i === changed ? setFound(true) : setMisses((m) => m + 1))}
              >
                <Shape item={now} />
              </g>
            );
          })}
      </svg>
      <div className="controls">
        {!running ? (
          <button onClick={() => setRunning(true)}>Start flickering</button>
        ) : (
          <button
            onClick={() => {
              setRunning(false);
              setFound(false);
              setFrame(0);
              setMisses(0);
              if (found) setRound(round + 1);
            }}
          >
            {found ? "Another one" : "Stop"}
          </button>
        )}
        {running && !found && <button onClick={() => setFound(true)}>Show me</button>}
      </div>
      <p role="status">{found ? `That one changes colour${misses ? `, after ${misses} other taps` : ""}.` : running ? (misses ? "Not that one. Keep looking." : "Tap the shape that keeps changing.") : "One shape changes colour each time the screen blinks."}</p>
    </figure>
  );
}

/** One drawing per grouping rule, with the rule switched off and on. */
export function Gestalt() {
  const [rule, setRule] = useState(0);
  const [on, setOn] = useState(true);
  const dot = (x: number, y: number, k: string, cls = "ink", r = 9) => <circle key={k} className={cls} cx={x} cy={y} r={r} />;
  const row = Array.from({ length: 6 }, (_, i) => i);
  const art = () => {
    if (rule === 0) return row.flatMap((i) => row.slice(0, 4).map((j) => dot(110 + i * 70 + (on ? Math.floor(i / 2) * 44 - 44 : 0), 40 + j * 45, `${i}${j}`)));
    if (rule === 1) return row.flatMap((i) => row.slice(0, 4).map((j) => dot(125 + i * 70, 40 + j * 45, `${i}${j}`, on && j % 2 ? "hot" : "ink")));
    if (rule === 2)
      return (
        <>
          <path className="line" d="M80 180C220 170 380 40 520 30" />
          <path className={on ? "line" : "line hotline"} d="M90 40C230 50 370 160 510 185" />
          {!on && <circle className="gap" cx="300" cy="108" r="16" />}
        </>
      );
    if (rule === 3) return <circle className="line" cx="300" cy="105" r="80" strokeDasharray={on ? "100 26" : "14 112"} />;
    if (rule === 4)
      return row.flatMap((i) =>
        row.slice(0, 3).map((j) => {
          const flock = (i + j) % 2 === 0;
          return (
            <g key={`${i}${j}`} className={on && flock ? "drift" : ""}>
              {dot(125 + i * 70, 55 + j * 50, "d")}
            </g>
          );
        }),
      );
    if (rule === 5)
      return (
        <>
          {on && (
            <>
              <rect className="region" x="95" y="65" width="200" height="80" rx="18" />
              <rect className="region" x="305" y="65" width="200" height="80" rx="18" />
            </>
          )}
          {Array.from({ length: 6 }, (_, i) => dot(130 + i * 68, 105, `r${i}`))}
        </>
      );
    // A vase between two faces in profile, drawn from one outline and its mirror image.
    const face = "M200 20H232C232 40 252 50 246 70C244 78 262 92 262 100C262 106 246 106 246 112C254 118 250 124 244 126C250 132 246 140 238 142C244 160 232 170 220 174V190H200Z";
    return (
      <>
        <rect className={on ? "vase hotfill" : "vase"} x="200" y="20" width="200" height="170" />
        <path className={on ? "faces" : "faces hotfill"} d={face} />
        <path className={on ? "faces" : "faces hotfill"} d={face} transform="translate(600 0) scale(-1 1)" />
      </>
    );
  };
  const toggle = rule === 6 ? ["Look at the faces", "Look at the vase"] : rule === 2 ? ["Colour the other way", "Back to normal"] : ["Switch it off", "Switch it on"];
  return (
    <figure className="diagram">
      <Picks label="Gestalt principle" items={c.gestalt.map((g) => g[0])} value={rule} onPick={(i) => (setRule(i), setOn(true))} />
      <svg viewBox="0 0 600 210" role="img" aria-label={`${c.gestalt[rule][0]}: ${c.gestalt[rule][1]}`}>
        {art()}
      </svg>
      <div className="controls">
        <button onClick={() => setOn(!on)}>{on ? toggle[0] : toggle[1]}</button>
      </div>
      <div className="answer" key={rule} aria-live="polite">
        <p>
          <b>{c.gestalt[rule][1]}</b> {c.gestalt[rule][2]}
        </p>
      </div>
    </figure>
  );
}

/** A flat picture that gains depth one cue at a time. */
export function DepthScene() {
  const [cues, setCues] = useState<number[]>([]);
  const on = (i: number) => cues.includes(i);
  const flip = (i: number) => setCues(on(i) ? cues.filter((x) => x !== i) : [...cues, i]);
  const posts = [
    { x: 120, k: 1 },
    { x: 220, k: 0.68 },
    { x: 282, k: 0.46 },
  ];
  return (
    <figure className="diagram">
      <svg viewBox="0 0 640 320" role="img" aria-label={cues.length ? `A scene using ${cues.map((i) => c.depthCues[i][0]).join(", ")}` : "Three equal shapes in a flat row"}>
        <rect className="sky" x="0" y="0" width="640" height="130" />
        <rect className="land" x="0" y="130" width="640" height="190" />
        {on(2) && <path className="road" d="M60 320L316 130H324L580 320Z" />}
        {on(3) &&
          [146, 156, 170, 190, 218, 260, 312].map((y, row) => (
            <path key={y} className="grain" style={{ strokeWidth: 1 + row * 0.6, strokeDasharray: `${2 + row * 2} ${8 + row * 5}` }} d={`M0 ${y}H640`} />
          ))}
        {posts
          .map((p, i) => ({ ...p, i }))
          .reverse()
          .map(({ x, k, i }) => {
            const size = on(1) ? k : 0.75;
            const h = 130 * size;
            const cx = on(0) ? [270, 325, 372][i] : 170 + i * 150;
            const base = on(4) ? [290, 225, 185][i] : 250;
            return (
              <g key={x} className="tree-shape" style={{ transform: `translate(${cx}px, ${base}px)` }}>
                {on(5) && <ellipse className="shadow" cx={26 * size} cy="0" rx={48 * size} ry={9 * size} />}
                <rect className="trunk" x={-8 * size} y={-h * 0.4} width={16 * size} height={h * 0.4} />
                <circle className="crown" cx="0" cy={-h * 0.65} r={42 * size} />
                {on(5) && <path className="shade" d={`M0 ${-h * 0.65 - 42 * size}A${42 * size} ${42 * size} 0 0 1 0 ${-h * 0.65 + 42 * size}A${24 * size} ${42 * size} 0 0 0 0 ${-h * 0.65 - 42 * size}Z`} />}
              </g>
            );
          })}
      </svg>
      <div className="controls" role="group" aria-label="Depth cues">
        {c.depthCues.map(([name], i) => (
          <button key={name} aria-pressed={on(i)} onClick={() => flip(i)}>
            {name}
          </button>
        ))}
        <button onClick={() => setCues(cues.length === 6 ? [] : [0, 1, 2, 3, 4, 5])}>{cues.length === 6 ? "Flat again" : "All on"}</button>
      </div>
      <figcaption aria-live="polite">{cues.length ? c.depthCues[cues[cues.length - 1]][1] : "Switch on cues one by one. Each works with a single eye (monocular)."}</figcaption>
    </figure>
  );
}

/** Both eyes, and what moving your head does. */
export function Disparity() {
  const [dist, setDist] = useState(3);
  const [head, setHead] = useState(0);
  const near = 10 - dist;
  return (
    <figure className="diagram">
      <h4>What each eye sees</h4>
      <div className="twin eyes">
        {[-1, 1].map((eye) => (
          <div key={eye}>
            <svg viewBox="0 0 200 110" role="img" aria-label={`${eye < 0 ? "Left" : "Right"} eye view`}>
              <rect className="frame" x="1" y="1" width="198" height="108" rx="12" />
              <path className="ref" d="M100 20V90" />
              <circle className="hot" cx={100 - eye * near * 7} cy="55" r={8 + near} />
            </svg>
            <p>{eye < 0 ? "Left eye" : "Right eye"}</p>
          </div>
        ))}
      </div>
      <Slider label="Distance of the ball" value={dist} min={1} max={9} step={1} onChange={setDist} shown={dist < 4 ? "near" : dist < 7 ? "middle" : "far"} />
      <figcaption>
        The nearer the ball, the more the two views disagree (retinal disparity), and the more your eyes turn inward to look at it (convergence). The line is a far-off reference.
      </figcaption>
      <h4>Move your head</h4>
      <svg viewBox="0 0 600 160" role="img" aria-label="Near, middle and far posts shift by different amounts as you move">
        {[
          { y: 40, shift: 0.4, h: 22, label: "far", x: 230 },
          { y: 80, shift: 1.3, h: 36, label: "middle", x: 340 },
          { y: 130, shift: 3, h: 56, label: "near", x: 300 },
        ].map((p) => (
          <g key={p.label} style={{ transform: `translateX(${-head * p.shift}px)` }} className="post">
            <rect className="hot" x={p.x} y={p.y - p.h / 2} width={p.h / 4} height={p.h} rx="3" />
            <text x={p.x + p.h / 4 + 8} y={p.y + 5} textAnchor="start">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
      <Slider label="Your position" value={head} min={-60} max={60} step={5} onChange={setHead} shown={head < 0 ? "left" : head > 0 ? "right" : "middle"} />
      <figcaption>Nearby things sweep past faster than distant ones (motion parallax). This one needs only one eye.</figcaption>
    </figure>
  );
}

/** Apparent motion from two lamps, and induced motion from a moving frame. */
export function Motion() {
  const [kind, setKind] = useState(0);
  const [gap, setGap] = useState(250);
  const [playing, setPlaying] = useState(false);
  const [lamp, setLamp] = useState(0);
  useEffect(() => {
    if (!playing || kind !== 0) return;
    const t = setInterval(() => setLamp((l) => 1 - l), gap);
    return () => clearInterval(t);
  }, [playing, gap, kind]);
  return (
    <figure className="diagram">
      <Picks label="Kind of motion" items={["Apparent motion", "Induced motion"]} value={kind} onPick={(i) => (setKind(i), setPlaying(false))} />
      <svg viewBox="0 0 600 150" role="img" aria-label={kind ? "A still dot inside a moving frame" : "Two lamps lighting in turn"}>
        {kind === 0 ? (
          [200, 400].map((x, i) => <circle key={x} className={lamp === i ? "hot" : "lamp"} cx={x} cy="75" r="26" />)
        ) : (
          <>
            <rect className={playing ? "frame sway" : "frame"} x="190" y="20" width="220" height="110" rx="10" />
            <circle className="hot" cx="300" cy="75" r="12" />
          </>
        )}
      </svg>
      {kind === 0 && <Slider label="Time between flashes" value={gap} min={200} max={900} step={50} onChange={setGap} shown={`${(gap / 1000).toFixed(2)} s`} />}
      <div className="controls">
        <button onClick={() => setPlaying(!playing)}>{playing ? "Stop" : "Play"}</button>
      </div>
      <figcaption>
        {kind === 0
          ? "Nothing travels between the lamps, yet with quick flashes one light seems to jump across. Films and animation rely on this."
          : "The dot never moves. The frame does, and the dot can seem to drift the other way."}
      </figcaption>
    </figure>
  );
}

/** Two identical greys on different surrounds. */
export function Lightness() {
  const [plain, setPlain] = useState(false);
  return (
    <figure className="diagram">
      <svg viewBox="0 0 600 180" role="img" aria-label="Two grey squares of exactly the same shade">
        <rect className="dk" x="60" y="10" width="240" height="160" style={{ opacity: plain ? 0 : 1 }} />
        <rect className="lt" x="300" y="10" width="240" height="160" style={{ opacity: plain ? 0 : 1 }} />
        <rect className="mid" x="145" y="55" width="70" height="70" />
        <rect className="mid" x="385" y="55" width="70" height="70" />
        {plain && <rect className="mid" x="215" y="82" width="170" height="16" />}
      </svg>
      <div className="controls">
        <button aria-pressed={plain} onClick={() => setPlain(!plain)}>
          {plain ? "Put the backgrounds back" : "Remove the backgrounds"}
        </button>
      </div>
      <figcaption>The two squares are one shade. Your visual system judges lightness against the surroundings, which normally keeps surfaces looking the same under changing light.</figcaption>
    </figure>
  );
}

/** Classic geometric illusions, each with a way to check the truth. */
export function Illusions() {
  const names = ["Müller-Lyer", "Ponzo", "Ebbinghaus", "Necker cube", "Impossible fork"];
  const text = [
    "The two shafts are equally long. The fins change the space each seems to sit in.",
    "The two bars are identical. The converging lines suggest depth, so the “farther” bar looks bigger.",
    "The two centre circles are the same size. Big neighbours shrink one; small neighbours swell the other.",
    "One drawing, two stable readings: which face is in front keeps flipping. This is an ambiguous figure.",
    "Count the prongs at each end: two on the left, three on the right. Each part looks fine, but no solid object could be shaped like this.",
  ];
  const [at, setAt] = useState(0);
  const [check, setCheck] = useState(false);
  const ring = (cx: number, r: number, far: number, count: number) =>
    Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2;
      return <circle key={i} className="ink" cx={(cx + Math.cos(a) * far).toFixed(1)} cy={(110 + Math.sin(a) * far).toFixed(1)} r={r} />;
    });
  return (
    <figure className="diagram">
      <Picks label="Illusion" items={names} value={at} onPick={(i) => (setAt(i), setCheck(false))} />
      <svg viewBox="0 0 600 220" role="img" aria-label={names[at]}>
        {at === 0 && (
          <>
            <path className="line" d="M180 70H420M204 46L180 70L204 94M396 46L420 70L396 94" />
            <path className="line" d="M180 150H420M156 126L180 150L156 174M444 126L420 150L444 174" />
            {check && <path className="guide" d="M180 20V200M420 20V200" />}
          </>
        )}
        {at === 1 && (
          <>
            <path className="line" d="M150 210L270 15M450 210L330 15" />
            <path className="rod" d="M250 65H350M250 165H350" />
            {check && <path className="guide" d="M250 20V200M350 20V200" />}
          </>
        )}
        {at === 2 && (
          <>
            {ring(160, 30, 70, 5)}
            {ring(440, 10, 40, 8)}
            <circle className="hot" cx="160" cy="110" r="22" />
            <circle className="hot" cx="440" cy="110" r="22" />
            {check && <path className="guide" d="M100 88H500M100 132H500" />}
          </>
        )}
        {at === 3 && (
          <>
            <path className="line" d="M230 80H350V200H230ZM270 40H390V160H270ZM230 80L270 40M350 80L390 40M350 200L390 160M230 200L270 160" />
            {check && <path className="face" d="M230 80H350V200H230Z" />}
          </>
        )}
        {at === 4 && (
          <>
            <path className="line" d="M150 60H440M150 60V160M150 160H440M190 85H440M190 135H440M190 85V135M262 100H440M262 120H440" />
            <ellipse className="line" cx="440" cy="72.5" rx="7" ry="12.5" />
            <ellipse className="line" cx="440" cy="110" rx="6" ry="10" />
            <ellipse className="line" cx="440" cy="147.5" rx="7" ry="12.5" />
          </>
        )}
      </svg>
      {at < 4 && (
        <div className="controls">
          <button aria-pressed={check} onClick={() => setCheck(!check)}>
            {at === 3 ? (check ? "Hide the front face" : "Mark one face") : check ? "Hide the guides" : "Check with guides"}
          </button>
        </div>
      )}
      <figcaption key={at} className="answer">{text[at]}</figcaption>
    </figure>
  );
}
