import type { ShapeName } from "./shapes";

export type Topic = {
  id: string;
  title: string;
  figure: ShapeName;
  question: string;
  summary: string;
  ideas: [term: string, meaning: string][];
  keywords: string;
};

export const topics: Topic[] = [
  {
    id: "psychology",
    title: "What psychology is",
    figure: "question",
    question: "Is psychology just common sense?",
    summary: "Psychology is the scientific study of behaviour and mental processes. It tests ideas with evidence, because what feels obvious is often wrong.",
    ideas: [
      ["Behaviour", "Actions that can be observed."],
      ["Mental processes", "Inner activity such as thinking, feeling and remembering."],
      ["Goals", "To describe, explain, predict and influence behaviour."],
      ["Branches", "Clinical, cognitive, developmental, social and others, which often overlap."],
      ["Indian views", "Several Indian traditions separate the mind from a witnessing consciousness and study both through disciplined self-observation."],
    ],
    keywords: "definition branches mind self consciousness indian western",
  },
  {
    id: "methods",
    title: "Research methods",
    figure: "flask",
    question: "How would you find out if music helps you study?",
    summary: "Psychologists turn a question into a prediction, collect data in a planned way, and check whether something else could explain the result.",
    ideas: [
      ["Hypothesis", "A prediction that can be tested."],
      ["Experiment", "Changing one thing while keeping others controlled."],
      ["Correlation", "Two things varying together, which does not show that one causes the other."],
      ["Informed consent", "People agree to take part after learning what is involved."],
    ],
    keywords: "experiment variable correlation ethics study survey",
  },
  {
    id: "brain",
    title: "Brain and nervous system",
    figure: "brain",
    question: "What happens inside you when you feel afraid?",
    summary: "Nerve cells pass signals to each other using electricity and chemicals. Hormones carry slower messages through the blood.",
    ideas: [
      ["Neuron", "A nerve cell that sends and receives signals."],
      ["Neurotransmitter", "A chemical that carries a signal across the gap between neurons."],
      ["Hormone", "A chemical messenger released into the blood."],
      ["Central nervous system", "The brain and spinal cord."],
    ],
    keywords: "neuron neurotransmitter hormone dopamine serotonin biology lobes cortex",
  },
  {
    id: "perception",
    title: "Sensation and perception",
    figure: "eye",
    question: "Why do optical illusions fool you?",
    summary: "Your senses pick up energy such as light and sound. Your brain then organises it into a meaningful scene, sometimes by guessing.",
    ideas: [
      ["Transduction", "Turning light, sound or touch into nerve signals."],
      ["Threshold", "The weakest stimulus you can detect."],
      ["Gestalt laws", "Rules your mind uses to group parts into wholes."],
      ["Attention", "Selecting some information and leaving out the rest."],
    ],
    keywords: "senses illusions vision hearing attention gestalt depth stroop design habit nudge dark pattern influence notification",
  },
  {
    id: "memory",
    title: "Learning and memory",
    figure: "spiral",
    question: "Why do you forget a name seconds after hearing it?",
    summary: "Learning is a lasting change from experience. Memory is how what you learned is taken in, kept and found again.",
    ideas: [
      ["Classical conditioning", "Learning that one thing signals another."],
      ["Operant conditioning", "Learning from the results of your actions."],
      ["Observational learning", "Learning by watching others."],
      ["Long-term memory", "Includes events (episodic), facts (semantic) and skills (procedural)."],
    ],
    keywords: "forgetting remember study habits conditioning pavlov reward",
  },
  {
    id: "thinking",
    title: "Thinking and reasoning",
    figure: "bulb",
    question: "Why do clever people make poor decisions?",
    summary: "Thinking uses concepts and shortcuts. Shortcuts save time, but they can lead to predictable mistakes.",
    ideas: [
      ["Concept", "A mental category, such as bird."],
      ["Prototype", "The most typical example of a category."],
      ["Heuristic", "A quick rule of thumb."],
      ["Deduction and induction", "Reasoning from rules to cases, or from cases to likely rules."],
    ],
    keywords: "decision bias problem solving logic heuristics",
  },
  {
    id: "consciousness",
    title: "Sleep and states of mind",
    figure: "moon",
    question: "Where does your mind go when you sleep?",
    summary: "Consciousness is your awareness of yourself and the world. It changes through the day, during sleep and with practices such as meditation.",
    ideas: [
      ["Circadian rhythm", "A roughly 24-hour cycle of sleep and alertness."],
      ["REM sleep", "A stage linked with vivid dreaming."],
      ["Meditation", "Practised ways of directing attention."],
      ["Hallucination", "Perceiving something that is not there."],
    ],
    keywords: "sleep dreams meditation hypnosis consciousness hallucination",
  },
  {
    id: "emotion",
    title: "Motivation and emotion",
    figure: "heart",
    question: "What makes you keep going, or give up?",
    summary: "Motivation is what starts and steers action. An emotion involves bodily arousal, expressive behaviour and conscious experience.",
    ideas: [
      ["Drive", "An urge that arises from a need."],
      ["Homeostasis", "The body keeping its inner state steady."],
      ["James and Lange", "The feeling follows the body's reaction."],
      ["Two-factor theory", "Arousal plus how you interpret it gives the emotion."],
    ],
    keywords: "motivation hunger feelings emotions drive goals",
  },
  {
    id: "personality",
    title: "Personality",
    figure: "print",
    question: "Why do two people react so differently?",
    summary: "Personality is a person's fairly consistent pattern of thinking, feeling and behaving.",
    ideas: [
      ["Freud", "Emphasised unconscious conflicts and childhood."],
      ["Erikson", "Described eight stages of growth across life."],
      ["Traits", "Lasting tendencies, such as the Big Five."],
      ["Assessment", "Interviews, questionnaires and other measures."],
    ],
    keywords: "traits freud erikson self introvert extrovert test",
  },
  {
    id: "stress",
    title: "Stress and health",
    figure: "wave",
    question: "Why does worry make your body tense?",
    summary: "Stress is the response when demands seem to exceed what you can handle. Short bursts can help, while long-lasting stress can harm health.",
    ideas: [
      ["Stressor", "Whatever sets off the response."],
      ["Fight or flight", "The body preparing for action."],
      ["Cortisol", "A hormone released during stress."],
      ["Coping", "Changing the problem, or managing the feelings about it."],
    ],
    keywords: "stress coping health exam pressure worry cortisol",
  },
  {
    id: "social",
    title: "Social psychology",
    figure: "network",
    question: "Why do you agree with a group when you have doubts?",
    summary: "Social psychology studies how other people, present or imagined, affect what you think, feel and do.",
    ideas: [
      ["Conformity", "Adjusting to match a group."],
      ["Obedience", "Following an instruction from an authority."],
      ["Attribution", "How you explain why someone acted."],
      ["Groupthink", "A group valuing agreement over careful judgement."],
    ],
    keywords: "influence conformity persuasion attitude friends helping",
  },
  {
    id: "disorders",
    title: "Psychological disorders",
    figure: "knot",
    question: "When does a difficulty become a disorder?",
    summary: "Professionals look at whether patterns cause real distress or get in the way of life, taking culture and context into account.",
    ideas: [
      ["Classification", "Manuals such as DSM-5-TR and ICD-11 group disorders."],
      ["Anxiety disorders", "Fear or worry that is excessive and persistent."],
      ["Mood disorders", "Such as depression and bipolar disorder."],
      ["Schizophrenia", "A disorder affecting thought, perception and behaviour."],
    ],
    keywords: "mental health anxiety depression schizophrenia disorder ocd",
  },
  {
    id: "therapy",
    title: "Psychotherapy",
    figure: "talk",
    question: "How can talking change anything?",
    summary: "Psychotherapy is a structured way of working with a trained person on thoughts, feelings and behaviour.",
    ideas: [
      ["Behaviour therapy", "Changes learned responses."],
      ["Cognitive behaviour therapy", "Works on unhelpful thoughts and actions together."],
      ["Psychodynamic therapy", "Explores past patterns and hidden conflicts."],
      ["Humanistic therapy", "Supports growth through empathy and acceptance."],
    ],
    keywords: "therapy counselling cbt treatment help",
  },
];

export const topicById = (id: string | null) => topics.find((t) => t.id === id);
