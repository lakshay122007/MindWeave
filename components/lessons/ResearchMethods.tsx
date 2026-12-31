"use client";

import Link from "next/link";
import { useState } from "react";
import * as c from "@/lib/content/methods";
import TopicActions from "../TopicActions";
import Shell, { Quiz } from "./Shell";
import { Scatter, Targets, Variables } from "./methodVisuals";

const sections = [
  ["why", "Why methods matter"],
  ["cycle", "The research cycle"],
  ["measure", "Making ideas measurable"],
  ["methods", "Ways of studying"],
  ["correlation", "Correlation"],
  ["experiment", "Experiments and cause"],
  ["data", "Numbers, words and time"],
  ["sampling", "Who gets studied"],
  ["quality", "Good measurement"],
  ["bias", "Bias"],
  ["statistics", "Statistics"],
  ["ethics", "Ethics"],
  ["trust", "Trusting a finding"],
  ["example", "Sleep and marks"],
  ["short", "In short"],
  ["check", "Check yourself"],
];

const guesses = ["They are lonely", "They are depressed", "They prefer quiet"];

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
  <div className="scroll">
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
          <tr key={row[0]}>
            {row.map((cell) => (
              <td key={cell}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default function ResearchMethods() {
  const [guess, setGuess] = useState("");
  return (
    <Shell id="methods" title="Research methods" intro="How psychologists move from “I think so” to “here is the evidence”." sections={sections} reveal>
      <section id="why">
        <h2>Why methods matter</h2>
        <p>Psychology studies behaviour and mental processes. All of us explain behaviour every day: “she failed because she is lazy”, “he keeps checking his phone, so he is addicted”. Such guesses may be right, but beliefs, selective memory, stereotypes and missing information can mislead us.</p>
        <div className="ask">
          <h3>A student is eating alone. Why?</h3>
          <div className="picks">
            {guesses.map((g) => (
              <button key={g} aria-pressed={guess === g} onClick={() => setGuess(g)}>
                {g}
              </button>
            ))}
          </div>
          <p role="status">{guess && `“${guess}” is a guess, not a finding. All you observed is that the student is eating alone. A psychologist gathers more evidence before choosing between explanations.`}</p>
        </div>
        <p><b>Research methods</b> are organised ways of asking questions, collecting information, analysing it and drawing conclusions. They limit the pull of personal opinion and let others check the work.</p>
        <p className="note"><b>Empirical evidence</b> is information from systematic observation or measurement, not from belief, intuition, authority or opinion.</p>
        <p>Psychology is a behavioural and social science, and some branches overlap with biological and health sciences. It is scientific because of its methods, not because it uses laboratories or machines.</p>
        <h3>Everyday explanation and scientific explanation</h3>
        <Table head={["Everyday", "Scientific"]} rows={c.everyday} />
        <h3>What makes research scientific</h3>
        <p>These are standards for judging evidence. No study is perfect.</p>
        <List items={c.science} />
      </section>

      <section id="cycle">
        <h2>The research cycle</h2>
        <p>Different problems need different methods, but most studies move through these steps. Findings then raise new questions, and the cycle starts again.</p>
        <ol className="trail">
          {c.cycle.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="note">The research question decides the method. Researchers do not pick a favourite method first and force every problem into it.</p>
        <h3>Theory, question and hypothesis</h3>
        <List
          items={[
            ["Theory", "A connected set of ideas that explains observations and makes predictions that can be tested. It is not a mere guess; its value depends on the evidence behind it."],
            ["Research question", "A focused statement of what you want to describe, compare, predict or explain."],
            ["Hypothesis", "A specific prediction that evidence can support or fail to support."],
          ]}
        />
        <p>“Sleep is important” is too vague to test. A useful prediction says who is studied, how sleep is measured and which outcome is checked. Studies with numbers usually set hypotheses before collecting data. Studies of words and experiences may start with open aims and let patterns emerge.</p>
      </section>

      <section id="measure">
        <h2>Making ideas measurable</h2>
        <p>Anxiety, intelligence, motivation and memory cannot be seen like objects. They are <b>constructs</b>: abstract ideas used to explain behaviour.</p>
        <p>A <b>variable</b> is anything that can differ between people, situations or times, such as age, hours of sleep, heart rate or teaching method. If everyone has the same value, it cannot explain any difference.</p>
        <h3>Operational definitions</h3>
        <p>An <b>operational definition</b> is the exact way a construct is measured or changed in one study. Stress could be a questionnaire score, a level of the hormone cortisol, or exposure to a set stressful task. These are related but not the same, so read conclusions in the light of how things were measured. No definition captures every side of an idea.</p>
        <Table head={["Construct", "One way to define it"]} rows={c.measures} />
        <h3>Kinds of variable</h3>
        <List
          items={[
            ["Independent", "What the researcher changes on purpose, such as studying in silence or with background talk."],
            ["Dependent", "The outcome measured, such as the number of words recalled."],
            ["Extraneous", "Any other factor that could affect the outcome: earlier knowledge, tiredness, temperature, time of day, instructions. Controlled by keeping procedures the same, random assignment, matching or statistics."],
            ["Confounding", "Another factor that changes together with the independent variable, so you cannot tell which one caused the effect."],
          ]}
        />
        <Variables />
      </section>

      <section id="methods">
        <h2>Ways of studying</h2>
        <p>No method is best for everything. Judge a method by whether it fits the question and how well it is carried out.</p>
        <h3>Observation</h3>
        <p>Watching and recording behaviour by planned rules.</p>
        <List
          items={[
            ["Naturalistic", "In everyday settings with little interference, such as watching how children share toys. Close to real life, but less control, and being watched can change behaviour."],
            ["Participant", "The researcher joins in. Rich understanding, but more influence and harder ethics."],
            ["Non-participant", "The researcher watches without joining."],
            ["Structured", "Set conditions and behaviours defined in advance. More consistent, less natural."],
          ]}
        />
        <p>The risk is <b>observer bias</b>. Coding rules, training, observers who do not know the hypothesis, and checking that observers agree all help.</p>
        <h3>Case study</h3>
        <p>A deep study of one person, small group, organisation or event, often from several sources. It suits rare or complex cases that cannot be recreated, and can raise new hypotheses; studies of brain damage are classic examples. But one case may not represent others, records and memories may be incomplete, and it usually cannot show how common something is or what causes it.</p>
        <h3>Surveys and questionnaires</h3>
        <p>People report their own attitudes, habits, experiences or symptoms, often in large numbers. A questionnaire is the tool; a survey is the wider strategy that may use a questionnaire or interview. Results can be distorted by leading or two-in-one questions, unclear options, wanting to look good, memory errors, and who chooses to answer. A large sample does not fix a bad question or a biased sample.</p>
        <h3>Interviews</h3>
        <List
          items={[
            ["Structured", "The same questions in the same order, easy to compare."],
            ["Semi-structured", "A guide, with follow-up questions."],
            ["Unstructured", "Open and exploratory."],
          ]}
        />
        <p>Interviews capture meaning that fixed options miss. The interviewer, the wording, memory and self-presentation can affect answers, so training, self-reflection and a clear way of analysing are needed.</p>
      </section>

      <section id="correlation">
        <h2>Correlation</h2>
        <p>A <b>correlation</b> describes how two variables change together. Positive: both tend to rise together. Negative: one rises as the other falls. Near zero: little or no straight-line link.</p>
        <p>It is written as <b>r</b>, from −1.00 to +1.00. The sign gives the direction and the size gives the strength, so +0.70 and −0.70 are equally strong. Always read it with the sample, the measures and the design in mind.</p>
        <Scatter />
        <h3>Why correlation is not causation</h3>
        <p>Suppose heavy social media use goes with poor sleep.</p>
        <List
          items={[
            ["Direction problem", "Does social media disturb sleep, or do poor sleepers scroll more?"],
            ["Third-variable problem", "Or does something else, such as stress, cause both?"],
          ]}
        />
        <p>Another example: ice cream sales and shark attacks can rise together, because warm weather raises both.</p>
        <p className="note">Correlation shows association, not proof of cause. A strong one can still be non-causal, and a weak one can still matter. It remains useful for theory and prediction.</p>
      </section>

      <section id="experiment">
        <h2>Experiments and cause</h2>
        <p>In an <b>experiment</b> the researcher changes the independent variable, measures the dependent variable and controls other explanations. It is the strongest usual design for testing causes.</p>
        <List
          items={[
            ["Experimental group", "Gets the condition of interest."],
            ["Control or comparison group", "The yardstick. It may get nothing, the usual treatment, a placebo or a neutral condition, depending on aims and ethics."],
            ["Random assignment", "Chance decides who goes where, so the groups are comparable on average before anything changes."],
            ["Standardisation", "Same instructions, timing, place, equipment and scoring for everyone."],
            ["Blinding", "Single-blind: participants do not know a key detail of their condition. Double-blind: neither do the people dealing with them or scoring them."],
          ]}
        />
        <h3>Quasi-experiments</h3>
        <p>These study an intervention, event or existing difference without full random assignment, such as two classrooms already taught differently. They help when random assignment is impractical or unethical. Matching, tests beforehand, follow-up over time and statistics make them stronger, but claims about cause stay more cautious.</p>
        <h3>Three conditions for saying X causes Y</h3>
        <ol className="trail">
          <li>X and Y change together.</li>
          <li>X comes before Y.</li>
          <li>Other reasonable explanations are ruled out well enough.</li>
        </ol>
        <Table
          head={["Claim", "What it says", "Evidence needed"]}
          rows={[
            ["Frequency", "How common one thing is.", "A representative survey or careful measurement."],
            ["Association", "Two things are related.", "Correlational or observational evidence."],
            ["Causal", "Changing one changes the other.", "A strong experiment or carefully designed causal study."],
          ]}
        />
        <p>Match your words to your design. A correlational study can say “was associated with” or “statistically predicted”. “Caused” or “led to” needs stronger evidence.</p>
      </section>

      <section id="data">
        <h2>Numbers, words and time</h2>
        <Table
          head={["Approach", "Data", "Good for"]}
          rows={[
            ["Quantitative", "Scores, counts, measurements.", "Estimating, comparing, predicting and testing hypotheses."],
            ["Qualitative", "Words, stories, field notes, documents, diaries, images.", "Understanding experience, meaning, context and process."],
            ["Mixed methods", "Both, joined on purpose.", "Breadth and depth together."],
          ]}
        />
        <p>Numbers give precision but can miss meaning and context. Qualitative work looks for themes, stories and language. Common approaches are thematic analysis, interpretative phenomenological analysis, grounded theory, narrative analysis, discourse analysis and qualitative content analysis. Good qualitative work shows how it analysed the data, reflects on the researcher’s role and supports claims with the data.</p>
        <p>In mixed methods the two are combined to answer one problem: scales may show how stressed new students are, while interviews show how they see the change.</p>
        <h3>Designs over time</h3>
        <List
          items={[
            ["Cross-sectional", "Looks at people at one point, such as three year-groups in one semester. Quick, but differences may come from the groups themselves, not from growing older."],
            ["Longitudinal", "Follows the same people over time. Shows change and order, but is slow, costly and loses participants."],
            ["Cohort", "Follows a group that shares a period or experience, such as one year of entry."],
            ["Sequential", "Follows several age or cohort groups over time, to separate age effects from the effects of the period."],
          ]}
        />
      </section>

      <section id="sampling">
        <h2>Who gets studied</h2>
        <p>The <b>population</b> is everyone you want the findings to apply to. The <b>sample</b> is those actually studied. A sample’s value depends on its size, how people were chosen, who was left out or said no, and how well it matches the population.</p>
        <h3>Probability sampling</h3>
        <p>Each member has a known chance of being picked. Best for estimating facts about a population.</p>
        <List items={c.probability} />
        <h3>Non-probability sampling</h3>
        <p>Practical and common, especially for early or hard-to-reach work, but be careful when generalising.</p>
        <List items={c.nonProbability} />
        <h3>Sampling bias</h3>
        <p>It happens when recruiting over- or under-represents some people. Volunteers may differ from others, online surveys miss people with little internet access, and urban university students do not stand for all adults. A big sample is not automatically a representative one.</p>
        <p className="note">Random <b>sampling</b> is how people are chosen, and supports generalising. Random <b>assignment</b> is how they are placed into conditions, and supports claims about cause.</p>
      </section>

      <section id="quality">
        <h2>Good measurement</h2>
        <p>Measurement means giving values or categories by set rules. Reaction time and errors are fairly direct. Depression, self-esteem, prejudice and intelligence need carefully built indicators.</p>
        <h3>Where data come from</h3>
        <List items={c.sources} />
        <h3>Levels of measurement</h3>
        <Table head={["Level", "Meaning", "Example"]} rows={c.levels} />
        <p>The level affects which statistics make sense. Researchers report how a measure was built, scored and checked, and do not trust a number just because it is a number.</p>
        <h3>Reliability: is it consistent?</h3>
        <p>Reliable measures have less random error.</p>
        <List items={c.reliability} />
        <h3>Validity: does it mean what we say?</h3>
        <p>Validity is how well evidence and theory support the way a score or conclusion is used. A measure can be very consistent and still measure the wrong thing: reliability is needed, but it is not enough.</p>
        <List items={c.validity} />
        <Targets />
      </section>

      <section id="bias">
        <h2>Bias</h2>
        <p>Random error scatters results in no particular direction. <b>Bias</b> pushes them one way. Good design plans for both.</p>
        <h3>From participants</h3>
        <List items={c.participantBias} />
        <h3>From researchers</h3>
        <List items={c.researcherBias} />
        <h3>Reducing it</h3>
        <p>No single fix works. Researchers combine standard instructions, randomisation, blinding, tested measures, registering plans in advance, open reporting, observer training and agreement checks, representative samples, control conditions, replication and testing whether results survive different analysis choices.</p>
      </section>

      <section id="statistics">
        <h2>Statistics</h2>
        <p>Methods decide how evidence is gathered; statistics help summarise and judge it. A neat p-value from biased or badly measured data does not make a study strong.</p>
        <h3>Descriptive: what is in this sample?</h3>
        <List items={c.statistics} />
        <h3>Inferential: what may be true beyond it?</h3>
        <p>These weigh uncertainty. Examples are tests of differences between means, analysis of variance, correlation, regression and confidence intervals. The right one depends on the design, the variables and the question.</p>
        <p className="note">“Statistically significant” does not mean important. Also look at the size of the effect, the uncertainty, the measures, the design, the sample and whether it has been repeated.</p>
      </section>

      <section id="ethics">
        <h2>Ethics</h2>
        <p>Research touches people’s behaviour, identity, emotions and sometimes health. Ethics is part of the design from the start, covering recruiting, consent, data, risk, privacy, analysis and reporting.</p>
        <p>University studies with people are usually reviewed by an ethics committee. In India, health and biomedical research with people follows the Indian Council of Medical Research guidelines (2017), along with professional codes and institutional rules.</p>
        <List items={c.ethics} />
      </section>

      <section id="trust">
        <h2>Trusting a finding</h2>
        <h3>Generalising</h3>
        <p>Applying findings to other people or places depends on the sample, context, measures, culture and how similar the situations are. A narrow group does not give universal laws. An idea built in one culture may not mean the same in another, so check language, assumptions, whether the measure works the same way, and local forms of experience.</p>
        <h3>Replication and open science</h3>
        <p>A direct replication repeats a study closely. A conceptual replication tests the same idea another way. Open practices help: registering plans, sharing materials and data where ethical, reporting “no effect” results, and separating planned from exploratory analyses.</p>
        <h3>Questions to ask of any claim</h3>
        <ul>
          <li>What was measured, and was it reliable and valid?</li>
          <li>Who took part, and how were they chosen?</li>
          <li>Was anything changed on purpose, with a fair comparison?</li>
          <li>Were other explanations controlled?</li>
          <li>How large and precise was the effect?</li>
          <li>Has it been found again?</li>
        </ul>
        <p>One study rarely settles a question. A case study may reveal something, a survey show how common it is, a correlation find linked factors, interviews show what it means, and an experiment test a cause. Knowledge is strongest when they agree.</p>
      </section>

      <section id="example">
        <h2>One question: sleep and marks</h2>
        <p>“Sleep and students” is too broad. Reading earlier work suggests sleep is linked to attention and memory. Next you choose the population, define the ideas and pick a design.</p>
        <p><b>To test a link:</b> record students’ nightly sleep for a set period and their scores on a standard task. This is correlational. Stress, health, study time, jobs or earlier attainment could affect both.</p>
        <p><b>To test a cause:</b> you cannot ethically force harmful sleep loss. Instead, compare a sleep-habits programme with a suitable control, using random assignment, standard procedures, a measurement beforehand and ethical safeguards.</p>
        <h3>Four ways to look at it</h3>
        <Table head={["Design", "What you do", "What it can tell you"]} rows={c.lenses} />
      </section>

      <section id="short">
        <h2>In short</h2>
        <ul>
          {c.takeaways.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <details>
          <summary>All key terms</summary>
          <List items={c.terms} />
        </details>
      </section>

      <section id="check">
        <h2>Check yourself</h2>
        <Quiz items={c.quiz} />
        <TopicActions id="methods" title="Research methods" />
      </section>

      <section className="sources">
        <h3>Reading list</h3>
        <p>Taken from the course notes this page is based on. The page is not yet reviewed, and these references have not been checked one by one.</p>
        <ul>
          {c.reading.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <Link className="btn" href="/course?topic=brain">
          Next topic: Brain and nervous system
        </Link>
      </section>
    </Shell>
  );
}
