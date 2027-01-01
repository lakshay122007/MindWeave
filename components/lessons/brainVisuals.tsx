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

export function Neuron() {
  const [part, setPart] = useState(0);
  const on = (i: number) => ({ className: part === i ? "on" : undefined, onClick: () => setPart(i) });
  return (
    <figure className="diagram">
      <svg viewBox="0 0 640 260" role="img" aria-label={`A neuron, with ${c.neuronParts[part][0]} highlighted`}>
        <g {...on(0)}>
          <path className="line thick" d="M92 130 C70 100 60 90 22 78 M60 91 C52 70 56 52 44 34 M96 118 C94 80 112 66 108 30 M104 60 C90 46 82 40 78 22 M92 140 C66 160 52 176 18 182 M54 172 C50 196 60 210 50 236 M100 150 C104 188 88 208 96 240" />
        </g>
        <g {...on(1)}>
          <path className="fill" d="M84 112 C104 92 150 96 162 122 C178 132 174 140 162 142 C148 168 104 170 88 150 C74 138 74 124 84 112Z" />
          <circle className="core" cx="118" cy="130" r="15" />
        </g>
        <g {...on(2)}>
          <path className="fill" d="M158 119 C172 128 180 127 192 127 L192 135 C180 135 172 138 158 148Z" />
        </g>
        <g {...on(3)}>
          <path className="line" d="M190 131 H524" />
        </g>
        <g {...on(4)}>
          {[200, 282, 364, 446].map((x) => (
            <rect key={x} className="fill" x={x} y="117" width="68" height="28" rx="14" />
          ))}
        </g>
        <g {...on(5)}>
          {[275, 357, 439].map((x) => (
            <circle key={x} className="node" cx={x} cy="131" r="7" />
          ))}
        </g>
        <g {...on(6)}>
          <path className="line" d="M524 131 C560 128 566 96 600 86 M524 131 C566 130 576 132 612 130 M524 131 C560 136 566 168 598 180" />
          {[[604, 85], [617, 130], [602, 182]].map(([x, y]) => (
            <circle key={y} className="fill" cx={x} cy={y} r="9" />
          ))}
        </g>
        <text x="330" y="214">
          signal travels this way
        </text>
        <path className="arrow" d="M250 228 H410 M398 220 L412 228 L398 236" />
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
        {[40, 0, -40, -70].map((v) => (
          <g key={v}>
            <path className="grid" d={`M54 ${Y(v)}H620`} />
            <text x="46" y={Y(v) + 4} textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        {[0, 20, 40, 60].map((t) => (
          <text key={t} x={X(t)} y="262" textAnchor="middle">
            {t}
          </text>
        ))}
        <path className="axis" d="M54 16V244H620" />
        <path className="threshold" d={`M54 ${Y(THRESHOLD)}H620`} />
        <text x="618" y={Y(THRESHOLD) - 6} textAnchor="end">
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
      <div className="slider">
        <div className="rail">
          <i style={{ width: `${strength}%` }} />
          <input id="strength" type="range" min="0" max="100" value={strength} onChange={(e) => setStrength(+e.target.value)} />
        </div>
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
      <p className="small">A simplified teaching model, not recorded data.</p>
    </figure>
  );
}

export function Myelin() {
  const [run, setRun] = useState(0);
  return (
    <figure className="diagram">
      <svg viewBox="0 0 640 150" role="img" aria-label="Two axons: the signal on the myelinated one arrives much sooner">
        <text x="10" y="24" textAnchor="start">
          With myelin: jumps from node to node
        </text>
        <path className="line" d="M10 48H630" />
        {[20, 144, 268, 392, 516].map((x) => (
          <rect key={x} className="fill" x={x} y="36" width="110" height="24" rx="12" />
        ))}
        <text x="10" y="102" textAnchor="start">
          Without myelin: renewed at every point
        </text>
        <path className="line" d="M10 122H630" />
        {run > 0 && (
          <g key={run}>
            <circle className="pulse jump" cx="12" cy="48" r="9" />
            <circle className="pulse crawl" cx="12" cy="122" r="9" />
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

const vesicles = [[262, 82], [320, 70], [378, 86]];
const molecules = [[262, 168], [290, 178], [318, 162], [348, 176], [380, 166], [304, 150], [362, 152]];
const receptorsAt = [250, 296, 342, 388];

export function Synapse() {
  const [step, setStep] = useState(0);
  const [drug, setDrug] = useState(0);
  const released = step >= 3;
  const bound = step >= 4 && drug !== 2;
  const cleared = step === 6 && drug !== 3;
  return (
    <figure className="diagram synapse">
      <svg viewBox="0 0 640 270" role="img" aria-label={`Synapse, step ${step + 1}: ${c.synapseSteps[step][0]}`}>
        <path className="cell" d="M286 0V30C286 46 214 52 214 100C214 124 232 136 260 136H380C408 136 426 124 426 100C426 52 354 46 354 30V0" />
        <path className="cell" d="M170 270V226C170 206 200 198 240 198H400C440 198 470 206 470 226V270" />
        {step === 0 && <path className="spark" d="M326 4L310 34H324L312 64" />}
        {step >= 1 &&
          [[226, 108], [236, 90], [414, 108]].map(([x, y]) => (
            <circle key={`${x}${y}`} className="calcium" cx={x} cy={y} r="5" />
          ))}
        {vesicles.map(([x, y]) => (
          <g key={x} className="vesicle" style={{ transform: `translate(${x}px, ${step >= 2 ? 127 : y}px)` }}>
            <circle r="17" opacity={released ? 0.35 : 1} />
            {!released && [[-6, -3], [5, -5], [0, 7]].map(([a, b]) => <circle key={a} className="molecule" cx={a} cy={b} r="3.5" />)}
          </g>
        ))}
        {released &&
          molecules.map(([x, y], i) => (
            <circle
              key={i}
              className="molecule move"
              r="5"
              style={{ transform: cleared ? (i % 2 ? `translate(${280 + i * 14}px, 116px)` : `translate(${i < 3 ? 130 : 520}px, ${170 + i * 4}px)`) : bound && i < 4 ? `translate(${receptorsAt[i]}px, 192px)` : `translate(${x}px, ${y}px)`, opacity: cleared ? 0.3 : 1 }}
            />
          ))}
        {receptorsAt.map((x) => (
          <g key={x}>
            <path className={bound && step >= 5 && !cleared ? "receptor active" : "receptor"} d={`M${x - 13} 188V210H${x + 13}V188`} />
            {drug === 2 && <path className="blocker" d={`M${x - 8} 188L${x + 8} 204M${x + 8} 188L${x - 8} 204`} />}
            {drug === 1 && step >= 4 && !cleared && <rect className="blocker" x={x - 6} y="194" width="12" height="12" />}
          </g>
        ))}
        {drug === 3 && <path className="blocker" d="M404 60L428 84M428 60L404 84" />}
        {step >= 5 && bound && !cleared && <path className="arrow" d="M320 218V252M310 242L320 254L330 242" />}
        <text x="150" y="80" textAnchor="end">
          Sending neuron
        </text>
        <text x="150" y="176" textAnchor="end">
          Synaptic cleft
        </text>
        <text x="150" y="252" textAnchor="end">
          Receiving neuron
        </text>
      </svg>
      <Stepper step={step} count={c.synapseSteps.length} set={setStep} />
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
  { id: "all", name: "Nervous system", parent: "", text: "Every neuron and supporting cell in the body, organised in levels." },
  { id: "cns", name: "Central (CNS)", parent: "all", text: "Brain and spinal cord. Brings information together and produces commands." },
  { id: "pns", name: "Peripheral (PNS)", parent: "all", text: "Nerves and ganglia outside the brain and spinal cord, including cranial and spinal nerves. Links the CNS to the body." },
  { id: "brain", name: "Brain", parent: "cns", text: "Perception, memory, language, emotion, motivation, planning, consciousness and control of the body." },
  { id: "cord", name: "Spinal cord", parent: "cns", text: "Carries messages between brain and body and organises some reflexes." },
  { id: "somatic", name: "Somatic", parent: "pns", text: "Feeling from skin, muscles and joints, and voluntary control of skeletal muscles. Many movements also get automatic help from cord, brainstem, cerebellum, basal ganglia and cortex." },
  { id: "auto", name: "Autonomic", parent: "pns", text: "Controls smooth muscle, heart muscle and glands, keeping the inside of the body steady." },
  { id: "symp", name: "Sympathetic", parent: "auto", text: "Prepares for activity: exercise, excitement, challenge and threat." },
  { id: "para", name: "Parasympathetic", parent: "auto", text: "Supports rest, digestion and recovery." },
  { id: "enteric", name: "Enteric", parent: "auto", text: "The gut’s own network. It can run much of digestion by itself and talks with the brain in both directions." },
];

export function SystemMap() {
  const [at, setAt] = useState("all");
  const branch = (id: string): React.ReactNode => {
    const node = map.find((n) => n.id === id)!;
    const children = map.filter((n) => n.parent === id);
    return (
      <li key={id}>
        <button aria-pressed={at === id} onClick={() => setAt(id)}>
          {node.name}
        </button>
        {children.length > 0 && <ul>{children.map((n) => branch(n.id))}</ul>}
      </li>
    );
  };
  return (
    <figure className="diagram">
      <ul className="tree">{branch("all")}</ul>
      <figcaption aria-live="polite">{map.find((n) => n.id === at)!.text}</figcaption>
    </figure>
  );
}

export function Reflex() {
  const [step, setStep] = useState(0);
  const lit = (i: number) => (step === i ? " on" : step > i ? " done" : "");
  return (
    <figure className="diagram">
      <svg viewBox="0 0 640 230" role="img" aria-label={`Reflex arc, step ${step + 1}: ${c.reflex[step][0]}`}>
        <ellipse className="cell" cx="520" cy="112" rx="92" ry="74" />
        <path className="cell inner" d="M486 70C510 92 530 92 554 70C560 96 546 106 546 112C546 120 562 128 556 156C532 132 508 132 484 156C478 128 494 120 494 112C494 104 480 96 486 70Z" />
        <g className={`path${lit(0)}`}>
          <path className="fill" d="M46 60c14-22 20-6 12 8 18-6 20 10 2 14 16 6 8 20-8 12l-22-8c-8-10 0-26 16-26z" />
        </g>
        <path className={`path line${lit(1)}`} d="M62 74C200 20 340 40 496 88" />
        <circle className={`path fill${lit(2)}`} cx="506" cy="112" r="11" />
        <path className={`path line${lit(3)}`} d="M496 136C360 196 260 206 150 168" />
        <g className={`path${lit(4)}`}>
          <path className="fill" d="M44 164C70 136 128 140 158 168C126 188 74 194 44 164Z" />
        </g>
        <path className={`path line dashed${lit(2)}`} d="M520 40V6" />
        <text x="528" y="16" textAnchor="start">
          to brain
        </text>
        <text x="30" y="36" textAnchor="start">
          skin
        </text>
        <text x="40" y="216" textAnchor="start">
          muscle
        </text>
        <text x="520" y="208">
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
  return (
    <figure className="diagram">
      <Picks label="Which division is leading" items={["Sympathetic leads", "Parasympathetic leads"]} value={mode} onPick={setMode} />
      <div className="organs">
        <div>
          <svg viewBox="0 0 80 80" aria-hidden="true">
            <path className="heart" style={{ animationDuration: `${60 / beats}s` }} d="M40 68C16 50 8 38 10 27C13 12 32 10 40 24C48 10 67 12 70 27C72 38 64 50 40 68Z" />
          </svg>
          <b>Heart</b>
          <span>{active ? "Faster, stronger" : "Slower"}</span>
        </div>
        <div>
          <svg viewBox="0 0 80 80" aria-hidden="true">
            <path className="cell" d="M4 40C22 14 58 14 76 40C58 66 22 66 4 40Z" />
            <circle className="iris" cx="40" cy="40" r="18" />
            <circle className="pupil" cx="40" cy="40" r={active ? 13 : 6} />
          </svg>
          <b>Pupils</b>
          <span>{active ? "Wider" : "Narrower"}</span>
        </div>
        <div>
          <svg viewBox="0 0 80 80" aria-hidden="true">
            <path className="cell" d="M32 8C32 24 40 22 52 24C70 28 72 52 54 64C40 74 20 70 12 58C24 56 26 60 36 56C48 50 42 40 30 40C22 40 22 30 22 8Z" />
            {!active && [[34, 60], [46, 54], [52, 42]].map(([x, y], i) => <circle key={x} className="food" style={{ animationDelay: `${i * 0.3}s` }} cx={x} cy={y} r="3.5" />)}
          </svg>
          <b>Digestion</b>
          <span>{active ? "Turned down" : "Working"}</span>
        </div>
      </div>
      <figcaption>The two often push the same organ in different directions, but they are not simple opposites. It depends on the organ, the situation and the pattern of nerve activity. Sympathetic activity is not only fear: exercise and excitement use it too.</figcaption>
    </figure>
  );
}

export function Glands() {
  const [id, setId] = useState("hypothalamus");
  const gland = c.glands.find((g) => g.id === id)!;
  return (
    <figure className="diagram glands">
      <svg viewBox="0 0 200 420" role="img" aria-label={`Body outline showing the ${gland.name}`}>
        <path className="cell" d="M100 8C122 8 132 24 132 44C132 60 124 74 114 80L116 92C140 98 160 102 166 124L188 230L174 234L150 146L146 210C150 240 154 262 150 290L142 412H122L108 300H92L78 412H58L50 290C46 262 50 240 54 210L50 146L26 234L12 230L34 124C40 102 60 98 84 92L86 80C76 74 68 60 68 44C68 24 78 8 100 8Z" />
        {c.glands.map((g) => (
          <circle key={g.id} className={g.id === id ? "gland on" : "gland"} cx={g.x} cy={g.y} r={g.id === id ? 9 : 5.5} onClick={() => setId(g.id)} />
        ))}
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

export function StressAxis() {
  const [step, setStep] = useState(0);
  return (
    <figure className="diagram">
      <ol className={step === 5 ? "hpa back" : "hpa"}>
        {axis.map(([name], i) => (
          <li key={name} className={step === i ? "on" : step > i ? "done" : ""}>
            <button onClick={() => setStep(i)}>{name}</button>
          </li>
        ))}
      </ol>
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
  return (
    <figure className="diagram">
      <svg viewBox="0 0 640 130" role="img" aria-label={`Connection strength ${strength} of 10`}>
        <path className="link" d="M90 65C220 20 420 110 550 65" style={{ strokeWidth: strength * 2.4 }} />
        <circle className="fill" cx="80" cy="65" r="30" />
        <circle className="fill" cx="560" cy="65" r="30" />
      </svg>
      <div className="picks">
        <button onClick={() => setStrength((s) => Math.min(10, s + 2))}>Practise</button>
      </div>
      <figcaption aria-live="polite">
        Connection strength {strength} of 10. Press several times, then stop and watch. Used connections tend to strengthen (long-term potentiation is one studied way); others can weaken (long-term depression). This picture is an illustration, not real measurements.
      </figcaption>
    </figure>
  );
}
