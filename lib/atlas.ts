/** What each mesh in the 3D brain belongs to, and what to say about it. */

export type Part = { name: string; does: string; color: string; deep?: boolean };

export const parts: Record<string, Part> = {
  frontal: { name: "Frontal lobe", color: "#d98a3d", does: "Voluntary movement, planning, working memory, holding back impulses, decisions, social behaviour and, in most people, producing language." },
  parietal: { name: "Parietal lobe", color: "#b0526a", does: "Touch and body sense, attention to space, putting information from the senses together, and guiding your actions by what you see." },
  temporal: { name: "Temporal lobe", color: "#4f9c8c", does: "Hearing, understanding language, recognising objects and faces, memory and emotional meaning." },
  occipital: { name: "Occipital lobe", color: "#6d80bd", does: "The main area for seeing: form, colour, depth and motion are worked out here and in connected areas." },
  insula: { name: "Insula", color: "#c4ad45", does: "Lies deep inside the side fold of the brain. Senses signals from inside your body, and takes part in taste, pain and feelings. This model marks it only by the groove that surrounds it." },
  cingulate: { name: "Cingulate cortex", color: "#8a9a55", does: "A band of cortex above the corpus callosum. It takes part in emotion, attention and noticing when something goes wrong." },

  motor: { name: "Primary motor cortex", color: "#f4b860", does: "Sends commands for voluntary movement. Different points along this strip control different parts of the body, mostly on the opposite side." },
  touch: { name: "Primary somatosensory cortex", color: "#d9788f", does: "Receives touch, pressure, pain, temperature and body position, mapped part by part, mostly from the opposite side of the body." },
  visual: { name: "Primary visual cortex", color: "#9db0ea", does: "The first cortical stop for sight, along the calcarine groove. It receives its input through the thalamus." },
  auditory: { name: "Primary auditory cortex", color: "#86d3c1", does: "The first cortical stop for hearing, on the upper surface of the temporal lobe." },
  production: { name: "Broca’s area", color: "#ffd08a", does: "Part of the network for producing speech, usually in the left hemisphere. Language depends on a wider network, not this spot alone." },
  comprehension: { name: "Wernicke’s region", color: "#a8e6d6", does: "A back part of the upper temporal lobe that helps in understanding language, usually on the left. Its exact borders are debated." },

  thalamus: { name: "Thalamus", color: "#e8b84a", deep: true, does: "Relays and filters most sensory and motor signals on their way to and from the cortex, and helps with attention and arousal. Smell is the main sense that does not go through it first." },
  hypothalamus: { name: "Hypothalamus", color: "#e0684a", deep: true, does: "Keeps the body in balance: hunger, thirst, temperature, daily rhythms, sexual behaviour. It controls the pituitary gland and the autonomic system." },
  pituitary: { name: "Pituitary gland", color: "#f08fa8", deep: true, does: "Releases hormones into the blood under the control of the hypothalamus." },
  pineal: { name: "Pineal gland", color: "#d7d06a", deep: true, does: "Releases melatonin, which helps time sleep and waking." },
  hippocampus: { name: "Hippocampus", color: "#6fd19a", deep: true, does: "Needed to form many new memories of facts and events, and to map places. It is not where all memories are stored for good." },
  amygdala: { name: "Amygdala", color: "#e5534f", deep: true, does: "Takes part in emotional learning, spotting threats and other important things, and social behaviour. It is not simply a “fear centre”." },
  basal: { name: "Basal ganglia", color: "#7fa3e0", deep: true, does: "Linked clusters (caudate, putamen, globus pallidus and partners) that help choose movements, build habits and learn from reward." },
  accumbens: { name: "Nucleus accumbens", color: "#b8d46a", deep: true, does: "Part of the reward and motivation circuit: wanting, learning from reward and working towards goals." },
  callosum: { name: "Corpus callosum", color: "#f1ead6", deep: true, does: "The largest bundle of fibres joining the two hemispheres, so each side knows what the other is doing." },
  fibres: { name: "Fornix and other bridges", color: "#d9cfae", deep: true, does: "Smaller fibre bundles that carry signals between deep structures and between the two sides." },
  ventricles: { name: "Ventricles", color: "#62b6d6", deep: true, does: "Fluid-filled spaces. The fluid cushions the brain and helps keep its chemistry steady." },
  other: { name: "Other deep structures", color: "#9aa6a2", deep: true, does: "Smaller structures such as the optic pathway and the habenula." },

  cerebellum: { name: "Cerebellum", color: "#c2a98a", does: "Balance, posture, timing, coordination and learning movements. It compares what you meant to do with what happened and corrects it. It also helps with some thinking and emotion." },
  brainstem: { name: "Brainstem", color: "#a39d93", does: "Midbrain, pons and medulla. Controls breathing, heart and blood pressure, sleep and arousal, and carries the pathways between brain and spinal cord." },

  tracts: { name: "White matter tract", color: "#e4d9a8", does: "A long bundle of myelinated axons connecting regions." },
  vessels: { name: "Blood vessel", color: "#c7483f", does: "Supplies the brain with blood or drains it." },
  nerves: { name: "Cranial nerve", color: "#e8d25a", does: "One of twelve pairs of nerves that leave the brain directly, serving mostly the head and neck." },
};

export const partGroups: [string, string[]][] = [
  ["Outer layer", ["frontal", "parietal", "temporal", "occipital", "insula", "cingulate"]],
  ["Key strips and areas", ["motor", "touch", "visual", "auditory", "production", "comprehension"]],
  ["Deep inside", ["thalamus", "hypothalamus", "pituitary", "pineal", "hippocampus", "amygdala", "basal", "accumbens", "callosum", "fibres", "ventricles"]],
  ["Back and below", ["cerebellum", "brainstem"]],
];

const lobes: Record<string, string> = { "Frontal lobe": "frontal", "Parietal lobe": "parietal", "Temporal lobe": "temporal", "Occipital lobe": "occipital", "Limbic lobe": "cingulate" };

export type Mesh = { category: string; region: string; label: string; side: string };

/** `group` is the lobe or structure a mesh is part of; `area` is a smaller named strip inside it. Null means never drawn. */
export function classify({ category, region, label, side }: Mesh): { group: string; area?: string } | null {
  const is = (re: RegExp) => re.test(label);
  if (label === "White matter of telencephalon" || category === "meninges_dura") return null;
  if (category === "tracts") return { group: "tracts" };
  if (category === "arteries" || category === "veins_sinuses") return { group: "vessels" };
  if (category === "cranial_nerves") return { group: "nerves" };
  if (category === "ventricles") return { group: "ventricles" };
  if (category === "white_matter") return { group: label === "Corpus callosum" ? "callosum" : "fibres" };
  if (category === "cerebellum") return { group: "cerebellum" };
  if (category === "brainstem") return { group: "brainstem" };
  if (label === "Hippocampus") return { group: "hippocampus" };

  if (category === "cortex") {
    let group = lobes[region];
    // The model files the subcentral fold under "Insula", but it is surface cortex above the side fold.
    if (is(/subcentral/i)) group = "frontal";
    else if (is(/circular sulcus of insula/i)) group = "insula";
    else if (is(/^central sulcus/i)) group = "frontal";
    else if (is(/occipital sulcus|parieto-occipital/i) && region === "Telencephalon") group = "occipital";
    else if (is(/collateral|lat fis-post/i)) group = "temporal";
    else group ??= "parietal";
    const area = is(/^precentral gyrus/i)
      ? "motor"
      : is(/^postcentral gyrus/i)
        ? "touch"
        : is(/calcarine/i)
          ? "visual"
          : is(/transverse temporal/i)
            ? "auditory"
            : side === "left" && is(/(opercular|triangular) part of inferior frontal/i)
              ? "production"
              : side === "left" && is(/temporal plane/i)
                ? "comprehension"
                : undefined;
    return { group, area };
  }

  if (category === "deep_grey") {
    if (is(/accumbens/i)) return { group: "accumbens" };
    if (is(/caudate|putamen|pallidus|subthalamic|substantia/i)) return { group: "basal" };
    if (is(/basolateral|central nucleus|corticomedial|^lateral nucleus/i)) return { group: "amygdala" };
    return { group: "other" };
  }

  if (is(/hypothalam|mamillary/i)) return { group: "hypothalamus" };
  if (is(/hypophysis/i)) return { group: "pituitary" };
  if (is(/pineal/i)) return { group: "pineal" };
  if (is(/thalam|geniculate|pulvinar|mediodorsal|ventral (anterior|latero)|intralaminar/i) && !is(/stria/i)) return { group: "thalamus" };
  return { group: "other" };
}

/** Guided walks through the atlas. Each step lights up one part. */
export const tours: { id: string; name: string; steps: [string, string][] }[] = [
  {
    id: "fright",
    name: "A sudden fright",
    steps: [
      ["thalamus", "A dark shape moves beside you. The thalamus passes the sight onwards."],
      ["amygdala", "The amygdala helps flag it as a possible threat, even while the cortex is still working it out."],
      ["hypothalamus", "The hypothalamus sets off the body’s alarm, through the sympathetic system and through hormones."],
      ["pituitary", "The pituitary releases ACTH, which travels in the blood to the adrenal glands above the kidneys."],
      ["frontal", "The frontal lobe weighs the situation: it is only a coat on a hook. The alarm can settle."],
    ],
  },
  {
    id: "catch",
    name: "Catching a ball",
    steps: [
      ["visual", "Light from the ball reaches the primary visual cortex through the thalamus."],
      ["parietal", "The parietal lobe works out where the ball is and where your hand needs to be."],
      ["basal", "Loops through the basal ganglia help select the movement and hold back others."],
      ["motor", "The primary motor cortex sends the command down to the muscles of the opposite arm."],
      ["cerebellum", "The cerebellum compares the movement with what was planned and fine-tunes it."],
      ["touch", "The ball lands. Touch signals reach the somatosensory cortex."],
    ],
  },
  {
    id: "question",
    name: "Answering a question",
    steps: [
      ["auditory", "Your friend speaks. The sound reaches the primary auditory cortex."],
      ["comprehension", "Areas towards the back of the left temporal lobe help turn the sounds into meaning."],
      ["frontal", "Frontal networks hold the question in mind and choose what to say."],
      ["production", "Broca’s area helps build the sentence."],
      ["motor", "The motor cortex moves your lips, tongue and breath."],
    ],
  },
  {
    id: "remember",
    name: "Remembering today",
    steps: [
      ["temporal", "What you see and hear is processed across the cortex, including the temporal lobes."],
      ["hippocampus", "The hippocampus helps bind the pieces into a new memory of an event."],
      ["amygdala", "If the moment is emotional, the amygdala can make it stick more strongly."],
      ["frontal", "Later, frontal networks help you search for the memory and check it."],
    ],
  },
];
