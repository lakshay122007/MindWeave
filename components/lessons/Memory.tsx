import Link from "next/link";
import * as c from "@/lib/content/memory";
import DigitSpan from "../DigitSpan";
import TopicActions from "../TopicActions";
import { Chunking, Consequences, Habituation, LongTermTree, PartialReport, Pavlov, Schedules, SerialRecall, Spacing, Stores, WorkingMemory } from "./memoryVisuals";
import { List, More, Table, Terms } from "./parts";
import Shell, { Quiz } from "./Shell";

const sections = [
  ["learning", "What learning is", "Learning"],
  ["classical", "Classical conditioning"],
  ["operant", "Operant conditioning"],
  ["social", "Watching and insight"],
  ["memory", "What memory is", "Memory"],
  ["sensory", "Sensory memory"],
  ["working", "Working memory"],
  ["long", "Long-term memory"],
  ["durable", "Making it last"],
  ["forgetting", "Forgetting"],
  ["rebuild", "Rebuilding the past"],
  ["brain", "In the brain", "Wrap up"],
  ["together", "Putting it together"],
  ["check", "Check yourself"],
];

export default function Memory() {
  return (
    <Shell id="memory" title="Learning and memory" intro="How experience changes you, and how the change stays." sections={sections} reveal>
      <section id="learning">
        <h2>What learning is</h2>
        <p><b>Learning</b> is a relatively lasting change in knowledge, behaviour, skill or potential that comes from experience or practice. Memory is what lets that change stay and guide you later.</p>
        <p className="note">The change need not show at once. You can learn a route and reveal it only when asked to walk it. Passing changes from tiredness, illness, drugs or mood do not count.</p>
        <List items={c.basics} />
        <h3>The simplest kind</h3>
        <p><b>Habituation</b> is responding less to a repeated harmless stimulus. <b>Sensitization</b> is responding more, often after something intense.</p>
        <Habituation />
        <More title="Things that can look like habituation">
          <p>Senses adapting and muscles tiring also reduce responses. They have to be ruled out before calling a change learning.</p>
          <p>Psychologists study learning as an interplay of events, thinking, biological readiness and social setting. No single theory explains every kind.</p>
        </More>
      </section>

      <section id="classical">
        <h2>Classical conditioning</h2>
        <p>You learn that one thing signals another. Ivan Pavlov showed that dogs could come to salivate at a cue that had reliably come before food. Train one yourself.</p>
        <Pavlov />
        <Table head={["Term", "Meaning", "With Pavlov’s dog"]} rows={c.classicalTerms} />
        <h3>What can happen to the link</h3>
        <List items={c.classicalProcesses} />
        <p className="note">Pairing alone is not enough: the cue has to tell you something. A cue that predicts the outcome conditions more strongly than one that appears just as often without it (Rescorla, 1968).</p>
        <h3>In real life</h3>
        <p>It plays a part in emotional learning, bodily anticipation and some likes and dislikes. Someone who is often distressed in one place may later feel anxious just walking in.</p>
        <More title="Limits: fear, therapy and biology">
          <p>Human fears also depend on thoughts, past experience, watching others, temperament and context. Exposure therapy draws partly on extinction and new inhibitory learning; it does not simply delete a fear memory.</p>
          <p>Some links are learned far more easily than others. Garcia and Koelling (1966) found that taste pairs readily with illness. Evolution shapes what we are prepared to learn.</p>
        </More>
      </section>

      <section id="operant">
        <h2>Operant conditioning</h2>
        <p>What follows an action changes how likely you are to repeat it. Thorndike called this the <b>law of effect</b>; B. F. Skinner studied it in controlled settings.</p>
        <p><b>Reinforcement</b> makes behaviour more likely. <b>Punishment</b> makes it less likely. “Positive” means adding something, “negative” means taking it away.</p>
        <Consequences />
        <p className="note">A consequence is judged by what it does to behaviour, not by what was intended. Harsh methods raise ethical concerns, above all with children and vulnerable people; reinforcement and support are generally better.</p>
        <h3>Building behaviour</h3>
        <List
          items={[
            ["Shaping", "Reward closer and closer versions of the target, step by step."],
            ["Chaining", "Link small actions into a sequence, like following a recipe."],
            ["Extinction", "The reward stops and the behaviour fades. It may first increase for a while (an extinction burst)."],
          ]}
        />
        <h3>Schedules of reward</h3>
        <p>Rewarding every time helps to start a behaviour. Rewarding only sometimes helps to keep it going.</p>
        <Schedules />
        <p>Unpredictable rewards are one reason feeds are checked so often. See <Link href="/course/perception#ethics">how design uses this</Link>.</p>
      </section>

      <section id="social">
        <h2>Watching and insight</h2>
        <p>Not all learning needs your own rewards and punishments.</p>
        <h3>Learning by watching</h3>
        <p>In Albert Bandura’s Bobo doll studies, children who saw an adult act aggressively toward an inflatable doll could copy those actions (Bandura, Ross &amp; Ross, 1961). This does not mean every aggressive model produces aggression. His <b>social cognitive</b> view sees person, behaviour and environment acting on each other.</p>
        <ol className="trail">
          {c.modelling.map(([step, meaning]) => (
            <li key={step}>
              <b>{step}.</b> {meaning}
            </li>
          ))}
        </ol>
        <List
          items={[
            ["Vicarious reinforcement", "Seeing someone else rewarded or punished changes what you do."],
            ["Self-efficacy", "Your belief that you can do a particular task. It affects effort and persistence."],
          ]}
        />
        <h3>Hidden learning and sudden answers</h3>
        <List
          items={[
            ["Latent learning", "In maze studies, rats that had explored without reward performed well soon after food appeared (Tolman & Honzik, 1930). They had learned but not shown it."],
            ["Cognitive map", "Tolman’s term for a mental picture of how places connect. Modern work finds that several brain systems share spatial learning."],
            ["Insight", "Köhler described problems being solved by seeing them in a new way, not only by trial and error. It feels sudden but can rest on experience and unnoticed steps."],
          ]}
        />
        <More title="What affects learning">
          <List items={c.learningFactors} />
        </More>
      </section>

      <section id="memory">
        <h2>What memory is</h2>
        <p><b>Memory</b> is how information is taken in, kept and later used. It supports identity, language, knowledge and habits.</p>
        <ol className="trail">
          <li><b>Encoding:</b> turning what you attend to into something you can keep.</li>
          <li><b>Storage:</b> keeping it over time.</li>
          <li><b>Retrieval:</b> bringing it into use, by recall, recognition or skill.</li>
        </ol>
        <p>The three affect each other: how you encode shapes what you can retrieve, and retrieving can itself change the memory.</p>
        <p className="note">Memory rebuilds rather than replays. It can be right in outline and still lose, bend or absorb details.</p>
        <h3>A classic model</h3>
        <p>Atkinson and Shiffrin (1968) proposed three stores. Tap each.</p>
        <Stores />
        <More title="What the model leaves out">
          <p>Information does not always move in one straight line. Working memory, automatic encoding and several long-term systems need richer explanations.</p>
        </More>
      </section>

      <section id="sensory">
        <h2>Sensory memory</h2>
        <p>For a moment after something is gone, its trace lingers. George Sperling (1960) showed that far more is available in that moment than people can report. Try his method.</p>
        <PartialReport />
      </section>

      <section id="working">
        <h2>Working memory</h2>
        <p><b>Short-term memory</b> holds a small amount briefly. <b>Working memory</b> also works on it, while you think, read, plan or calculate.</p>
        <h3>How much fits?</h3>
        <DigitSpan />
        <p>Miller (1956) estimated about seven chunks, plus or minus two, on some tasks. Cowan (2001) argued for about four under some conditions. Neither is a fixed limit for everyone: it varies with grouping, rehearsal, material and method.</p>
        <h3>Baddeley and Hitch’s model</h3>
        <WorkingMemory />
        <p>Following spoken directions while picturing the turns uses the loop, the sketchpad and the executive together. These are useful ideas, not separate spots in the brain.</p>
        <h3>Chunking and load</h3>
        <p><b>Chunking</b> groups pieces into units using what you already know. <b>Cognitive load</b> is the demand a task puts on this limited system. Clear layout, worked examples and good order cut needless load without making the ideas easier than they are.</p>
        <Chunking />
      </section>

      <section id="long">
        <h2>Long-term memory</h2>
        <p>It can last hours or decades, and it is not one store.</p>
        <LongTermTree />
        <p>Tulving (1972) drew the line between episodic and semantic memory, though the two work closely together. One task can use more than one kind.</p>
        <List items={c.otherMemory} />
      </section>

      <section id="durable">
        <h2>Making it last</h2>
        <List
          items={[
            ["Process deeply", "Working with meaning beats noticing surface features (Craik & Lockhart, 1972). Link new ideas to old ones and explain them in your own words."],
            ["Match the cues", "Recall is easier when the cues then resemble those you had while learning (Tulving & Thomson, 1973)."],
            ["Retrieve, don’t reread", "Pulling an answer out of memory usually teaches more than studying it again, especially with feedback (Roediger & Karpicke, 2006)."],
            ["Space it out", "Spreading practice over time usually beats cramming for later recall (Cepeda et al., 2006)."],
            ["Sleep", "Memories keep settling after study, and sleep can help."],
          ]}
        />
        <Spacing />
        <More title="Consolidation, context and fine print">
          <p><b>Consolidation</b> is how new memories become more stable or reorganised. The hippocampus matters a great deal for new memories of events, while wider cortex holds more of the long-term form. Sleep’s effect varies with the kind of memory and the conditions.</p>
          <p><b>Reconsolidation</b> research suggests a recalled memory can sometimes become changeable again, not that any memory can be freely rewritten.</p>
          <p>Context and mood effects on recall appear in some conditions; you do not need to copy your study room exactly. Depth of processing helps, but the match between learning and test matters too. How much spacing and testing help depends on material, timing and how long you need to remember.</p>
        </More>
      </section>

      <section id="forgetting">
        <h2>Forgetting</h2>
        <p>Hermann Ebbinghaus tested his own memory for learned verbal material and showed forgetting could be measured: often fast at first, then slower. The exact curve depends on the material and method, so no percentage applies to everyone.</p>
        <List items={c.forgetting} />
        <h3>Position in a list</h3>
        <p>The first items (<b>primacy</b>) and last items (<b>recency</b>) are often recalled better than the middle. Test yourself.</p>
        <SerialRecall />
        <p>Speed, task, delay and rehearsal all change the effect. It helps show how attention and different memory processes work.</p>
      </section>

      <section id="rebuild">
        <h2>Rebuilding the past</h2>
        <p>Frederic Bartlett (1932) found that people retelling a story reshaped it to fit their <b>schemas</b>, the organised knowledge they already had.</p>
        <p>Elizabeth Loftus and colleagues showed that misleading information given after an event can change some later reports of it. In one study, the wording of a question about a car crash shifted speed estimates (Loftus &amp; Palmer, 1974).</p>
        <p>Errors can come from suggestion, mixing up sources, or rebuilding from the gist.</p>
        <p className="note">This does not mean all personal memories are unreliable, or that a false memory can always be planted.</p>
        <h3>Three ways to test memory</h3>
        <Table
          head={["Test", "You have to", "Example"]}
          rows={[
            ["Recall", "Produce it without prompts", "Explain a concept from nothing"],
            ["Recognition", "Pick it out", "Choose an answer from options"],
            ["Relearning", "Learn it again", "See how much time you save"],
          ]}
        />
        <p>Recognition is often easier than recall, but familiar or misleading options can fool it.</p>
      </section>

      <section id="brain">
        <h2>In the brain</h2>
        <p>Learning rests on <b>plasticity</b>: experience changes neural activity and connections. <b>Long-term potentiation</b> (LTP), a lasting strengthening of synaptic responses, is one well-studied candidate mechanism. It is not the same thing as a whole human memory.</p>
        <List items={c.regions} />
        <h3>The case of H.M.</h3>
        <p>After surgery on both sides of his medial temporal lobes, Henry Molaison could barely form new conscious long-term memories, yet still improved on some skills (Scoville &amp; Milner, 1957). Memory has parts that can come apart.</p>
        <p className="note">No kind of memory lives in exactly one region. Find these structures in the <Link href="/course/brain#atlas">3D brain atlas</Link>.</p>
      </section>

      <section id="together">
        <h2>Putting it together</h2>
        <p>Conditioning explains learned responses and the pull of consequences; modelling explains learning from others; cognitive ideas look at attention and meaning; memory research explains what stays and what slips. They complement each other.</p>
        <p>Learning and memory are close but not the same. You can learn a link without remembering where it came from, or remember something and fail to show it because you are anxious or busy.</p>
        <h3>Pairs that are easy to mix up</h3>
        <List items={c.distinctions} />
      </section>

      <section id="check">
        <h2>Check yourself</h2>
        <Quiz items={c.quiz} />
        <h3>Key terms</h3>
        <Terms items={c.terms} />
        <TopicActions id="memory" title="Learning and memory" />
      </section>

      <section className="sources">
        <h3>Reading list</h3>
        <p>Taken from the course notes this page is based on. The page is not yet reviewed, and these references have not been checked one by one.</p>
        <ul>
          {c.reading.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <Link className="btn" href="/course?topic=thinking">
          Next topic: Thinking and reasoning
        </Link>
      </section>
    </Shell>
  );
}
