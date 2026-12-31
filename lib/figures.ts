// Thread drawings for the course page. Each figure is a list of strokes in a 400 by 400 box.
export type Figure = "mind" | "brain" | "eye" | "memory" | "people";
type Thread = { d: string; tone: 0 | 1 | 2 };

const n = (v: number) => v.toFixed(1);
const line = (a: number[], b: number[]) => `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`;
const onCircle = (turn: number, r: number, cx = 200, cy = 200) => [cx + r * Math.cos(turn * 2 * Math.PI), cy + r * Math.sin(turn * 2 * Math.PI)];
const many = (count: number, make: (i: number) => Thread) => Array.from({ length: count }, (_, i) => make(i));

// Straight chords joining point i to point 2i make a heart-like curve.
const mind = many(150, (i) => ({ d: line(onCircle(i / 150 + 0.5, 180), onCircle((2 * i) / 150 + 0.5, 180)), tone: i % 10 === 0 ? 1 : 0 }) as Thread);

const brainParts = [
  "M95 245C45 235 30 160 85 135C80 80 150 50 195 82C235 45 315 65 320 120C375 130 385 215 325 240C320 290 250 300 225 270C190 300 110 295 95 245Z",
  "M110 180C150 140 170 215 215 170C235 125 290 135 280 185",
  "M140 240C170 210 230 250 270 220",
  "M195 82C185 120 215 135 215 170",
  "M245 285C250 320 262 335 262 362",
];
// The same outlines stitched several times, each slightly off, look like wound yarn.
const brain: Thread[] = [-6, -3, 0, 3, 6].flatMap((o, k) =>
  brainParts.map((d) => ({ d: d.replace(/(\d+) (\d+)/g, (_, x, y) => `${n(+x + o)} ${n(+y + Math.sin(k * 2 + +x / 40) * 6)}`), tone: (k === 2 ? 1 : 0) as 0 | 1 })),
);

const lid = (t: number, bend: number) => [20 + 360 * t, 200 + bend * 4 * t * (1 - t)];
const eye: Thread[] = [
  ...many(45, (i) => ({ d: line(lid(i / 44, -110), lid(Math.min(1, i / 44 + 0.22), -52)), tone: 0 })),
  ...many(45, (i) => ({ d: line(lid(i / 44, 110), lid(Math.max(0, i / 44 - 0.22), 52)), tone: 0 })),
  ...many(48, (i) => ({ d: line(onCircle(i / 48, 66), onCircle(i / 48 + 0.37, 66)), tone: 1 })),
  ...many(14, (i) => ({ d: line(onCircle(i / 14, 17), onCircle(i / 14 + 0.43, 17)), tone: 2 })),
];

// Squares inside squares, each turned a little: the inner ones get hard to tell apart.
const memory = many(34, (i) => {
  const r = 190 * Math.pow(0.925, i);
  const corners = [0, 1, 2, 3].map((k) => onCircle(k / 4 + i * 0.022, r).map(n).join(" "));
  return { d: `M${corners.join("L")}Z`, tone: i % 8 === 0 ? 1 : i % 8 === 4 ? 2 : 0 } as Thread;
});

const persons = [[200, 195], [80, 85], [325, 75], [345, 285], [190, 345], [55, 265]];
const bond = (a: number[], b: number[], bend: number) =>
  `M${a[0]} ${a[1]}Q${n((a[0] + b[0]) / 2 + (b[1] - a[1]) * bend)} ${n((a[1] + b[1]) / 2 - (b[0] - a[0]) * bend)} ${b[0]} ${b[1]}`;
const people: Thread[] = [
  ...persons.slice(1).flatMap((p) => [-0.2, -0.07, 0.07, 0.2].map((bend) => ({ d: bond(persons[0], p, bend), tone: 0 as const }))),
  ...persons.slice(1).map((p, i) => ({ d: bond(p, persons[((i + 1) % 5) + 1], 0.12), tone: 2 as const })),
  ...persons.flatMap(([x, y], i) => [8, 16, i ? 24 : 34].map((r) => ({ d: `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`, tone: 1 as const }))),
];

export const figures: Record<Figure, Thread[]> = { mind, brain, eye, memory, people };
