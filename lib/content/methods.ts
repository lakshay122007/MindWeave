// Plain-English content for "Research methods". Pairs are [term, meaning].
export const everyday = [
  ["Starts from a feeling or a story.", "Starts from an observation, a theory or a question that can be studied."],
  ["May rest on one example.", "Uses evidence collected in a planned way."],
  ["Words stay vague, such as “stressful” or “intelligent”.", "Key ideas are defined and measured clearly."],
  ["Other explanations are often ignored.", "Other explanations are considered and, where possible, ruled out."],
  ["The belief may stay even when facts disagree.", "Conclusions change when stronger evidence appears."],
  ["Nobody else can check the reasoning.", "Methods and results are reported so others can check them."],
];

export const science = [
  ["Systematic", "It follows an organised plan."],
  ["Empirical", "Conclusions rest on what can be observed or measured."],
  ["Objective in procedure", "Steps are chosen to limit personal preference. No one is perfectly neutral, so safeguards matter."],
  ["Replicable", "Methods are clear enough for others to repeat and check."],
  ["Falsifiable", "It must be possible for evidence to show the claim is wrong."],
  ["Cumulative", "New studies build on, test or challenge older ones."],
  ["Self-correcting", "Conclusions are provisional and can change."],
  ["Ethical", "People’s dignity, choice, privacy and safety are protected."],
];

export const cycle = [
  "Pick a broad area or a problem.",
  "Read existing theory and research to see what is known and what is not.",
  "Write a clear research question and, if suitable, a hypothesis.",
  "Define the main ideas so they can be observed or measured.",
  "Choose a design and a way to collect data that fit the question.",
  "Decide who or what to study, and how to select them.",
  "Get ethical approval where needed and set up safeguards.",
  "Collect data in the same, recorded way for everyone.",
  "Analyse the data with suitable methods.",
  "Explain what it means, including limits and other explanations.",
  "Report it openly so others can check and build on it.",
];

export const measures = [
  ["Academic performance", "Percentage score on a standard course exam."],
  ["Sleep duration", "Average hours slept a night over the past seven days, from a diary or device."],
  ["Anxiety", "Score on a tested anxiety questionnaire, given in the same conditions."],
  ["Helping", "Whether a person offers help in a set situation, or how long they spend helping."],
  ["Attention", "Accuracy or reaction time on a standard attention task."],
];

export const probability = [
  ["Simple random", "Everyone on the list has an equal chance of being picked."],
  ["Systematic", "Every nth person on an ordered list, after a random start."],
  ["Stratified random", "Split the population into groups, then pick randomly within each."],
  ["Cluster", "Randomly pick whole groups, such as schools or areas, then study people in them."],
];

export const nonProbability = [
  ["Convenience", "Whoever is easy to reach, such as students at the researcher’s own campus."],
  ["Purposive", "People chosen because they have the experience being studied."],
  ["Quota", "A set number from each category, without random picking inside it."],
  ["Snowball", "Participants help find others, useful for hard-to-reach groups."],
];

export const sources = [
  ["Self-report", "People describe their own thoughts and behaviour: questionnaires, ratings, diaries, interviews."],
  ["Behavioural", "What people do: accuracy, choices, how often, how long, how fast."],
  ["Observer ratings", "Trained observers rate behaviour using set rules."],
  ["Body and brain", "Heart rate, skin response, hormones, brain activity."],
  ["Records", "Existing documents, data or digital traces, used ethically."],
];

export const levels = [
  ["Nominal", "Names or categories. Numbers are only labels.", "Type of therapy, course of study."],
  ["Ordinal", "Can be ranked, but the gaps may not be equal.", "Class rank, satisfaction from low to high."],
  ["Interval", "Equal steps, but zero does not mean “none”.", "Many test scores are treated roughly like this."],
  ["Ratio", "Equal steps and a true zero.", "Reaction time, age, errors, hours of sleep."],
];

export const reliability = [
  ["Test–retest", "Do scores stay similar over time, when the trait should be stable?"],
  ["Inter-rater", "Do two independent observers agree?"],
  ["Internal consistency", "Do items meant to measure one thing give a consistent picture? Cronbach’s alpha and omega are common indices, to be read with judgement."],
];

export const validity = [
  ["Construct validity", "Does the measure really capture the idea? Checked by how it relates to similar and different measures, expected group differences and patterns theory predicts."],
  ["Internal validity", "Did X really cause the change in Y in this study? Threatened by confounds, unequal groups, expectations, drop-out, outside events and natural change over time."],
  ["External validity", "Do the findings hold for other people, places, tasks and times? Helped by varied samples, realistic settings and repeated studies."],
  ["Ecological validity", "Do the tasks and setting reflect real life?"],
];

export const participantBias = [
  ["Demand characteristics", "People guess the aim and change how they behave."],
  ["Social desirability", "People give the answer that makes them look good."],
  ["Recall bias", "Memory of past events is incomplete or coloured by present beliefs."],
  ["Reactivity (Hawthorne effect)", "Behaviour changes because people know they are watched. How much depends on the study."],
];

export const researcherBias = [
  ["Observer bias", "Expectations shape what is noticed and recorded."],
  ["Experimenter expectancy", "The researcher’s small cues change how participants respond."],
  ["Confirmation bias", "Favouring evidence that fits what you already think."],
  ["Analytic flexibility", "Trying many analyses without saying so, then mistaking a chance result for a real one."],
];

export const statistics = [
  ["Mean", "The average: add all values and divide by how many. Pulled by extreme scores."],
  ["Median", "The middle value in order. Useful when a few values are very large or small."],
  ["Mode", "The most frequent value."],
  ["Range", "Highest minus lowest."],
  ["Variance and standard deviation", "How far scores tend to be from the mean. The standard deviation uses the same units as the data."],
];

export const ethics = [
  ["Informed consent", "People get clear information on what will happen, risks, benefits, privacy and their rights before agreeing. It is a process, not just a signature. Children and others who may not be able to consent need extra protection."],
  ["Voluntary, with a right to leave", "No pressure. People may refuse, or withdraw within the limits explained, without unfair penalty. Extra care is needed where there is authority, such as teacher and student."],
  ["Privacy", "A person’s control over who can reach them and their information."],
  ["Confidentiality", "Identifying information is protected and shared only as agreed and justified."],
  ["Anonymity", "Data cannot reasonably be linked to a person at all. A study can be confidential without being anonymous."],
  ["Protection from harm", "Reduce physical, mental, social, legal, reputation and data harms. Stressful or sensitive procedures need monitoring and support."],
  ["Deception and debriefing", "Holding back the full aim needs strong reasons, ethical review and low risk. Afterwards, people should usually be told the truth, when it is safe to."],
  ["Honesty with evidence", "No fabrication (inventing data), falsification (distorting it) or plagiarism (taking others’ work). Report results fully, keep records, cite correctly and credit authors fairly."],
];

export const lenses = [
  ["Survey and correlation", "Ask 300 students how long they sleep and their recent quiz scores.", "Whether the two go together in this group."],
  ["Diary observation", "Students keep a sleep and study diary for a week.", "Real patterns over time, but not causes."],
  ["Controlled experiment", "Compare a sleep-habits programme with a suitable control group, assigned at random.", "Whether the programme changes sleep and test performance."],
  ["Interview", "Talk with different sleepers about mood, focus and study routines.", "How students experience and explain the link."],
];

export const terms = [
  ["Research method", "An organised way of collecting and analysing evidence."],
  ["Empirical evidence", "Evidence from systematic observation or measurement."],
  ["Theory", "An organised set of ideas that explains and makes testable predictions."],
  ["Hypothesis", "A specific, testable prediction."],
  ["Construct", "An abstract idea such as anxiety or intelligence."],
  ["Operational definition", "The exact way an idea is measured or changed in a study."],
  ["Variable", "Anything that can take different values."],
  ["Independent variable", "What the researcher changes."],
  ["Dependent variable", "What is measured."],
  ["Confound", "Something else that changes along with the cause and muddies the result."],
  ["Population", "Everyone the findings should apply to."],
  ["Sample", "Those actually studied."],
  ["Random sampling", "Choosing people from a population by chance."],
  ["Random assignment", "Placing participants into conditions by chance."],
  ["Correlation", "How strongly, and in which direction, two things go together."],
  ["Experiment", "Changing one thing under control to test whether it causes another."],
  ["Reliability", "Consistency of measurement."],
  ["Validity", "How well evidence supports what we claim a measure or result means."],
  ["Internal validity", "Confidence in a cause within a study."],
  ["External validity", "How far findings apply beyond the study."],
  ["Informed consent", "Free agreement after understanding what is involved."],
  ["Replication", "Doing a study again, or testing it another way."],
];

export const takeaways = [
  "Psychologists do not assume; they test.",
  "The question decides the method.",
  "Define an idea before you measure it.",
  "Descriptive methods show what happens, correlations show what goes together, experiments test causes, and quasi-experiments help when random assignment is not possible.",
  "Sampling decides who the findings apply to. Assignment decides whether you can speak of cause.",
  "A measure should be consistent (reliable) and meaningful (valid).",
  "Statistics cannot rescue a weak design.",
  "Ethics shapes every step.",
  "Knowledge grows when different methods and independent teams agree.",
];

export const quiz = [
  { q: "A student eats alone. What should a psychologist do first?", options: ["Conclude they are lonely", "Gather more evidence", "Ask their friends to guess"], answer: 1 },
  { q: "Sleep and marks rise together in a survey. What can you say?", options: ["Sleep causes higher marks", "Sleep and marks are associated", "Marks cause sleep"], answer: 1 },
  { q: "One group is tested at 7 am with 4 hours of sleep, another at 11 am with 8. Time of day is…", options: ["A confounding variable", "The dependent variable", "An operational definition"], answer: 0 },
  { q: "A weighing scale always reads 5 kg too high. It is…", options: ["Valid but not reliable", "Reliable but not valid", "Neither"], answer: 1 },
  { q: "Which one mainly supports claims about cause?", options: ["Random sampling", "Random assignment", "A bigger survey"], answer: 1 },
  { q: "The researcher knows who took part but protects their names. This is…", options: ["Anonymity", "Debriefing", "Confidentiality"], answer: 2 },
];

export const reading = [
  "American Psychological Association (2017). Ethical principles of psychologists and code of conduct.",
  "American Psychological Association (2020). Publication manual (7th ed.).",
  "Ciccarelli, S. K., & White, J. N. (2018). Psychology (5th ed.). Pearson.",
  "Coolican, H. (2019). Research methods and statistics in psychology (7th ed.). Routledge.",
  "Gravetter, F. J., & Forzano, L.-A. B. (2018). Research methods for the behavioral sciences (6th ed.). Cengage.",
  "Indian Council of Medical Research (2017). National ethical guidelines for biomedical and health research involving human participants.",
  "Morling, B. (2021). Research methods in psychology (4th ed.). Norton.",
  "Shaughnessy, J. J., Zechmeister, E. B., & Zechmeister, J. S. (2015). Research methods in psychology (10th ed.). McGraw-Hill.",
];
