// Learning and memory. Written in our own words from the course notes this page is based on.

export const basics = [
  ["Learning or performance", "Learning is the ability you gained. Performance is what you show right now."],
  ["Learning or maturation", "Learning depends on experience. Maturation is change that comes mainly from biological growth."],
  ["Associative or non-associative", "Associative learning links events, or actions and results. Non-associative learning changes your response to one repeated stimulus."],
  ["Explicit or implicit", "Some learning you can state. Some shows only in what you can do."],
];

export const classicalTerms = [
  ["Unconditioned stimulus (US)", "Naturally causes a response", "Food"],
  ["Unconditioned response (UR)", "The unlearned reaction to the US", "Salivating at food"],
  ["Neutral stimulus (NS)", "Before learning, does not reliably cause the response", "A tone before pairing"],
  ["Conditioned stimulus (CS)", "The once-neutral cue, after learning", "The tone after pairing"],
  ["Conditioned response (CR)", "The learned response to the CS", "Salivating at the tone"],
];

export const classicalProcesses = [
  ["Acquisition", "The link between cue and outcome is built."],
  ["Extinction", "The cue comes without the outcome and the response shrinks. Often this is new learning, not erasing the old."],
  ["Spontaneous recovery", "After a rest, some of the response returns."],
  ["Generalization", "Cues that resemble the CS also get a response."],
  ["Discrimination", "Responding differently to cues that predict different things."],
  ["Higher-order conditioning", "A learned cue helps a new cue pick up the response, usually more weakly."],
];

export const consequences = [
  { name: "Positive reinforcement", add: true, more: true, text: "Praise is given and you take part in class more." },
  { name: "Negative reinforcement", add: false, more: true, text: "The warning beep stops when you fasten your seat belt, so you fasten it sooner." },
  { name: "Positive punishment", add: true, more: false, text: "An unpleasant result follows an action and the action becomes rarer." },
  { name: "Negative punishment", add: false, more: false, text: "Breaking a rule loses you an activity you enjoy, and you break it less." },
];

export const schedules = [
  { name: "Fixed ratio", rule: "Reward after a set number of responses.", pattern: "Fast responding, often with a pause after each reward.", example: "A free coffee after every tenth one." },
  { name: "Variable ratio", rule: "Reward after a changing number of responses.", pattern: "Steady, high responding that is slow to die out.", example: "A slot machine." },
  { name: "Fixed interval", rule: "The first response after a set time is rewarded.", pattern: "Responding speeds up as the time draws near.", example: "Looking for a bus that comes on the hour." },
  { name: "Variable interval", rule: "The first response after a changing time is rewarded.", pattern: "Slow, steady responding.", example: "Checking for a message that could arrive at any moment." },
];

export const modelling = [
  ["Attention", "You notice what the model does."],
  ["Retention", "You remember it."],
  ["Reproduction", "You are able to do it yourself."],
  ["Motivation", "You have a reason to."],
];

export const learningFactors = [
  ["Attention and prior knowledge", "Decide what you notice and understand."],
  ["Motivation, goals and value", "Shape how much you engage and practise."],
  ["Feedback", "Helps you fix errors, above all when it explains why."],
  ["Spacing, retrieval, variety", "Usually keep learning longer than rereading."],
  ["Sleep, stress, emotion, health, setting", "Affect both learning and how you perform later."],
  ["Transfer", "Old learning can help or hinder a new task. It transfers more when you see the shared principle."],
];

export const working = [
  ["Central executive", "Directs attention and control. It is not a single storage box."],
  ["Phonological loop", "Holds speech and sound-based information for a short time, helped by repeating it."],
  ["Visuospatial sketchpad", "Holds pictures and positions for a short time."],
  ["Episodic buffer", "Binds information from different sources and connects with long-term memory. Added by Baddeley in 2000."],
];

export const longTerm = [
  { name: "Explicit (declarative)", note: "You can consciously recall or report it.", items: [["Episodic", "Events tied to a time and place: your first day at a new school."], ["Semantic", "Facts, meanings and concepts: knowing what a neuron is."]] },
  { name: "Implicit (non-declarative)", note: "It shows in what you do, without needing conscious recall.", items: [["Procedural", "Practised skills, such as typing or riding a bicycle."], ["Priming", "Meeting something earlier changes how you handle it later."], ["Conditioning and habits", "Learned responses, and some forms of adaptation and habit."]] },
];

export const otherMemory = [
  ["Autobiographical", "Your life story: remembered episodes combined with facts about yourself."],
  ["Prospective", "Remembering to do something later, such as sending a form."],
  ["Emotional", "Emotion can sharpen some details and narrow the rest. Feeling sure does not make a memory accurate."],
];

export const forgetting = [
  ["Encoding failure", "It was never processed enough to be stored in a usable way."],
  ["Retrieval failure", "It may be there, but the cues you have now do not reach it."],
  ["Interference", "Other learning gets in the way. Proactive: old disrupts new. Retroactive: new disrupts old."],
  ["Decay and disuse", "Access may weaken with time, but time alone does not explain all forgetting."],
  ["Motivated influences", "Emotion and goals can bias what we recall or avoid. Ordinary forgetting is not automatically repression."],
];

export const regions = [
  ["Hippocampus and medial temporal lobe", "Forming and binding many new memories of events and facts."],
  ["Neocortex", "Holds long-term knowledge across wide networks, and takes part in retrieval."],
  ["Basal ganglia", "Habits and skill learning."],
  ["Cerebellum", "Motor learning and some conditioned responses."],
  ["Amygdala", "Adjusts learning and memory for what matters emotionally."],
  ["Prefrontal cortex", "Attention, holding goals, and organised storing and searching."],
];

export const distinctions = [
  ["Classical and operant", "Classical links stimuli. Operant links behaviour and its results."],
  ["Reinforcement and punishment", "Reinforcement raises a behaviour. Punishment lowers it."],
  ["Negative reinforcement and punishment", "Removing something unpleasant raises behaviour, so it is not punishment."],
  ["Short-term and working memory", "Holding briefly, against holding and also working on it."],
  ["Episodic and semantic", "Events you lived, against facts you know."],
  ["Explicit and implicit", "Consciously recalled, against shown through performance."],
  ["Recall and recognition", "Producing an answer, against picking it out."],
  ["Proactive and retroactive interference", "Old disrupts new, against new disrupts old."],
];

export const terms = [
  ["Acquisition", "Building a conditioned link."],
  ["Chaining", "Joining small actions into a sequence."],
  ["Chunking", "Grouping pieces into meaningful units."],
  ["Classical conditioning", "Learning that one stimulus predicts another."],
  ["Cognitive load", "The demand a task puts on working memory."],
  ["Consolidation", "Memories becoming more stable or reorganised over time."],
  ["Encoding", "Turning experience into something that can be kept."],
  ["Extinction", "A learned response shrinking when its outcome stops."],
  ["Habituation", "Responding less to a repeated, harmless stimulus."],
  ["Latent learning", "Learning that stays hidden until there is a reason to use it."],
  ["Long-term potentiation", "A lasting strengthening of synapses after certain activity."],
  ["Observational learning", "Learning by watching others."],
  ["Operant conditioning", "Learning from the results of behaviour."],
  ["Reinforcement", "A result that makes a behaviour more likely."],
  ["Retrieval", "Bringing stored information back into use."],
  ["Schema", "An organised structure of knowledge that shapes understanding and recall."],
  ["Self-efficacy", "Belief that you can do a particular task."],
  ["Sensitization", "Responding more strongly after an intense event."],
  ["Shaping", "Rewarding closer and closer versions of a behaviour."],
  ["Working memory", "A limited system that holds and works on information."],
];

export const quiz = [
  { q: "Fastening your seat belt stops an annoying beep, so you do it more. This is", options: ["punishment", "negative reinforcement", "positive reinforcement"], answer: 1 },
  { q: "A dog salivates at a tone that used to mean food. The tone is now the", options: ["conditioned stimulus", "unconditioned stimulus", "conditioned response"], answer: 0 },
  { q: "Which schedule usually gives steady, high responding?", options: ["Fixed interval", "Variable ratio", "Continuous punishment"], answer: 1 },
  { q: "Remembering what a neuron is uses", options: ["episodic memory", "procedural memory", "semantic memory"], answer: 2 },
  { q: "Your new phone number makes it hard to recall your old one. This is", options: ["retroactive interference", "proactive interference", "encoding failure"], answer: 0 },
  { q: "For learning that lasts, the best use of an hour is usually", options: ["rereading the chapter twice", "testing yourself and spacing it out", "highlighting every line"], answer: 1 },
  { q: "H.M.’s case showed that", options: ["all memory sits in one place", "some skills can improve without conscious memory of practising", "memory never changes"], answer: 1 },
];

export const reading = [
  "Atkinson, R. C., & Shiffrin, R. M. (1968). Human memory: A proposed system and its control processes.",
  "Baddeley, A. D., & Hitch, G. (1974). Working memory.",
  "Baddeley, A. D. (2000). The episodic buffer. Trends in Cognitive Sciences, 4, 417–423.",
  "Bandura, A., Ross, D., & Ross, S. A. (1961). Transmission of aggression through imitation of aggressive models.",
  "Bartlett, F. C. (1932). Remembering. Cambridge University Press.",
  "Cepeda, N. J., et al. (2006). Distributed practice in verbal recall tasks. Psychological Bulletin, 132, 354–380.",
  "Cowan, N. (2001). The magical number 4 in short-term memory. Behavioral and Brain Sciences, 24, 87–114.",
  "Craik, F. I. M., & Lockhart, R. S. (1972). Levels of processing.",
  "Garcia, J., & Koelling, R. A. (1966). Relation of cue to consequence in avoidance learning.",
  "Loftus, E. F., & Palmer, J. C. (1974). Reconstruction of automobile destruction.",
  "Miller, G. A. (1956). The magical number seven, plus or minus two. Psychological Review, 63, 81–97.",
  "Rescorla, R. A. (1968). Probability of shock in the presence and absence of CS in fear conditioning.",
  "Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17, 249–255.",
  "Scoville, W. B., & Milner, B. (1957). Loss of recent memory after bilateral hippocampal lesions.",
  "Sperling, G. (1960). The information available in brief visual presentations.",
  "Tolman, E. C., & Honzik, C. H. (1930). Introduction and removal of reward, and maze performance in rats.",
  "Tulving, E. (1972). Episodic and semantic memory.",
  "Tulving, E., & Thomson, D. M. (1973). Encoding specificity and retrieval processes.",
  "Further reading: Baddeley, Eysenck & Anderson (2020), Memory; Mazur (2017), Learning and behavior.",
];
