// Brain and nervous system. Written in our own words from the course notes this page is based on.

export const neuronParts = [
  ["Dendrites", "Branches that receive signals from other cells and pass small electrical changes towards the cell body."],
  ["Cell body (soma)", "Holds the nucleus, keeps the cell alive and adds up the incoming signals."],
  ["Axon hillock", "The trigger zone. If the added-up input reaches threshold here, an action potential starts."],
  ["Axon", "The long fibre that carries the action potential away from the cell body."],
  ["Myelin sheath", "A fatty, insulating cover around many axons. It makes signals travel faster and more efficiently."],
  ["Nodes of Ranvier", "Small gaps in the myelin where the signal is renewed."],
  ["Axon terminals", "The ends that release neurotransmitters onto other neurons, muscles or glands."],
];

export const neuronTypes = [
  ["Sensory (afferent) neurons", "Carry information from the senses towards the brain and spinal cord."],
  ["Motor (efferent) neurons", "Carry commands from the brain and spinal cord to muscles and glands."],
  ["Interneurons", "Connect neurons inside the brain and spinal cord. Their vast networks support perception, thought, memory and action."],
];

export const glia = [
  ["Astrocytes", "Brain and spinal cord", "Feed and support neurons, control ions and neurotransmitters, help the blood–brain barrier and synapses."],
  ["Oligodendrocytes", "Brain and spinal cord", "Make myelin around parts of several axons."],
  ["Microglia", "Brain and spinal cord", "Immune defence: watch for trouble, clear damaged material, take part in inflammation."],
  ["Schwann cells", "Nerves in the body", "Make myelin around those nerves and help some of them regrow after injury."],
];

export const synapseSteps = [
  ["A signal arrives", "An action potential reaches the end of the sending (presynaptic) neuron."],
  ["Calcium enters", "The change in voltage opens calcium channels and calcium flows into the terminal."],
  ["Vesicles fuse", "Calcium makes small sacs full of neurotransmitter join the terminal’s membrane."],
  ["Release", "The neurotransmitter spills into the gap, the synaptic cleft. This is called exocytosis."],
  ["Binding", "It drifts across and binds to receptors on the receiving (postsynaptic) cell."],
  ["The receiving cell changes", "Receptors change that cell’s activity, quickly through ion channels or slowly through chemical pathways inside it."],
  ["The signal stops", "The neurotransmitter is taken back (reuptake), broken down by enzymes, or drifts away."],
];

export const receptors = [
  ["How it works", "Opens or closes an ion channel directly", "Acts through G proteins and messengers inside the cell"],
  ["Starts", "Fast", "Slower"],
  ["Lasts", "Briefly", "Often longer"],
  ["Used for", "Quick signalling", "Adjusting how the cell behaves"],
];

export const messengers = [
  ["Acetylcholine", "Moves muscles; autonomic functions; attention, learning and memory.", "Where nerve meets muscle it makes the muscle contract. In the brain it supports attention and memory."],
  ["Dopamine", "Movement, learning from reward, motivation, noticing what matters, thinking.", "Its pathways do different jobs. It is involved in movement disorders and in parts of psychosis and addiction, but it is not just a “pleasure chemical”."],
  ["Serotonin", "Mood, sleep and waking, appetite, pain.", "Its neurons reach widely. The effect depends strongly on the receptor and the circuit."],
  ["Norepinephrine", "Arousal, alertness, attention, stress, autonomic control.", "Also called noradrenaline. It works both in the brain and in the sympathetic system of the body."],
  ["Glutamate", "The main excitatory messenger; learning and memory.", "Acts on several receptors, such as NMDA and AMPA. Too much activity can damage cells."],
  ["GABA", "The main inhibitory messenger in the adult brain.", "Keeps activity from running away; plays a part in sleep, anxiety and movement control."],
  ["Glycine", "Inhibition, mainly in spinal cord and brainstem.", "Also helps NMDA receptors work."],
  ["Endorphins", "Pain relief, stress, reward.", "The body’s own opioids: they act on opioid receptors."],
  ["Substance P", "Carries pain signals; inflammation from nerves.", "Active in pain pathways both inside and outside the brain."],
];

export const divisions = [
  ["Central", "Brain", "Bringing information together, control, perception, thought, emotion, motivation and movement."],
  ["Central", "Spinal cord", "Link between brain and body; organises spinal reflexes."],
  ["Peripheral", "Somatic", "Sensation from the body and control of skeletal muscles."],
  ["Peripheral", "Autonomic: sympathetic", "Gets the body’s resources ready for activity, challenge and threat."],
  ["Peripheral", "Autonomic: parasympathetic", "Supports rest, repair, digestion and saving energy."],
  ["Peripheral", "Enteric", "A network in the gut wall that runs digestion and talks with the brain."],
];

export const reflex = [
  ["Receptor", "Your finger touches a hot pan. Receptors in the skin detect the heat."],
  ["Sensory neuron", "A sensory neuron carries the signal into the spinal cord through a dorsal (back) root."],
  ["Spinal cord", "Interneurons in the cord pass it on, and also send word up to the brain."],
  ["Motor neuron", "A motor neuron carries the command out through a ventral (front) root."],
  ["Effector", "The arm muscle contracts and the hand pulls away. You often feel the pain just after."],
];

export const autonomic = [
  ["Role", "Mobilise and use energy: “fight or flight”", "Recover and save energy: “rest and digest”"],
  ["Nerves leave from", "Chest and lower-back parts of the spinal cord", "Brainstem and the lowest part of the spinal cord"],
  ["Heart", "Beats faster and harder", "Slows at rest"],
  ["Airways", "Widen", "Narrow"],
  ["Pupils", "Widen", "Narrow"],
  ["Digestion", "Turned down", "Supported"],
  ["Blood and energy", "Blood is redirected and stored energy released", "Energy is conserved"],
];

export const compare = [
  ["Route", "Electrical signals and synapses", "Bloodstream"],
  ["Typical speed", "Milliseconds", "Seconds to minutes, or longer"],
  ["Lasts", "Briefly", "Longer"],
  ["Reaches", "Very specific targets", "Any cell with the right receptor"],
];

export const glands = [
  { id: "hypothalamus", name: "Hypothalamus", x: 100, y: 44, hormones: "Releasing hormones such as CRH; also makes oxytocin and vasopressin", does: "The main link between the nervous and hormone systems. It controls the pituitary." },
  { id: "pineal", name: "Pineal gland", x: 100, y: 28, hormones: "Melatonin", does: "Helps set daily sleep and wake rhythms." },
  { id: "pituitary", name: "Pituitary gland", x: 106, y: 56, hormones: "Growth hormone, ACTH, TSH, gonadotropins, prolactin; releases oxytocin and vasopressin", does: "Growth, stress, thyroid, reproduction, milk and water balance. Often called the “master gland”, but it is itself controlled by the hypothalamus and by feedback." },
  { id: "thyroid", name: "Thyroid gland", x: 100, y: 100, hormones: "Thyroxine (T4), triiodothyronine (T3)", does: "Sets the pace of metabolism; growth, development, energy and thinking." },
  { id: "cortex", name: "Adrenal cortex", x: 82, y: 198, hormones: "Cortisol, aldosterone, adrenal androgens", does: "The outer part of the adrenal gland. Adapting to stress, metabolism, salt and water balance." },
  { id: "medulla", name: "Adrenal medulla", x: 118, y: 198, hormones: "Epinephrine (adrenaline), norepinephrine", does: "The inner part. Fast sympathetic response: heart and energy." },
  { id: "pancreas", name: "Pancreas", x: 104, y: 214, hormones: "Insulin, glucagon", does: "Controls blood sugar and energy supply." },
  { id: "ovaries", name: "Ovaries", x: 84, y: 266, hormones: "Estrogens, progesterone", does: "Reproduction and sexual development, with effects on the brain and body." },
  { id: "testes", name: "Testes", x: 100, y: 298, hormones: "Testosterone and other androgens", does: "Reproduction and sexual development, with effects on the brain and body." },
];

export const methods = [
  ["Lesion studies", "Link damage to changes in behaviour.", "Natural damage is rarely neat, and the brain reorganises."],
  ["EEG and ERP", "Record electrical activity at the scalp, timed to milliseconds.", "Poor at showing where it comes from."],
  ["Structural MRI", "Detailed pictures of anatomy.", "Does not show activity."],
  ["fMRI", "Tracks changes in blood oxygen linked to activity.", "Indirect, and does not by itself prove cause."],
  ["PET", "Uses radioactive tracers to study metabolism and receptors.", "Slow in time and involves radiation."],
  ["TMS", "Briefly changes activity in the cortex to test cause.", "Cannot directly reach deep structures."],
];

export const distinctions = [
  ["Neuron and nerve", "A neuron is one cell. A nerve is a bundle of axons outside the brain and spinal cord."],
  ["Gray and white matter", "Gray matter holds cell bodies, dendrites and synapses; white matter holds many myelinated axons."],
  ["Afferent and efferent", "Afferent goes towards the brain and spinal cord; efferent goes away from them."],
  ["CNS and PNS", "Central: brain and spinal cord. Peripheral: everything neural outside them."],
  ["Somatic and autonomic", "Somatic: body sense and skeletal muscles. Autonomic: organs and glands."],
  ["Neurotransmitter and hormone", "Neurons release neurotransmitters, usually at synapses; glands release hormones into the blood."],
  ["Action potential and synaptic transmission", "An electrical signal inside a neuron; chemical communication between cells."],
  ["Localisation and networks", "Some structures have special jobs, but most abilities come from networks working together."],
];

export const terms = [
  ["Action potential", "A brief all-or-none electrical signal renewed along an axon."],
  ["Afferent", "Carrying information towards the brain and spinal cord."],
  ["Agonist", "A substance that increases or copies a neurotransmitter’s effect."],
  ["Amygdala", "Clusters of nuclei involved in emotional learning and threat."],
  ["Antagonist", "A substance that blocks or reduces a neurotransmitter’s effect."],
  ["Autonomic nervous system", "Controls organs, glands and internal functions."],
  ["Axon", "Fibre that carries action potentials away from the cell body."],
  ["Basal ganglia", "Deep nuclei involved in movement, habits and learning from reward."],
  ["Cerebellum", "Coordination, balance, timing and motor learning."],
  ["Central nervous system", "Brain and spinal cord."],
  ["Cerebral cortex", "The folded outer layer of the brain’s two hemispheres."],
  ["Corpus callosum", "The main fibre bridge between the hemispheres."],
  ["Dendrite", "Branch that receives signals."],
  ["Efferent", "Carrying signals away from the brain and spinal cord."],
  ["Endocrine system", "Body-wide signalling by hormones in the blood."],
  ["Glial cell", "Non-neuron cell that supports, protects or insulates."],
  ["Homeostasis", "Keeping conditions inside the body within a healthy range."],
  ["Hormone", "Chemical messenger carried by the blood to cells with matching receptors."],
  ["Hypothalamus", "Keeps the body in balance and controls hormones."],
  ["Hippocampus", "Needed to form many new memories of facts and events."],
  ["Ionotropic receptor", "Receptor joined to an ion channel; fast."],
  ["Metabotropic receptor", "Receptor acting through signals inside the cell; slower."],
  ["Myelin", "Insulation around many axons that speeds signals."],
  ["Neural plasticity", "The nervous system’s ability to change with experience or injury."],
  ["Neuron", "Cell that receives, processes and sends information."],
  ["Neurotransmitter", "Chemical released by a neuron to affect another cell."],
  ["Parasympathetic division", "Rest, digestion and saving energy."],
  ["Peripheral nervous system", "Nerves and ganglia outside the brain and spinal cord."],
  ["Receptor", "Protein that binds a messenger and starts an effect in the cell."],
  ["Reflex", "A fast, largely automatic response through a neural circuit."],
  ["Resting membrane potential", "The voltage across a neuron’s membrane when it is not firing."],
  ["Synapse", "The junction where a neuron influences another cell."],
  ["Sympathetic division", "Gets the body ready for activity and challenge."],
  ["Thalamus", "Relay and filter for sensory and motor signals."],
];

export const quiz = [
  { q: "A much stronger stimulus reaches a neuron. What changes?", options: ["Each action potential gets taller", "Action potentials come more often", "The resting potential disappears"], answer: 1 },
  { q: "Which cells make myelin around axons in the brain?", options: ["Oligodendrocytes", "Schwann cells", "Microglia"], answer: 0 },
  { q: "Someone can recall their childhood but cannot form new memories of events. Which structure is a likely place to look?", options: ["Cerebellum", "Hippocampus", "Occipital lobe"], answer: 1 },
  { q: "A drug blocks a receptor so the neurotransmitter cannot activate it. It is an…", options: ["Agonist", "Antagonist", "Enzyme"], answer: 1 },
  { q: "Your heart races and your pupils widen before an exam. Which division is most active?", options: ["Sympathetic", "Parasympathetic", "Somatic"], answer: 0 },
  { q: "Which is true of the two hemispheres?", options: ["Logical people use only the left", "Some functions lean to one side, but both work together", "They do not communicate"], answer: 1 },
];

export const reading = [
  "Bear, M. F., Connors, B. W., & Paradiso, M. A. (2016). Neuroscience: Exploring the brain (4th ed.). Wolters Kluwer.",
  "Carlson, N. R., & Birkett, M. A. (2021). Physiology of behavior (13th ed.). Pearson.",
  "Kalat, J. W. (2019). Biological psychology (13th ed.). Cengage Learning.",
  "Kandel, E. R., Koester, J. D., Mack, S. H., & Siegelbaum, S. A. (Eds.). (2021). Principles of neural science (6th ed.). McGraw Hill.",
  "OpenStax. (2020). Psychology 2e. OpenStax, Rice University.",
  "Pinel, J. P. J., & Barnes, S. J. (2021). Biopsychology (11th ed.). Pearson.",
  "Purves, D., et al. (2018). Neuroscience (6th ed.). Oxford University Press.",
];
