import Link from "next/link";
import * as c from "@/lib/content/perception";
import TopicActions from "../TopicActions";
import { Benefit, FoggModel, Friction, HabitLoop, Levers, Prompts, TwoScreens } from "./influenceVisuals";
import { List, More, Table, Terms } from "./parts";
import { Afterimage, ChangeBlindness, Context, DepthScene, Detection, Disparity, Gestalt, Illusions, Lightness, Motion, Weber, WeberRule } from "./perceptionVisuals";
import Shell, { Quiz } from "./Shell";

const sections = [
  ["two", "Sensing and perceiving", "From world to mind"],
  ["threshold", "Thresholds", "Detecting"],
  ["detect", "Signal or noise"],
  ["adapt", "Adaptation"],
  ["attention", "Attention"],
  ["process", "Two directions", "Building a picture"],
  ["gestalt", "Grouping"],
  ["depth", "Depth"],
  ["motion", "Motion"],
  ["constancy", "Constancy"],
  ["illusions", "Illusions"],
  ["factors", "What shapes it"],
  ["design", "Design and behaviour", "In the world"],
  ["action", "Why people act"],
  ["ethics", "Nudge or trap"],
  ["uses", "More uses"],
  ["check", "Check yourself", "Wrap up"],
];

export default function Perception() {
  return (
    <Shell id="perception" title="Sensation and perception" intro="How energy from the world becomes the things you see, hear and act on." sections={sections} reveal>
      <section id="two">
        <h2>Sensing and perceiving</h2>
        <p>Your senses collect signals. Your brain decides what they mean. Start with this one.</p>
        <Context />
        <Table head={["", "What it is", "Examples"]} rows={c.pair} />
        <p className="note">Sensation gives the raw input; perception gives it meaning. They happen so fast that they feel like one thing.</p>
        <h3>The usual route</h3>
        <ol className="trail">
          <li>A physical stimulus arrives.</li>
          <li>Receptors detect it.</li>
          <li>Transduction turns it into nerve signals.</li>
          <li>The nervous system processes them.</li>
          <li>The brain interprets them.</li>
          <li>You respond.</li>
        </ol>
        <p>This is a helpful model, not a strict one-way line. Attention, expectation and context act while the signal is still being worked on.</p>
        <More title="Transduction, sense by sense">
          <p><b>Transduction</b> is the change from physical energy into electrochemical activity. Each sense takes a different kind of energy, but each must translate it before the brain can use it.</p>
          <Table head={["Sense", "Energy in", "Who translates it"]} rows={c.senses} />
        </More>
      </section>

      <section id="threshold">
        <h2>Thresholds</h2>
        <p><b>Psychophysics</b> studies how measurable features of a stimulus relate to what you experience: how strong it must be to be noticed, and how much it must change.</p>
        <List
          items={[
            ["Absolute threshold", "The weakest stimulus you detect about 50% of the time, under set conditions. A very faint tone is caught on some trials and missed on others."],
            ["Difference threshold", "The smallest change between two stimuli you detect about 50% of the time. Also called the just noticeable difference (JND)."],
          ]}
        />
        <p>Why 50%? Detection is not perfectly steady. Tiredness, attention, expectation and background noise all move it.</p>
        <h3>Notice the difference</h3>
        <Weber />
        <h3>Weber’s law</h3>
        <p>The change you can just notice is roughly a constant <b>share</b> of what you started with, not a constant amount.</p>
        <p className="formula">ΔI / I = k</p>
        <More title="What the symbols mean, and a calculator">
          <p>I is the starting intensity, ΔI the change needed to notice it, and k the Weber fraction for that kind of stimulus.</p>
          <WeberRule />
        </More>
      </section>

      <section id="detect">
        <h2>Signal or noise</h2>
        <p>Did your phone just vibrate? <b>Signal detection theory</b> says the answer depends on two things: how <b>sensitive</b> you are, and how willing you are to say yes (your <b>criterion</b>).</p>
        <Detection />
        <p>The criterion moves with expectation, consequences, motivation and context. If you are waiting for a call, an unclear buzz is more likely to count.</p>
      </section>

      <section id="adapt">
        <h2>Adaptation</h2>
        <p><b>Sensory adaptation</b> is responding less to something that stays the same. It frees the system for what is new.</p>
        <p>You stop noticing a room’s smell, a watch on your wrist or a steady hum. Change stands out, and constant, uninformative input costs less.</p>
        <Afterimage />
      </section>

      <section id="attention">
        <h2>Attention</h2>
        <p>Far more arrives than you can consciously handle. <b>Attention</b> picks some of it for deeper processing.</p>
        <ChangeBlindness />
        <List items={c.attention} />
        <p className="note">Change blindness shows that you do not carry a complete, constantly updated photograph of your surroundings in your head.</p>
      </section>

      <section id="process">
        <h2>Two directions</h2>
        <p>Perception uses what comes in and what you already know, together.</p>
        <Table
          head={["", "Starts from", "How it works", "Example"]}
          rows={[
            ["Bottom-up", "Sensory input", "Small features are built into a whole.", "Working out an unfamiliar object from its edges, colour, angle and shape."],
            ["Top-down", "Knowledge and expectations", "Context and memory guide the reading of the input.", "Reading a badly printed word inside a sentence."],
          ]}
        />
        <p>The evidence limits what you can perceive; knowledge settles what is unclear or missing.</p>
        <h3>Perceptual set</h3>
        <p>A <b>perceptual set</b> is a readiness to see something a certain way, built by expectation, recent experience, motivation, culture and context. It matters most when the input is unclear, like the middle shape at the top of this page.</p>
      </section>

      <section id="gestalt">
        <h2>Grouping</h2>
        <p><b>Gestalt</b> psychologists showed that we organise parts into patterns, and that the whole has properties the separate parts do not.</p>
        <Gestalt />
      </section>

      <section id="depth">
        <h2>Depth</h2>
        <p>The image on each retina is flat, yet you see three dimensions. Your brain works it out from clues.</p>
        <DepthScene />
        <h3>Two eyes, or a moving head</h3>
        <Disparity />
        <More title="All the depth cues in one list">
          <List items={[["Retinal disparity", "Two eyes, two slightly different images. Bigger difference, nearer object. Binocular."], ["Convergence", "The eyes turn inward for near things, and that muscle signal helps at close range. Binocular."], ...c.depthCues, ["Motion parallax", "As you move, near things shift faster than far ones."]]} />
        </More>
      </section>

      <section id="motion">
        <h2>Motion</h2>
        <p>Seeing movement matters for walking, driving, sport, catching, reading other people and avoiding danger. The brain uses the image moving across the retina, changes between objects and the flow as you move.</p>
        <Motion />
      </section>

      <section id="constancy">
        <h2>Constancy</h2>
        <p><b>Perceptual constancy</b> keeps objects looking stable while the input from them changes a lot.</p>
        <Lightness />
        <Table head={["Type", "What stays the same", "What actually changes"]} rows={c.constancy} />
        <p>Your brain uses context to infer what an object is really like. Perception goes beyond the raw pattern.</p>
      </section>

      <section id="illusions">
        <h2>Illusions</h2>
        <p>An <b>illusion</b> is a systematic gap between what is there and what you see. It shows the assumptions your perception makes.</p>
        <Illusions />
        <p className="note">Illusions do not mean perception is usually wrong. Rules that work well in ordinary life are being applied to unusual or carefully built pictures.</p>
      </section>

      <section id="factors">
        <h2>What shapes it</h2>
        <p>Two people can receive the same stimulus and perceive different things.</p>
        <List items={c.factors} />
        <h3>Perception as inference</h3>
        <p>Input is often incomplete or unclear, so the brain settles on the most plausible reading given the evidence and what it knows. Many researchers now describe perception as constructive, not a copy of the world.</p>
        <h3>Senses working together</h3>
        <p>When signals seem to come from one event, the brain combines them.</p>
        <List items={c.multisensory} />
      </section>

      <section id="design">
        <h2>Design and behaviour</h2>
        <p>What you notice first shapes what you do next, so screens are designed around perception. Try it.</p>
        <TwoScreens />
        <h3>Six levers</h3>
        <p>Behaviour has many causes. Designers of apps and services often work on these six.</p>
        <Levers />
        <h3>Attention and mental effort</h3>
        <p>Working memory is limited. Every extra choice, pop-up or unclear label adds <b>cognitive load</b>, and people who must think too hard often give up. Good design removes effort that does not help.</p>
        <More title="Designing for looks or for behaviour">
          <Table head={["", "Traditional design thinking", "Behaviour-centred design thinking"]} rows={c.designThinking} />
        </More>
      </section>

      <section id="action">
        <h2>Why people act</h2>
        <p>B. J. Fogg’s model says a behaviour happens when <b>motivation</b>, <b>ability</b> and a <b>prompt</b> meet at the same moment (B = MAP).</p>
        <FoggModel />
        <h3>From one action to a habit</h3>
        <p>Repeat the action and it can become a loop: cue, routine, reward. A prompt that works becomes the cue.</p>
        <HabitLoop />
        <h3>Prompts around you</h3>
        <p>Notifications, timers and progress bars are prompts, often timed for when you are willing and able.</p>
        <Prompts />
      </section>

      <section id="ethics">
        <h2>Nudge or trap</h2>
        <p>The same tools can help you or use you. Designers often remove friction from what they want you to do and add it to what they do not.</p>
        <Friction />
        <List
          items={[
            ["Nudge", "Changes how choices are presented to steer people, while leaving them free and able to choose otherwise."],
            ["Sludge", "Friction that works against the person."],
            ["Dark patterns", "Designs that trick or pressure: hidden consent, disguised adverts, confusing buttons."],
          ]}
        />
        <h3>Feeds, autoplay and goal rings</h3>
        <p>When a reward comes at <b>unpredictable</b> moments, as with likes or a refreshed feed, people tend to keep checking. Slot machines use the same schedule. Autoplay and endless scroll work differently: they remove the natural point to stop. Goal rings add visible progress.</p>
        <p className="note">Dopamine is involved in learning from rewards, especially unexpected ones. That does not make every app an addiction, and dopamine is not a simple “pleasure chemical”.</p>
        <h3>Who benefits?</h3>
        <p>A useful test: does the design serve the person using it, or only the company? Place some examples.</p>
        <Benefit />
        <p className="formula">Design does not only solve problems. It also shapes behaviour.</p>
      </section>

      <section id="uses">
        <h2>More uses</h2>
        <List items={c.applications} />
      </section>

      <section id="check">
        <h2>Check yourself</h2>
        <Quiz items={c.quiz} />
        <h3>Key terms</h3>
        <Terms items={c.terms} />
        <TopicActions id="perception" title="Sensation and perception" />
      </section>

      <section className="sources">
        <h3>Reading list</h3>
        <p>Based on course notes, plus standard works on behaviour and design. The page is not yet reviewed, and these references have not been checked one by one.</p>
        <ul>
          {c.reading.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <Link className="btn" href="/course/memory">
          Next topic: Learning and memory
        </Link>
      </section>
    </Shell>
  );
}
