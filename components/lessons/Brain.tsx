import Link from "next/link";
import * as c from "@/lib/content/brain";
import TopicActions from "../TopicActions";
import BrainAtlas from "./BrainAtlas";
import { ActionPotential, Autonomic, Glands, Messengers, Myelin, Neuron, Plasticity, Reflex, StressAxis, Synapse, SystemMap } from "./brainVisuals";
import Shell, { Quiz } from "./Shell";

const sections = [
  ["why", "Brain and behaviour"],
  ["cells", "Neurons and glia"],
  ["signal", "The electrical signal"],
  ["synapse", "The synapse"],
  ["messengers", "Neurotransmitters"],
  ["system", "The nervous system"],
  ["reflex", "Reflexes"],
  ["autonomic", "Autonomic system"],
  ["hormones", "Hormones"],
  ["atlas", "3D brain atlas"],
  ["cortex", "Lobes and deep parts"],
  ["sides", "Two hemispheres"],
  ["plasticity", "Plasticity"],
  ["study", "Studying the brain"],
  ["together", "Putting it together"],
  ["check", "Check yourself"],
];

const List = ({ items }: { items: string[][] }) => (
  <dl className="terms">
    {items.map(([term, meaning]) => (
      <div key={term}>
        <dt>{term}</dt>
        <dd>{meaning}</dd>
      </div>
    ))}
  </dl>
);

const Table = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <div className="scroll stack">
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join()}>
            {row.map((cell, i) => (
              <td key={i} data-label={head[i]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default function Brain() {
  return (
    <Shell id="brain" title="Brain and nervous system" intro="What happens inside you when you think, feel and move." sections={sections} reveal>
      <section id="why">
        <h2>Brain and behaviour</h2>
        <p><b>Biological psychology</b> (also called biopsychology or behavioural neuroscience) studies how the body’s structures and processes contribute to behaviour and mental processes: nerve cells, brain organisation, senses and movement, chemical messengers, hormones, genes and the brain’s ability to change.</p>
        <p>Thoughts, feelings and actions depend on networks of neurons, the chemicals that influence them, systems that keep the body steady, and traffic between brain and body. A biological explanation does not replace a psychological or social one. It describes one level of the same event.</p>
        <p className="note">Behaviour is rarely produced by one brain region, one neurotransmitter or one hormone. Most abilities come from many circuits and body systems working together.</p>
      </section>

      <section id="cells">
        <h2>Neurons and glia</h2>
        <p>The nervous system is made mainly of two kinds of cell. <b>Neurons</b> specialise in fast communication. <b>Glial cells</b> support, protect and regulate them.</p>
        <p>A neuron receives, combines and passes on information. Neurons come in many shapes, but most share this plan. Tap a part.</p>
        <Neuron />
        <h3>Three kinds of neuron, by job</h3>
        <List items={c.neuronTypes} />
        <h3>Glial cells do much more than hold things in place</h3>
        <p>They help the nervous system develop, feed neurons, defend against infection, manage the fluid around cells and make myelin.</p>
        <Table head={["Cell", "Where", "What it does"]} rows={c.glia} />
      </section>

      <section id="signal">
        <h2>The electrical signal</h2>
        <h3>At rest</h3>
        <p>A neuron that is not firing has a voltage across its membrane, often about −70 millivolts: the inside is negative compared with the outside. This is the <b>resting membrane potential</b>. It comes from unequal amounts of sodium (Na⁺) and potassium (K⁺), channels that let some ions through, negatively charged proteins inside the cell, and the <b>sodium–potassium pump</b>, which uses energy to push sodium out and bring potassium in.</p>
        <h3>Graded potentials and threshold</h3>
        <p>Signals from other neurons nudge the voltage. These nudges are <b>graded</b>: a bigger input makes a bigger change. Some make the inside less negative and firing more likely; others do the opposite. The neuron adds them up all the time. If the trigger zone reaches <b>threshold</b>, an action potential starts. Try it.</p>
        <ActionPotential />
        <h3>The action potential</h3>
        <ol className="trail">
          <li>Threshold is reached and sodium channels open.</li>
          <li>Sodium rushes in: the voltage shoots up (depolarisation).</li>
          <li>Sodium channels shut off and potassium channels open.</li>
          <li>Potassium flows out: the voltage falls back (repolarisation).</li>
          <li>It briefly dips below rest, then settles.</li>
        </ol>
        <p className="note">All or none: once threshold is reached, the spike has its usual size. A stronger stimulus does not make it bigger. Strength is carried by how often neurons fire, in what pattern, and how many of them.</p>
        <h3>Refractory periods</h3>
        <List
          items={[
            ["Absolute", "Just after a spike begins, that stretch of membrane cannot fire again, however strong the input."],
            ["Relative", "Next, it can fire again, but only with a stronger input than usual."],
          ]}
        />
        <p>These pauses keep the signal moving in one direction and limit how fast a neuron can fire.</p>
        <h3>Myelin</h3>
        <p>In myelinated axons, current spreads quickly under the myelin and the spike is renewed mainly at the nodes of Ranvier. This greatly speeds conduction and saves energy.</p>
        <Myelin />
      </section>

      <section id="synapse">
        <h2>The synapse</h2>
        <p>Inside a neuron the signal is electrical. Between most neurons it is chemical. A <b>synapse</b> is the junction where a neuron influences another cell: a terminal with <b>vesicles</b> full of neurotransmitter, a narrow gap called the <b>synaptic cleft</b>, and a receiving membrane with <b>receptors</b>.</p>
        <Synapse />
        <h3>Excitation and inhibition</h3>
        <p>A neurotransmitter is not simply “excitatory” or “inhibitory”. It depends on the receptor and the receiving cell, so the same chemical can act differently in different places.</p>
        <List
          items={[
            ["EPSP", "Excitatory postsynaptic potential: a change that makes the receiving neuron more likely to fire."],
            ["IPSP", "Inhibitory postsynaptic potential: a change that makes it less likely to fire."],
          ]}
        />
        <h3>Two families of receptor</h3>
        <Table head={["", "Ionotropic", "Metabotropic"]} rows={c.receptors} />
      </section>

      <section id="messengers">
        <h2>Neurotransmitters</h2>
        <p>A <b>neurotransmitter</b> is a chemical released by a neuron that binds to receptors on another cell and changes its activity. What it means for behaviour depends on where it is released, which receptors it meets and which circuit is involved.</p>
        <p className="note">Never read one chemical as one feeling. Most neurotransmitters have many jobs, and many act at once.</p>
        <Messengers />
        <h3>Switching the signal off</h3>
        <p>Messages must end, or normal processing breaks down. Transporters take the chemical back into the sending terminal or nearby glia (<b>reuptake</b>); enzymes break it down (acetylcholinesterase does this to acetylcholine); or it drifts away.</p>
        <h3>Agonists and antagonists</h3>
        <p>An <b>agonist</b> increases or copies a neurotransmitter’s effect. An <b>antagonist</b> blocks or reduces it. Drugs can also change how much is made, released, taken back or broken down. Many psychiatric medicines work on one or more of these stages. Try this in the synapse above.</p>
      </section>

      <section id="system">
        <h2>The nervous system</h2>
        <p>It is organised in levels. The <b>central nervous system</b> is the brain and spinal cord. The <b>peripheral nervous system</b> links it with the rest of the body: sensory (afferent) pathways bring information in, and motor (efferent) pathways carry commands out. Open each branch.</p>
        <SystemMap />
        <Table head={["Division", "Part", "Main job"]} rows={c.divisions} />
      </section>

      <section id="reflex">
        <h2>Reflexes</h2>
        <p>The spinal cord runs from the brainstem down through the backbone. It carries sensations up and commands down, and its own circuits of interneurons handle reflexes and rhythmic patterns. Sensory information enters through the <b>dorsal roots</b>; motor signals leave through the <b>ventral roots</b>.</p>
        <p>A <b>reflex</b> is a quick, largely automatic response. Its route is the <b>reflex arc</b>. Step through one.</p>
        <Reflex />
        <p className="note">Not every action waits for a conscious decision in the cortex. The cord and brainstem can organise responses, and higher areas can adjust many reflexes to suit the situation.</p>
      </section>

      <section id="autonomic">
        <h2>The autonomic system</h2>
        <p>It links the brain with organs and glands, and is central to arousal, stress, digestion, heart and blood vessels, and <b>homeostasis</b> (keeping the inside of the body steady). Switch between its two best-known divisions.</p>
        <Autonomic />
        <Table head={["", "Sympathetic", "Parasympathetic"]} rows={c.autonomic} />
        <h3>The enteric nervous system</h3>
        <p>A large network of neurons in the wall of the gut. It can manage much of digestion on its own and also talks with the brain, through nerves and hormones, in both directions. That is one reason your stomach can react to stress and emotion.</p>
      </section>

      <section id="hormones">
        <h2>Hormones</h2>
        <p>The <b>endocrine system</b> is the body’s slower chemical network. Glands release <b>hormones</b> into the blood, which carries them to any cell with the matching receptor.</p>
        <Table head={["", "Nervous system", "Endocrine system"]} rows={c.compare} />
        <p>These are general tendencies, not strict rules: some neurotransmitters act slowly and some hormone effects start fast.</p>
        <Glands />
        <h3>The hypothalamus and pituitary</h3>
        <p>The hypothalamus receives news about conditions inside and outside the body and directs the pituitary. The front (anterior) pituitary releases hormones under its control. The back (posterior) pituitary releases oxytocin and vasopressin, which are made in the hypothalamus.</p>
        <h3>The stress pathway: the HPA axis</h3>
        <p>HPA stands for hypothalamus, pituitary, adrenal.</p>
        <StressAxis />
        <p>Most hormone systems use <b>negative feedback</b> like this to stay stable while still responding to new demands.</p>
        <p className="note">Cortisol is not a villain. It is essential, and short bursts help you adapt by freeing energy and sharpening behaviour. Harm comes mainly when the stress system stays switched on or is poorly regulated. Stress involves nerves, the autonomic system and hormones together, not one “stress hormone”.</p>
      </section>

      <section id="atlas">
        <h2>3D brain atlas</h2>
        <p>Turn the brain, tap a part, cut it in half, or follow a moment through it.</p>
        <BrainAtlas />
        <p className="small">Colours are added to tell parts apart; a living brain is not coloured. Deep nuclei are placed approximately, and areas for functions such as language vary between people. For learning, not medical use. Model: Z-Anatomy and BodyParts3D (DBCLS), through <a href="https://github.com/itayinbarr/brainproject">Brain Project</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. <a href="/models/brain/ATTRIBUTION.md">Full credits</a>.</p>
        <h3>Words for direction</h3>
        <List
          items={[
            ["Anterior, posterior", "Towards the front, towards the back."],
            ["Dorsal, ventral", "Towards the top of the brain, towards the underside."],
            ["Medial, lateral", "Towards the middle line, towards the sides."],
            ["Ipsilateral, contralateral", "On the same side of the body, on the opposite side."],
          ]}
        />
        <h3>Gray matter and white matter</h3>
        <p><b>Gray matter</b> holds many cell bodies, dendrites and synapses. <b>White matter</b> is mostly myelinated axons linking regions. In the hemispheres, gray matter forms the outer cortex and also deeper clusters called nuclei; white matter forms many long routes underneath. Switch on “Wiring” in the atlas to see them.</p>
      </section>

      <section id="cortex">
        <h2>Lobes and deep parts</h2>
        <p>The brain is often described from the bottom up. The divisions help learning, but abilities usually depend on networks spread across them.</p>
        <List
          items={[
            ["Brainstem", "Medulla, pons and midbrain. Links spinal cord, cerebellum and forebrain. Breathing, heart, sleep, arousal, sensation, movement and cranial nerves. Damage can be life-threatening."],
            ["Cerebellum", "Behind the brainstem. Balance, posture, timing, coordination and motor learning; it compares plans with results and corrects errors. It also contributes to thinking and emotion."],
            ["Forebrain", "The two hemispheres plus the thalamus, hypothalamus, basal ganglia, hippocampus and amygdala."],
          ]}
        />
        <h3>The cerebral cortex</h3>
        <p>The cortex is folded into ridges (<b>gyri</b>) and grooves (<b>sulci</b>), which fits in more surface. <b>Primary areas</b> receive organised input from a sense, or, for the motor area, send out commands. <b>Association areas</b> combine information and support language, planning and complex perception through networks, not one spot.</p>
        <Table
          head={["Region", "Important areas", "Main functions"]}
          rows={[
            ["Frontal lobe", "Primary motor, premotor and prefrontal cortex; language areas in many people", "Voluntary movement, planning, working memory, self-control, decisions, social behaviour, producing speech."],
            ["Parietal lobe", "Primary somatosensory and posterior parietal areas", "Touch and body sense, attention to space, body image, guiding action."],
            ["Temporal lobe", "Primary auditory cortex, memory structures, language areas", "Hearing, recognising objects and faces, understanding language, memory, emotion."],
            ["Occipital lobe", "Primary and further visual areas", "Form, colour, depth and motion."],
            ["Insula", "Deep in the lateral sulcus", "Inner body signals, taste, pain, feelings."],
          ]}
        />
        <p>The front of the brain has no single “executive centre”: several prefrontal networks work with sensory, emotional, motor and memory systems, so damage has different effects depending on where and how large it is. Parietal damage can disturb attention and awareness of space even when the eyes and skin work normally.</p>
        <h3>Deep structures</h3>
        <List
          items={[
            ["Thalamus", "A set of nuclei that relays, filters and coordinates signals. Smell is a notable exception to the usual sensory route."],
            ["Hypothalamus", "Small but wide-ranging: temperature, hunger, thirst, daily rhythms, hormones, autonomic responses and motivated behaviour."],
            ["Hippocampus", "Forming new memories of facts and events, and mapping space. Damage can block new memories while many older memories and skills remain, showing there is more than one memory system."],
            ["Amygdala", "Emotional learning, fear conditioning, reward and strengthening memories, working with many other areas. Calling it the “fear centre” is inaccurate."],
            ["Basal ganglia", "Caudate, putamen and globus pallidus, with the substantia nigra and subthalamic nucleus. Loops with cortex and thalamus for choosing movements, habits and learning. Parkinson’s disease shows how much they need dopamine."],
            ["Nucleus accumbens", "Reward, motivation and goal-directed behaviour."],
            ["Corpus callosum", "The large fibre tract joining the two hemispheres."],
          ]}
        />
      </section>

      <section id="sides">
        <h2>Two hemispheres</h2>
        <p>Many pathways cross over: each hemisphere gets much of its sensation from, and controls many movements on, the opposite side of the body. Some functions lean to one side. In most right-handed and many left-handed people, core language relies more on the left; parts of spatial attention and non-verbal processing involve the right more. These are tendencies, not strict divisions.</p>
        <p>Studies of people whose corpus callosum was cut to treat severe epilepsy helped reveal this specialisation.</p>
        <p className="note">Myth: logical people are “left-brained” and creative people “right-brained”. Most thinking uses networks in both hemispheres.</p>
      </section>

      <section id="plasticity">
        <h2>Plasticity</h2>
        <p><b>Neural plasticity</b> is the nervous system’s ability to change its structure, function or connections through experience, learning, development or injury. Synapses strengthen or weaken, new connections form, dendrites change, areas of cortex reorganise and gene activity shifts. New neurons are added only to a limited extent.</p>
        <Plasticity />
        <p>Plasticity is greatest in some periods of development but continues through life. It supports learning and recovery, but can also feed problems such as some chronic pain and addiction. It means capacity to change, not guaranteed improvement, and it is limited by age, experience and how much damage there is.</p>
      </section>

      <section id="study">
        <h2>Studying the brain</h2>
        <p>Each method answers a different question and has a weakness, so researchers combine them.</p>
        <Table head={["Method", "What it gives", "Limit"]} rows={c.methods} />
      </section>

      <section id="together">
        <h2>Putting it together</h2>
        <p>Noticing a threat, remembering, deciding or moving takes many stages. Senses turn energy into nerve signals; pathways carry them up; thalamus and cortex analyse them; memory and emotion add meaning; frontal and motor networks organise action; autonomic and hormone systems adjust the body; and the body reports back.</p>
        <p>Experience changes biology too. Learning changes connections, stress alters hormones and neural activity, sleep affects memory and attention, social life affects bodily regulation, and culture shapes the situations all this happens in. A full account joins biological, cognitive, developmental and social levels.</p>
        <h3>Pairs that are easy to mix up</h3>
        <List items={c.distinctions} />
        <details>
          <summary>All key terms</summary>
          <List items={c.terms} />
        </details>
      </section>

      <section id="check">
        <h2>Check yourself</h2>
        <Quiz items={c.quiz} />
        <TopicActions id="brain" title="Brain and nervous system" />
      </section>

      <section className="sources">
        <h3>Reading list</h3>
        <p>Taken from the course notes this page is based on. The page is not yet reviewed, and these references have not been checked one by one.</p>
        <ul>
          {c.reading.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <Link className="btn" href="/course?topic=perception">
          Next topic: Sensation and perception
        </Link>
      </section>
    </Shell>
  );
}
