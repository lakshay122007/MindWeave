"use client";

import { useEffect, useState } from "react";
import * as c from "@/lib/content/brain";
import { DURATION, PEAK, REST, THRESHOLD, fires, spikeTimes, voltage } from "@/lib/neuron";

const Picks = ({ items, value, onPick, label }: { items: string[]; value: number; onPick: (i: number) => void; label: string }) => (
  <div className="picks" role="group" aria-label={label}>
    {items.map((item, i) => (
      <button key={item} aria-pressed={value === i} onClick={() => onPick(i)}>
        {item}
      </button>
    ))}
  </div>
);

const Stepper = ({ step, count, set }: { step: number; count: number; set: (n: number) => void }) => (
  <div className="stepper">
    <button disabled={step === 0} onClick={() => set(step - 1)}>
      Back
    </button>
    <span>
      Step {step + 1} of {count}
    </span>
    <button onClick={() => set(step + 1 < count ? step + 1 : 0)}>{step + 1 < count ? "Next" : "Start again"}</button>
  </div>
);

const dendrites: [string, number][] = [
  ["M112 128C90 108 74 96 38 84", 12],
  ["M74 100C66 80 66 60 50 38", 7],
  ["M62 94C46 98 32 112 14 114", 6],
  ["M134 116C128 84 138 58 128 24", 11],
  ["M132 66C116 54 106 40 104 20", 6],
  ["M108 176C86 194 66 206 30 208", 11],
  ["M68 203C58 220 56 240 40 258", 6],
  ["M138 188C142 214 128 236 132 274", 10],
  ["M134 232C152 248 168 252 176 272", 6],
];
const branches = ["M590 151C622 148 626 98 660 82", "M590 151C622 152 642 150 676 150", "M590 151C622 156 624 206 656 222"];
const spots: [number, number][] = [[128, 14], [140, 226], [224, 104], [376, 104], [290, 206], [413, 206], [636, 44]];

export function Neuron() {
  const [part, setPart] = useState(0);
  const on = (i: number) => ({ className: part === i ? "part on" : "part", onClick: () => setPart(i) });
  const [x, y] = spots[part];
  return (
    <figure className="diagram">
      <svg viewBox="0 0 720 290" role="img" aria-label={`A neuron, with ${c.neuronParts[part][0]} highlighted`}>
        <g {...on(0)}>
          {dendrites.map(([d, w]) => (
            <path key={d} className="tube-edge" d={d} style={{ strokeWidth: w + 4 }} />
          ))}
        </g>
        <g {...on(1)}>
          <path className="cell" d="M104 124C120 106 138 120 158 114C182 108 196 128 214 138L214 164C196 170 188 192 164 190C144 190 132 196 114 182C96 172 92 166 98 150C100 142 98 132 104 124Z" />
        </g>
        <g {...on(0)}>
          {dendrites.map(([d, w]) => (
            <path key={d} className="tube" d={d} style={{ strokeWidth: w }} />
          ))}
        </g>
        <g {...on(1)}>
          <circle className="nucleus" cx="144" cy="152" r="23" />
          <circle className="nucleolus" cx="151" cy="146" r="7" />
        </g>
        <g {...on(3)}>
          <path className="tube-edge" d="M240 151H592" style={{ strokeWidth: 15 }} />
          <path className="tube" d="M240 151H592" style={{ strokeWidth: 10 }} />
        </g>
        <g {...on(2)}>
          <path className="cell" d="M206 132C220 144 232 145 248 145V157C232 157 220 160 206 170Z" />
        </g>
        <g {...on(4)}>
          {[258, 345, 432, 515].map((sheath) => (
            <g key={sheath}>
              <rect className="myelin" x={sheath} y="132" width="74" height="38" rx="19" />
              <path className="shine" d={`M${sheath + 16} 141H${sheath + 58}`} />
            </g>
          ))}
        </g>
        <g {...on(5)}>
          {[338.5, 425.5, 510.5].map((node) => (
            <circle key={node} className="nucleus" cx={node} cy="151" r="6" />
          ))}
        </g>
        <g {...on(6)}>
          {branches.map((d) => (
            <path key={d} className="tube-edge" d={d} style={{ strokeWidth: 10 }} />
          ))}
          {branches.map((d) => (
            <path key={d} className="tube" d={d} style={{ strokeWidth: 6 }} />
          ))}
          {[[666, 80], [684, 150], [662, 224]].map(([bx, by]) => (
            <g key={by}>
              <circle className="cell" cx={bx} cy={by} r="15" />
              {[[-5, -3], [5, 0], [-2, 6]].map(([a, b]) => (
                <circle key={a} className="messenger" cx={bx + a} cy={by + b} r="2.8" />
              ))}
            </g>
          ))}
        </g>
        <circle className="pulse" r="7">
          <animateMotion dur="2.8s" repeatCount="indefinite" path="M228 151H590C622 148 626 98 660 82" />
        </circle>
        <text className="tag" x={x} y={y}>
          {c.neuronParts[part][0]}
        </text>
        <text x="420" y="266">
          signal travels this way
        </text>
        <path className="arrow" d="M330 278H510M496 271L512 278L496 285" />
      </svg>
      <Picks label="Parts of a neuron" items={c.neuronParts.map((p) => p[0])} value={part} onPick={setPart} />
      <figcaption aria-live="polite">{c.neuronParts[part][1]}</figcaption>
    </figure>
  );
}

const X = (t: number) => 54 + (t / DURATION) * 566;
const Y = (v: number) => 20 + ((PEAK + 10 - v) / (PEAK + 100)) * 220;

export function ActionPotential() {
  const [strength, setStrength] = useState(25);
  const path = Array.from({ length: 601 }, (_, i) => {
    const t = (i / 600) * DURATION;
    return `${i ? "L" : "M"}${X(t).toFixed(1)} ${Y(voltage(t, strength)).toFixed(1)}`;
  }).join("");
  const count = spikeTimes(strength).length;
  return (
    <figure className="diagram scatter">
      <svg viewBox="0 0 640 286" role="img" aria-label={`Voltage over time at stimulus strength ${strength}: ${count} action potentials`}>
        <rect className="above" x="54" y="16" width="566" height={(Y(THRESHOLD) - 16).toFixed(1)} />
        {[40, 0, -40, -70].map((v) => (
          <g key={v}>
            <path className="grid" d={`M54 ${Y(v).toFixed(1)}H620`} />
            <text x="46" y={(Y(v) + 4).toFixed(1)} textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        {[0, 20, 40, 60].map((t) => (
          <text key={t} x={X(t).toFixed(1)} y="262" textAnchor="middle">
            {t}
          </text>
        ))}
        <path className="axis" d="M54 16V244H620" />
        <path className="under" d={`${path}L620 244L54 244Z`} />
        <path className="threshold" d={`M54 ${Y(THRESHOLD).toFixed(1)}H620`} />
        <text x="618" y={(Y(THRESHOLD) - 6).toFixed(1)} textAnchor="end">
          threshold {THRESHOLD}
        </text>
        <path className="fit" d={path} />
        <text className="name" x="337" y="282" textAnchor="middle">
          Time (milliseconds)
        </text>
        <text className="name" transform="translate(13 130) rotate(-90)" textAnchor="middle">
          Voltage (mV)
        </text>
      </svg>
      <label htmlFor="strength">
        Strength of the input: <b>{strength}</b>
      </label>
      <div className="slider" style={{ "--v": strength / 100 } as React.CSSProperties}>
        <div className="rail" aria-hidden="true">
          <i />
        </div>
        <input id="strength" type="range" min="0" max="100" value={strength} onChange={(e) => setStrength(+e.target.value)} />
      </div>
      <figcaption aria-live="polite">
        {fires(strength) ? (
          <>
            <b>
              It fires: {count} action potentials in {DURATION} ms.
            </b>{" "}
            Push harder: they come more often, but each one stays the same height (about {PEAK} mV). This is the all-or-none rule.
          </>
        ) : (
          <>
            <b>Below threshold.</b> A small graded potential rises, then fades. No signal is sent down the axon. It rests at {REST} mV.
          </>
        )}
      </figcaption>
      <p className="small">The red mark on the slider is where it starts to fire. A simplified teaching model, not recorded data.</p>
    </figure>
  );
}

export function Myelin() {
  const [run, setRun] = useState(0);
  return (
    <figure className="diagram">
      <svg viewBox="0 0 720 190" role="img" aria-label="Two axons: the signal on the myelinated one arrives much sooner">
        <text x="20" y="24" textAnchor="start">
          With myelin: jumps from node to node
        </text>
        <path className="tube-edge" d="M24 58H696" style={{ strokeWidth: 18 }} />
        <path className="tube" d="M24 58H696" style={{ strokeWidth: 13 }} />
        {[40, 172, 304, 436, 568].map((x) => (
          <g key={x}>
            <rect className="myelin" x={x} y="38" width="112" height="40" rx="20" />
            <path className="shine" d={`M${x + 20} 48H${x + 92}`} />
          </g>
        ))}
        <text x="20" y="124" textAnchor="start">
          Without myelin: renewed at every point
        </text>
        <path className="tube-edge" d="M24 154H696" style={{ strokeWidth: 18 }} />
        <path className="tube" d="M24 154H696" style={{ strokeWidth: 13 }} />
        {run > 0 && (
          <g key={run}>
            {[["jump", 58], ["crawl", 154]].map(([kind, y]) => (
              <g key={kind} className={`runner ${kind}`}>
                <circle className="halo" cx="26" cy={y} r="20" />
                <circle className="pulse-dot" cx="26" cy={y} r="9" />
              </g>
            ))}
          </g>
        )}
      </svg>
      <div className="picks">
        <button onClick={() => setRun(run + 1)}>{run ? "Send again" : "Send a signal"}</button>
      </div>
      <figcaption>
        Myelin does not create the signal. It changes how fast and how cheaply it travels. This jumping is called <b>saltatory conduction</b>. The speeds shown are for comparison only.
      </figcaption>
    </figure>
  );
}

const drugs = [
  ["No drug", ""],
  ["Agonist", "An agonist copies the messenger or strengthens its effect: more receptors are switched on."],
  ["Antagonist", "An antagonist sits on the receptor without switching it on, so the messenger cannot act."],
  ["Reuptake blocker", "Reuptake is blocked, so the messenger stays in the gap longer and keeps acting."],
];

const vesicles = [[268, 92], [322, 74], [374, 100]];
const molecules = [[252, 188], [286, 204], [316, 182], [350, 198], [386, 186], [300, 180], [366, 212], [270, 212]];
const receptorsAt = [250, 297, 344, 391];

export function Synapse() {
  const [step, setStep] = useState(0);
  const [drug, setDrug] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => (step < 6 ? setStep(step + 1) : setPlaying(false)), 1700);
    return () => clearTimeout(t);
  }, [playing, step]);
  const released = step >= 3;
  const bound = step >= 4 && drug !== 2;
  const cleared = step === 6 && drug !== 3;
  const move = (x: number, y: number, opacity = 1) => ({ transform: `translate(${x}px, ${y}px)`, opacity });
  return (
    <figure className="diagram synapse">
      <svg viewBox="0 0 640 340" role="img" aria-label={`Synapse, step ${step + 1}: ${c.synapseSteps[step][0]}`}>
        <path className="cell" d="M288 -4V30C282 56 188 56 188 116C188 150 220 166 262 166H378C420 166 452 150 452 116C452 56 358 56 352 30V-4" />
        <path className="cell receiving" d="M150 344V266C178 238 222 232 262 232H378C418 232 462 238 490 266V344" />
        <g className="organelle">
          <ellipse cx="402" cy="88" rx="26" ry="14" transform="rotate(30 402 88)" />
          <path d="M386 78C394 90 398 76 404 90C410 102 414 90 420 98" />
        </g>
        {step === 0 && (
          <circle className="pulse-dot" r="10">
            <animateMotion dur="1.2s" repeatCount="indefinite" path="M320 0V70" />
          </circle>
        )}
        {/* calcium channels and ions */}
        {[[200, 150, 1], [440, 150, -1]].map(([x, y, way]) => (
          <g key={x}>
            <rect className="channel" x={x - 5} y={y - 13} width="10" height="26" rx="4" transform={`rotate(${way * -40} ${x} ${y})`} />
            {[0, 1, 2].map((i) => (
              <circle key={i} className="calcium move" r="5" style={step >= 1 ? move(x + way * (24 + i * 13), y - 12 - (i % 2) * 14) : move(x - way * (22 + i * 11), y + 10 + (i % 2) * 12)} />
            ))}
          </g>
        ))}
        {vesicles.map(([x, y]) => (
          <g key={x} className="move" style={move(x, step >= 2 ? 145 : y, released ? 0.4 : 1)}>
            <circle className="vesicle" r="19" />
            {!released && [[-7, -4], [6, -6], [0, 7], [8, 4], [-8, 6]].map(([a, b]) => <circle key={a} className="messenger" cx={a} cy={b} r="3.6" />)}
          </g>
        ))}
        {molecules.map(([x, y], i) => (
          <circle
            key={i}
            className="messenger move"
            r="6"
            style={
              !released
                ? move(vesicles[i % 3][0], 150, 0)
                : cleared
                  ? i % 2
                    ? move(430 - (i % 3) * 14, 140 - (i % 4) * 5, 0.9)
                    : move(i < 3 ? 140 : 510, 190 + i * 5, 0.25)
                  : bound && i < 4
                    ? move(receptorsAt[i], 229)
                    : move(x, y)
            }
          />
        ))}
        {receptorsAt.map((x) => (
          <g key={x}>
            <path className={bound && step >= 5 && !cleared ? "receptor active" : "receptor"} d={`M${x - 17} 224Q${x - 18} 256 ${x} 256Q${x + 18} 256 ${x + 17} 224L${x + 8} 224Q${x + 9} 240 ${x} 240Q${x - 9} 240 ${x - 8} 224Z`} />
            {drug === 2 && <path className="blocker" d={`M${x - 8} 222L${x + 8} 238M${x + 8} 222L${x - 8} 238`} />}
            {drug === 1 && step >= 4 && !cleared && <rect className="blocker" x={x - 6} y="227" width="12" height="12" rx="2" />}
            {step >= 5 && bound && !cleared && (
              <circle className="ion" cx={x} cy="262" r="4">
                <animate attributeName="cy" values="258;318" dur="1.1s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0" dur="1.1s" repeatCount="indefinite" />
              </circle>
            )}
          </g>
        ))}
        {drug === 3 && <path className="blocker" d="M428 118L456 146M456 118L428 146" />}
        <text x="140" y="94" textAnchor="end">
          Sending
          <tspan x="140" dy="1.2em">
            neuron
          </tspan>
        </text>
        <text x="140" y="204" textAnchor="end">
          Synaptic cleft
        </text>
        <text x="140" y="308" textAnchor="end">
          Receiving
          <tspan x="140" dy="1.2em">
            neuron
          </tspan>
        </text>
        <text x="500" y="94" textAnchor="start">
          vesicles
        </text>
        <text x="510" y="258" textAnchor="start">
          receptors
        </text>
      </svg>
      <Stepper
        step={step}
        count={c.synapseSteps.length}
        set={(n) => {
          setPlaying(false);
          setStep(n);
        }}
      />
      <div className="picks">
        <button
          aria-pressed={playing}
          onClick={() => {
            if (!playing && step === 6) setStep(0);
            setPlaying(!playing);
          }}
        >
          {playing ? "Pause" : "Play all steps"}
        </button>
      </div>
      <figcaption aria-live="polite">
        <b>{c.synapseSteps[step][0]}.</b> {c.synapseSteps[step][1]}
      </figcaption>
      <p className="label">What can a drug do? Pick one, then step through.</p>
      <Picks label="Drug action" items={drugs.map((d) => d[0])} value={drug} onPick={setDrug} />
      {drug > 0 && <p aria-live="polite">{drugs[drug][1]}</p>}
    </figure>
  );
}

export function Messengers() {
  const [i, setI] = useState(0);
  const [name, job, note] = c.messengers[i];
  return (
    <div className="ask">
      <Picks label="Neurotransmitters" items={c.messengers.map((m) => m[0])} value={i} onPick={setI} />
      <div aria-live="polite">
        <h3>{name}</h3>
        <p>{job}</p>
        <p>{note}</p>
      </div>
    </div>
  );
}

const map = [
  { id: "all", name: "Nervous system", parent: "", text: "Every neuron and supporting cell in the body, organised in levels.", eg: "Seeing a ball, deciding to catch it and moving your hand use it at several levels." },
  { id: "cns", name: "Central (CNS)", parent: "all", text: "Brain and spinal cord. Brings information together and produces commands.", eg: "Understanding this sentence." },
  { id: "pns", name: "Peripheral (PNS)", parent: "all", text: "Nerves and ganglia outside the brain and spinal cord, including cranial and spinal nerves. Links the CNS to the body.", eg: "The nerve that carries touch from your fingertip." },
  { id: "brain", name: "Brain", parent: "cns", text: "Perception, memory, language, emotion, motivation, planning, consciousness and control of the body.", eg: "Recognising a friend’s face." },
  { id: "cord", name: "Spinal cord", parent: "cns", text: "Carries messages between brain and body and organises some reflexes.", eg: "Pulling your hand off something hot." },
  { id: "somatic", name: "Somatic", parent: "pns", text: "Feeling from skin, muscles and joints, and voluntary control of skeletal muscles. Many movements also get automatic help from cord, brainstem, cerebellum, basal ganglia and cortex.", eg: "Writing with a pen." },
  { id: "auto", name: "Autonomic", parent: "pns", text: "Controls smooth muscle, heart muscle and glands, keeping the inside of the body steady.", eg: "Your heart rate changing without you deciding it." },
  { id: "symp", name: "Sympathetic", parent: "auto", text: "Prepares for activity: exercise, excitement, challenge and threat.", eg: "A pounding heart before speaking to a crowd." },
  { id: "para", name: "Parasympathetic", parent: "auto", text: "Supports rest, digestion and recovery.", eg: "Settling down after a meal." },
  { id: "enteric", name: "Enteric", parent: "auto", text: "The gut’s own network. It can run much of digestion by itself and talks with the brain in both directions.", eg: "The gut squeezing food along." },
];

const under = (id: string): string[] => [id, ...map.filter((n) => n.parent === id).flatMap((n) => under(n.id))];
const body = "M100 8C122 8 132 24 132 44C132 60 124 74 114 80L116 92C140 98 160 102 166 124L188 230L174 234L150 146L146 210C150 240 154 262 150 290L142 412H122L108 300H92L78 412H58L50 290C46 262 50 240 54 210L50 146L26 234L12 230L34 124C40 102 60 98 84 92L86 80C76 74 68 60 68 44C68 24 78 8 100 8Z";

function Figure({ at }: { at: string }) {
  const shown = under(at);
  const lit = (id: string) => (shown.includes(id) ? "nerve on" : "nerve");
  return (
    <svg className="figure" viewBox="0 0 200 420" aria-hidden="true">
      <path className="skin" d={body} />
      <g className={lit("somatic")}>
        <path d="M100 108C80 112 52 112 42 132L22 226M100 108C120 112 148 112 158 132L178 226M100 214C84 232 74 262 72 296L68 404M100 214C116 232 126 262 128 296L132 404" />
        <path d="M31 190L18 214M169 190L182 214M72 296L60 330M128 296L140 330M100 130L70 150M100 130L130 150M100 156L68 178M100 156L132 178" />
      </g>
      <g className={lit("symp")}>
        <path d="M90 104V200M110 104V200" />
        <path d="M90 124C76 126 76 138 92 140M110 150C126 154 122 168 108 170M90 180C76 184 80 198 94 198" />
        {[110, 130, 150, 170, 190].map((y) => (
          <path key={y} d={`M90 ${y}h.1M110 ${y}h.1`} className="knot" />
        ))}
      </g>
      <g className={lit("para")}>
        <path d="M95 66C82 86 90 110 100 134C112 150 106 168 92 180M100 206C92 220 90 232 96 246M100 206C108 220 110 232 104 246" />
      </g>
      <g className={lit("enteric")}>
        <path d="M86 166C112 156 122 178 104 180C82 182 78 196 100 196C122 196 122 210 100 210C82 210 82 224 100 226C116 228 118 216 112 214" />
      </g>
      <g className={lit("cord")}>
        <path className="cord" d="M100 66V212" />
      </g>
      <g className={lit("brain")}>
        <path className="brain" d="M78 40C76 24 90 16 101 18C116 16 128 28 124 42C128 52 116 62 106 58C102 68 92 66 92 58C80 58 74 50 78 40Z" />
        <path className="fold" d="M88 30C96 26 96 38 106 32M86 46C96 40 102 52 114 44" />
      </g>
    </svg>
  );
}

export function SystemMap() {
  const [at, setAt] = useState("all");
  const node = map.find((n) => n.id === at)!;
  const branch = (id: string): React.ReactNode => {
    const item = map.find((n) => n.id === id)!;
    const children = map.filter((n) => n.parent === id);
    return (
      <li key={id}>
        <button aria-pressed={at === id} onClick={() => setAt(id)}>
          {item.name}
        </button>
        {children.length > 0 && <ul>{children.map((n) => branch(n.id))}</ul>}
      </li>
    );
  };
  return (
    <figure className="diagram system">
      <ul className="tree">{branch("all")}</ul>
      <div className="side">
        <Figure at={at} />
        <div aria-live="polite">
          <h3>{node.name}</h3>
          <p>{node.text}</p>
          <p className="small">
            <b>For example:</b> {node.eg}
          </p>
        </div>
      </div>
    </figure>
  );
}

const arc = {
  sensory: "M128 92C220 34 340 40 424 88C462 108 500 118 540 124",
  relay: "M540 124C570 138 572 166 546 176",
  motor: "M546 176C470 214 340 268 196 240",
};

export function Reflex() {
  const [step, setStep] = useState(0);
  const lit = (i: number) => (step === i ? "limb on" : step > i ? "limb done" : "limb");
  const signal = [null, arc.sensory, arc.relay, arc.motor, null][step];
  return (
    <figure className="diagram">
      <svg viewBox="0 0 720 300" role="img" aria-label={`Reflex arc, step ${step + 1}: ${c.reflex[step][0]}`}>
        {/* spinal cord, cut across */}
        <ellipse className="cord-outer" cx="566" cy="150" rx="112" ry="94" />
        <path className={step === 2 ? "cord-inner on" : "cord-inner"} d="M514 88C540 74 552 118 566 118C580 118 592 74 618 88C640 104 616 128 606 146C620 162 650 188 628 210C604 228 586 184 566 180C546 184 528 228 504 210C482 188 512 162 526 146C516 128 492 104 514 88Z" />
        <circle className="cord-hole" cx="566" cy="150" r="6" />
        {/* hot pan */}
        <g className="pan">
          <path d="M18 112H112L104 128H26Z" />
          <path className="handle" d="M18 116H2" />
          <path className="heat" d="M40 142c-8 10 8 14 0 24M66 142c-8 10 8 14 0 24M92 142c-8 10 8 14 0 24" />
        </g>
        <g className={`${lit(0)} hand${step === 4 ? " away" : ""}`}>
          <path className="cell" d="M60 20C66 12 80 14 84 24L92 42C104 38 128 58 130 82C132 100 122 112 114 112C106 112 108 98 104 92C96 96 72 92 66 78L46 62C40 54 48 46 58 52L70 60L58 34C54 26 55 23 60 20Z" />
        </g>
        <g className={`${lit(4)} muscle`}>
          <path className="tendon" d="M40 236H200" />
          <path className="belly" d="M62 236C90 196 150 196 180 236C150 276 90 276 62 236Z" />
          <path className="fibre" d="M76 228C104 214 138 214 166 228M72 240C104 232 138 232 170 240M80 252C106 250 134 250 162 252" />
        </g>
        <g className={lit(1)}>
          <path className="axon" d={arc.sensory} />
          <circle className="cell" cx="424" cy="88" r="15" />
          <circle className="nucleus" cx="424" cy="88" r="6" />
        </g>
        <g className={lit(2)}>
          <path className="axon" d={arc.relay} />
          <circle className="cell" cx="560" cy="152" r="10" />
          <path className="axon dashed" d="M566 120V18M558 30L566 16L574 30" />
        </g>
        <g className={lit(3)}>
          <path className="axon" d={arc.motor} />
          <circle className="cell" cx="546" cy="176" r="14" />
          <circle className="nucleus" cx="546" cy="176" r="6" />
        </g>
        {signal && (
          <circle key={step} className="pulse-dot" r="9">
            <animateMotion dur="1.4s" repeatCount="indefinite" path={signal} />
          </circle>
        )}
        <text x="148" y="32" textAnchor="start">
          skin
        </text>
        <text x="186" y="278" textAnchor="start">
          muscle
        </text>
        <text x="278" y="38">
          sensory neuron
        </text>
        <text x="352" y="284">
          motor neuron
        </text>
        <text x="586" y="28" textAnchor="start">
          to brain
        </text>
        <text x="566" y="272">
          spinal cord
        </text>
      </svg>
      <Stepper step={step} count={c.reflex.length} set={setStep} />
      <figcaption aria-live="polite">
        <b>{c.reflex[step][0]}.</b> {c.reflex[step][1]}
      </figcaption>
    </figure>
  );
}

export function Autonomic() {
  const [mode, setMode] = useState(1);
  const active = mode === 0;
  const beats = active ? 120 : 65;
  const pupil = active ? 14 : 6;
  return (
    <figure className="diagram">
      <Picks label="Which division is leading" items={["Sympathetic leads", "Parasympathetic leads"]} value={mode} onPick={setMode} />
      <div className="organs">
        <div>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path className="vessel" d="M46 30C44 12 54 8 66 12M58 32C62 22 68 20 78 24M40 30C38 20 34 16 30 12" />
            <g className="heart" style={{ animationDuration: `${60 / beats}s` }}>
              <path d="M50 92C26 76 14 60 16 44C18 28 36 22 50 34C64 20 86 28 86 46C86 66 70 78 50 92Z" />
              <path className="shine" d="M26 46C28 38 34 34 40 35" />
            </g>
          </svg>
          <b>Heart</b>
          <span>{active ? "Faster, stronger" : "Slower"}</span>
        </div>
        <div>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <g className={active ? "lungs wide" : "lungs"}>
              <path className="cell" d="M44 34C28 34 12 56 12 76C12 90 22 92 32 86C42 82 44 76 44 66ZM56 34C72 34 88 56 88 76C88 90 78 92 68 86C58 82 56 76 56 66Z" />
              <path className="airway" d="M50 8V40C50 50 40 54 30 62M50 40C50 50 60 54 70 62M38 56L36 70M62 56L64 70" />
            </g>
          </svg>
          <b>Airways</b>
          <span>{active ? "Wider" : "Narrower"}</span>
        </div>
        <div>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path className="white" d="M6 50C26 18 74 18 94 50C74 82 26 82 6 50Z" />
            <circle className="iris" cx="50" cy="50" r="22" />
            <circle className="pupil" cx="50" cy="50" r={pupil} />
            <circle cx="57" cy="43" r="4" fill="#fff" />
          </svg>
          <b>Pupils</b>
          <span>{active ? "Wider" : "Narrower"}</span>
        </div>
        <div>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path className="cell" d="M42 6C42 28 50 28 64 30C88 36 90 68 66 82C48 94 22 90 12 74C28 70 32 76 46 72C62 64 54 50 38 50C28 50 28 36 28 6Z" />
            {[[42, 80], [58, 74], [68, 62], [64, 48]].map(([x, y], i) => (
              <circle key={i} className={active ? "food still" : "food"} style={{ animationDelay: `${i * 0.25}s` }} cx={x} cy={y} r="4" />
            ))}
          </svg>
          <b>Digestion</b>
          <span>{active ? "Turned down" : "Working"}</span>
        </div>
      </div>
      <figcaption>The two often push the same organ in different directions, but they are not simple opposites. It depends on the organ, the situation and the pattern of nerve activity. Sympathetic activity is not only fear: exercise and excitement use it too.</figcaption>
    </figure>
  );
}

const organs: Record<string, React.ReactNode> = {
  hypothalamus: <ellipse cx="96" cy="46" rx="7" ry="5" />,
  pineal: <circle cx="109" cy="36" r="4.5" />,
  pituitary: <circle cx="99" cy="57" r="4.5" />,
  thyroid: <path d="M99 97C92 88 82 92 86 104C90 112 97 106 99 101C101 106 108 112 112 104C116 92 106 88 99 97Z" />,
  cortex: <path d="M70 190C72 176 88 176 90 190C84 184 76 184 70 190ZM110 190C112 176 128 176 130 190C124 184 116 184 110 190Z" />,
  medulla: <path d="M76 190C78 185 83 185 85 190ZM116 190C118 185 123 185 125 190Z" />,
  pancreas: <path d="M80 214C92 200 120 204 128 198C130 210 112 216 100 216C90 222 80 224 80 214Z" />,
  ovaries: (
    <>
      <ellipse cx="82" cy="262" rx="7" ry="5" />
      <ellipse cx="118" cy="262" rx="7" ry="5" />
    </>
  ),
  testes: (
    <>
      <ellipse cx="94" cy="298" rx="5" ry="7" />
      <ellipse cx="106" cy="298" rx="5" ry="7" />
    </>
  ),
};

export function Glands() {
  const [id, setId] = useState("hypothalamus");
  const gland = c.glands.find((g) => g.id === id)!;
  return (
    <figure className="diagram glands">
      <svg viewBox="0 0 200 420" role="img" aria-label={`Body outline showing the ${gland.name}`}>
        <path className="skin" d={body} />
        <path className="faint" d="M76 30C80 16 122 14 124 40C126 56 108 62 96 58C80 60 72 46 76 30ZM72 186C60 192 62 222 76 222C86 220 84 190 72 186ZM128 186C140 192 138 222 124 222C114 220 116 190 128 186Z" />
        {c.glands.map((g) => (
          <g key={g.id} className={g.id === id ? "gland on" : "gland"} onClick={() => setId(g.id)}>
            {organs[g.id]}
          </g>
        ))}
        <circle key={id} className="ring" cx={gland.x} cy={gland.y} r="20" />
      </svg>
      <div>
        <div className="picks" role="group" aria-label="Glands">
          {c.glands.map((g) => (
            <button key={g.id} aria-pressed={g.id === id} onClick={() => setId(g.id)}>
              {g.name}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <h3>{gland.name}</h3>
          <p>
            <b>Hormones:</b> {gland.hormones}
          </p>
          <p>{gland.does}</p>
        </div>
      </div>
    </figure>
  );
}

const axis = [
  ["Stress", "Something is judged as stressful or threatening."],
  ["Hypothalamus", "It releases CRH (corticotropin-releasing hormone)."],
  ["Anterior pituitary", "CRH makes it release ACTH into the blood."],
  ["Adrenal cortex", "ACTH makes it release cortisol."],
  ["Cortisol acts", "Cortisol affects metabolism, heart and blood vessels, immunity and the brain."],
  ["Negative feedback", "Rising cortisol tells the hypothalamus and pituitary to ease off. The loop turns itself down."],
];
const passed = ["", "CRH", "ACTH", "cortisol", ""];

export function StressAxis() {
  const [step, setStep] = useState(0);
  const row = (i: number) => 14 + i * 78;
  return (
    <figure className="diagram">
      <svg className="loop" viewBox="0 0 440 470" role="group" aria-label="The stress loop">
        {axis.slice(1).map((_, i) => (
          <g key={i} className={step > i ? "link-down on" : "link-down"}>
            <path d={`M140 ${row(i) + 46}V${row(i + 1) - 3}M133 ${row(i + 1) - 12}L140 ${row(i + 1) - 3}L147 ${row(i + 1) - 12}`} />
            <text x="156" y={row(i) + 68} textAnchor="start">
              {passed[i]}
            </text>
          </g>
        ))}
        <g className={step === 5 ? "feedback on" : "feedback"}>
          <path d={`M256 ${row(4) + 22}C400 ${row(4)} 400 ${row(1) + 20} 262 ${row(1) + 22}M258 ${row(2) + 22}C330 ${row(2) + 24} 370 ${row(2) + 10} 372 ${row(2) - 10}M274 ${row(1) + 14}L260 ${row(1) + 22}L274 ${row(1) + 31}M272 ${row(2) + 14}L258 ${row(2) + 22}L272 ${row(2) + 31}`} />
          <text x="374" y={row(3) + 28} textAnchor="start">
            ease off
          </text>
          {step === 5 && (
            <circle className="pulse-dot" r="7">
              <animateMotion dur="2s" repeatCount="indefinite" path={`M256 ${row(4) + 22}C400 ${row(4)} 400 ${row(1) + 20} 262 ${row(1) + 22}`} />
            </circle>
          )}
        </g>
        {axis.map(([name], i) => (
          <g key={name} className={step === i ? "stage-node on" : step > i ? "stage-node done" : "stage-node"} role="button" tabIndex={0} aria-pressed={step === i} onClick={() => setStep(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setStep(i))}>
            <rect x="24" y={row(i)} width="232" height="46" rx="23" />
            <text x="140" y={row(i) + 29}>
              {name}
            </text>
          </g>
        ))}
      </svg>
      <Stepper step={step} count={axis.length} set={setStep} />
      <figcaption aria-live="polite">{axis[step][1]}</figcaption>
      <p>
        <b>Alongside it, a faster route:</b> the sympathetic system signals the adrenal medulla, which releases adrenaline and noradrenaline and readies the heart within seconds.
      </p>
    </figure>
  );
}

export function Plasticity() {
  const [strength, setStrength] = useState(2);
  // Without practice the link slowly weakens again.
  useEffect(() => {
    if (strength <= 2) return;
    const t = setTimeout(() => setStrength((s) => s - 1), 2600);
    return () => clearTimeout(t);
  }, [strength]);
  const count = Math.ceil(strength / 2);
  return (
    <figure className="diagram">
      <svg viewBox="0 0 640 200" role="img" aria-label={`Connection strength ${strength} of 10`}>
        <path className="tube-edge smooth" d="M96 100C190 50 290 150 408 100" style={{ strokeWidth: 8 + strength * 1.8 }} />
        <path className="tube smooth" d="M96 100C190 50 290 150 408 100" style={{ strokeWidth: 4 + strength * 1.8 }} />
        <circle className="cell" cx="70" cy="100" r="40" />
        <circle className="nucleus" cx="70" cy="100" r="15" />
        <path className="cell" d="M398 100C398 66 420 54 444 60C462 66 462 134 444 140C420 146 398 134 398 100Z" />
        {Array.from({ length: count + 2 }, (_, i) => (
          <circle key={i} className="messenger" cx={420 + (i % 2) * 18} cy={76 + i * 8} r="4.5" />
        ))}
        <path className="cell" d="M484 56C470 70 470 130 484 144C510 170 590 160 596 100C590 40 510 30 484 56Z" />
        <circle className="nucleus" cx="540" cy="100" r="18" />
        {Array.from({ length: count + 1 }, (_, i) => (
          <rect key={i} className="channel" x="466" y={100 - (count + 1) * 7 + i * 14} width="12" height="10" rx="3" />
        ))}
        <circle key={strength > 2 ? "busy" : "calm"} className="pulse-dot" r="8">
          <animateMotion dur={`${2.8 - strength * 0.18}s`} repeatCount="indefinite" path="M96 100C190 50 290 150 408 100" />
        </circle>
      </svg>
      <div className="meter" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} className={i < strength ? "on" : ""} />
        ))}
      </div>
      <div className="picks">
        <button onClick={() => setStrength((s) => Math.min(10, s + 2))}>Practise</button>
      </div>
      <figcaption aria-live="polite">
        Connection strength {strength} of 10. Press several times, then stop and watch. Used connections tend to strengthen (long-term potentiation is one studied way); others can weaken (long-term depression). This picture is an illustration, not real measurements.
      </figcaption>
    </figure>
  );
}
