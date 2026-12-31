export const goals = [
  { name: "Describe", asks: "What is happening?", how: "Observation, surveys, interviews and tests.", example: "Mapping how stressed first-year students feel across a term." },
  { name: "Explain", asks: "Why might it be happening?", how: "Theories, experiments, correlational and qualitative studies.", example: "Checking whether workload, sleep, beliefs or support play a part in that stress." },
  { name: "Predict", asks: "When, and for whom, is it likely?", how: "Statistical models, studies that follow people over time, validated tests.", example: "Estimating which conditions raise the risk of burnout." },
  { name: "Apply ethically", asks: "How can this knowledge help?", how: "Programmes, counselling, design and policy, each checked for results.", example: "Running a mentoring programme and measuring whether it works." },
];

export const branches: { id: string; name: string; kind: "research" | "applied"; text: string }[] = [
  { id: "bio", name: "Biological", kind: "research", text: "How the brain, nerves, hormones and genes relate to behaviour." },
  { id: "cog", name: "Cognitive", kind: "research", text: "Perception, attention, memory, language, thinking and decisions." },
  { id: "dev", name: "Developmental", kind: "research", text: "What changes and what stays the same across a whole life." },
  { id: "soc", name: "Social", kind: "research", text: "How other people, groups and norms shape thoughts, feelings and actions." },
  { id: "per", name: "Personality", kind: "research", text: "Fairly lasting patterns in how a person thinks, feels and acts, and how people differ." },
  { id: "exp", name: "Experimental", kind: "research", text: "Controlled methods for testing what causes what, in any area." },
  { id: "cul", name: "Cultural", kind: "research", text: "How culture shapes the mind, and how patterns compare across cultures." },
  { id: "qua", name: "Quantitative", kind: "research", text: "Measurement, tests, research design and statistics." },
  { id: "cli", name: "Clinical", kind: "applied", text: "Assessing, preventing and treating psychological difficulties." },
  { id: "cou", name: "Counselling", kind: "applied", text: "Helping people cope and grow through life's challenges." },
  { id: "edu", name: "Educational", kind: "applied", text: "Learning, teaching, assessment and support for students." },
  { id: "org", name: "Industrial and organisational", kind: "applied", text: "Behaviour at work: hiring, training, leadership, teams and well-being." },
  { id: "hea", name: "Health", kind: "applied", text: "How behaviour, thought, relationships and culture affect health and illness." },
  { id: "for", name: "Forensic", kind: "applied", text: "Psychology for courts, investigations and rehabilitation." },
  { id: "com", name: "Community", kind: "applied", text: "Prevention and well-being at the level of whole communities." },
  { id: "spo", name: "Sport", kind: "applied", text: "Motivation, attention, confidence and performing under pressure." },
  { id: "neu", name: "Neuropsychology", kind: "applied", text: "How brain injury or illness affects thought, emotion and daily life." },
  { id: "hum", name: "Human factors", kind: "applied", text: "Designing tools and places to suit human abilities and limits." },
];

// Each entry in "adds" matches the branch at the same place in "uses".
export const cases = [
  { problem: "A child finds reading hard", uses: ["cog", "dev", "edu", "neu", "cli"], adds: ["How attention and language are being processed.", "What is usual at this stage of development.", "Which classroom methods could help.", "Whether something neurological is involved.", "How the difficulty is affecting the child’s feelings."] },
  { problem: "An employee is burning out", uses: ["org", "hea", "soc", "cou"], adds: ["How the workload and job are designed.", "What long stress does to the body.", "What the climate in the team is like.", "Coping, boundaries and support."] },
  { problem: "A witness keeps changing details", uses: ["cog", "soc", "for"], adds: ["How memory is rebuilt each time.", "How suggestion and pressure to agree change it.", "How to interview fairly, and what it means in court."] },
  { problem: "Few people are getting vaccinated", uses: ["hea", "soc", "cul", "com", "qua"], adds: ["How people judge the risks.", "Who they trust and what others around them do.", "What local beliefs say.", "How the community can take part.", "Whether a programme is actually working."] },
  { problem: "An athlete freezes under pressure", uses: ["cog", "bio", "per", "spo", "cou"], adds: ["Where attention goes in the moment.", "How aroused the body is.", "Lasting traits that play a part.", "What the athlete says to themselves.", "Coping and managing emotion."] },
];

export const views = [
  {
    name: "Mind",
    western: ["Studied through processes such as attention, memory, language and emotion.", "Often linked to what the brain and nervous system are doing.", "Measured indirectly, through tasks, self-report, behaviour or body signals.", "Schools disagree on whether to start from behaviour, information processing, the unconscious, experience or social life."],
    indian: ["Several systems treat the mind as an inner instrument (antahkarana), separate from pure consciousness.", "It takes in, sorts, remembers and responds, while consciousness is what lights up or witnesses all this.", "The distinction matters most in Vedanta and Samkhya-Yoga. Terms differ between schools."],
  },
  {
    name: "Self",
    western: ["Often studied as something built: self-concept, self-esteem, identity, roles and life story.", "Psychodynamic, humanistic and cognitive schools each describe it differently.", "Many current accounts see it as shaped by body, relationships and culture, and still changing."],
    indian: ["Vedanta separates the everyday ego (ahamkara) from Atman, a deeper witnessing self.", "Samkhya-Yoga separates Purusha, pure consciousness, from Prakriti, the changing field that includes mind and ego.", "Buddhist traditions reject any permanent self and see a person as changing processes.", "Jain traditions hold that there is a conscious living self (jiva), with their own account of bondage and freedom."],
  },
  {
    name: "Consciousness",
    western: ["Usually means being aware of yourself and your surroundings.", "Research covers attention, sleep, dreams, altered states and automatic versus deliberate processing.", "Combines what people report with behaviour and brain measures.", "How brain activity relates to experience is still debated."],
    indian: ["Often central to understanding a person, not a side topic.", "Some schools treat it as basic and separate from mental activity; others as a changing stream.", "One well-known Upanishadic account names waking, dreaming, deep sleep and a fourth state (turiya).", "Meditation, yoga and self-observation are used to study experience and to change it."],
  },
];

export const inner = [
  ["Manas", "Takes in what the senses bring, offers options, wavers and wants."],
  ["Buddhi", "Tells things apart, judges and decides."],
  ["Ahamkara", "The “I-maker”, which claims experience as mine."],
  ["Citta", "Memory and stored impressions, or the whole field of mind, depending on the school."],
];

export const overview = [
  ["Main concern", "Explaining behaviour and mental processes scientifically.", "Understanding the person, suffering, self and consciousness, and how they can change."],
  ["Methods", "Experiments, observation, tests, surveys, interviews, neuroscience and statistics.", "Reasoning, study of texts, disciplined introspection, meditation and guided practice. Modern work also uses experiments."],
  ["Typical aim", "Knowledge, prediction, help and well-being.", "Self-knowledge, training the mind, less suffering, ethical growth or liberation."],
  ["Risk if oversimplified", "Shrinking people to numbers or brain mechanisms.", "Treating beliefs as proven facts, or ignoring how schools differ."],
];

export const anxiety = [
  ["What is happening?", "The situation is read as a threat, the body is on alert, attention narrows and thoughts turn to the worst case.", "A restless manas, a strong “I am my marks” identification (ahamkara), buddhi less clear under stress, and old habits stored in citta."],
  ["What could help?", "Planning study, questioning the worst-case thought, facing the fear in steps, sleep, breathing, support and counselling when needed.", "Calming breath and attention, watching thoughts without becoming them, sharpening judgement, steady practice and acting without clinging to the result."],
  ["What to avoid", "Calling the fear silly, or ignoring family and study pressure.", "Calling distress a spiritual failure, or using philosophy in place of mental-health care."],
];

// [claim, is it a fact, why]
export const statements: [string, boolean, string][] = [
  ["Psychology is just common sense.", false, "Common sense often explains things only after they happen, and can give opposite answers. Psychology checks ideas against evidence."],
  ["Many psychologists never do therapy.", true, "They work in research, schools, workplaces, health, law, design and sport."],
  ["Each branch of psychology works on its own.", false, "Real problems have several layers, so branches usually work together."],
  ["Indian psychology is one single Hindu theory.", false, "It covers several traditions, including Buddhist and Jain ones, which disagree with each other."],
  ["Some Indian traditions say there is no permanent self.", true, "Buddhist traditions analyse a person as changing processes."],
  ["Western psychology only studies the physical brain.", false, "It also includes humanistic, psychodynamic, experiential, social and critical approaches."],
  ["Two things happening together proves one causes the other.", false, "Something else may explain both. That is why psychologists test explanations."],
  ["Mind and consciousness are separated in some Indian systems.", true, "The mind is treated as an instrument, and consciousness as what witnesses it."],
];

export const myths = [
  ["Psychology is just common sense.", "Common sense is useful, but it is open to hindsight bias, cultural assumptions, selective memory and contradictory explanations. Psychology needs systematic evidence."],
  ["Psychology means therapy.", "Therapy is one applied area within a wide scientific subject."],
  ["Each branch works on its own.", "Real problems have several levels and usually need branches to work together."],
  ["Western psychology is only materialistic.", "It includes biological, cognitive, behavioural, humanistic, phenomenological, psychodynamic, sociocultural and critical approaches."],
  ["Indian psychology is one Hindu theory.", "It includes several Hindu, Buddhist, Jain and other traditions, with real disagreements."],
  ["Indian psychology is only spirituality.", "It has detailed analyses of thinking, emotion, attention, habit, suffering, self-control and conduct, though many systems also have spiritual aims."],
  ["Atman is the Indian word for personality.", "Where a tradition accepts it, Atman means a deeper principle of self or consciousness, not a personality profile."],
  ["Mind and consciousness are the same.", "Many Western models separate conscious from unconscious processing, and several Indian systems separate the mind from a witnessing consciousness."],
  ["Comparing means proving one side better.", "The aim is to understand the ideas, compare them critically and use them in ways that suit the culture."],
];

export const offers = [
  "Modern scientific psychology brings careful measurement, research that others can repeat, statistics, neuroscience, tested help and public accountability.",
  "Indian traditions bring detailed words for attention, ego, the restless mind, self-observation, consciousness, suffering, ethical growth and contemplative training.",
  "Indian practices can be tested with evidence, without shrinking them to lab variables or accepting every traditional claim.",
  "A culturally aware psychology asks whether borrowed ideas fit local experience, language, family, values and social life.",
];

export const takeaways = [
  "Psychology is the scientific study of mind and behaviour, including emotion, development, relationships, culture, identity and consciousness.",
  "Its goals are to describe, explain, predict and ethically apply what is learned.",
  "Branches are specialised views that work together, not separate islands.",
  "Western psychology broadly stresses evidence and testable models. Indian traditions broadly stress self-knowledge, training the mind, consciousness and transformation.",
  "Neither is a single worldview. The useful comparison is between their questions, assumptions, methods and aims, not “science against spirituality”.",
  "Psychology can use strong evidence and still stay open to local concepts and first-person knowledge.",
];

export const quiz = [
  { q: "Which is the best short definition of psychology?", options: ["The study of mental illness", "The scientific study of mind and behaviour", "Reading what people are thinking"], answer: 1 },
  { q: "A survey finds that students who sleep less report more stress. Which goal is this mainly?", options: ["Describe", "Apply ethically", "Treat"], answer: 0 },
  { q: "Who would most likely study how hiring affects team performance?", options: ["A forensic psychologist", "An industrial and organisational psychologist", "A developmental psychologist"], answer: 1 },
  { q: "Which tradition rejects the idea of a permanent self?", options: ["Vedanta", "Buddhism", "Samkhya-Yoga"], answer: 1 },
  { q: "In the fourfold description of the inner instrument, which part decides?", options: ["Buddhi", "Citta", "Manas"], answer: 0 },
];

export const reading = [
  "American Psychological Association. APA Dictionary of Psychology, “psychology”.",
  "Spielman, R. M., Jenkins, W. J., & Lovett, M. D. (2020). Psychology 2e. OpenStax.",
  "Paranjpe, A. C. (1996). Some basic psychological concepts from the intellectual tradition of India. Psychology and Developing Societies, 8(1).",
  "Paranjpe, A. C. (2011). Indian psychology and the international context. Psychology and Developing Societies, 23(1).",
  "Rao, K. R., & Paranjpe, A. C. (2016). Psychology in the Indian Tradition. Springer.",
  "Rao, K. R., Paranjpe, A. C., & Dalal, A. K. (Eds.) (2008). Handbook of Indian Psychology. Cambridge University Press India.",
  "Indian Psychology Institute. Selected papers and teaching resources on Indian psychology, yoga and consciousness.",
  "Worthy, L. D., Lavigne, T., & Romero, F. (2021). Culture and Psychology. Maricopa Open Digital Press.",
];
