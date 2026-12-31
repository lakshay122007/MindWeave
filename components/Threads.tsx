// A loose weave: threads across and down, passing over and under each other.
const across = (i: number, x: number) => i * 92 + 10 + Math.sin(x / 210 + i * 0.7) * 26;
const down = (j: number, y: number) => j * 104 + 30 + Math.sin(y / 170 + j) * 18;

const path = (from: number, to: number, point: (t: number) => [number, number]) => {
  let d = "";
  for (let t = from; t <= to; t += 20) {
    const [x, y] = point(t);
    d += `${d ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
};

const rows = Array.from({ length: 10 }, (_, i) => path(-20, 1220, (x) => [x, across(i, x)]));
const cols = Array.from({ length: 12 }, (_, j) => path(-20, 820, (y) => [down(j, y), y]));

// Where a downward thread passes over an across thread, draw that short piece again on top.
const overs = cols.flatMap((_, j) =>
  rows.flatMap((_, i) => {
    if ((i + j) % 2) return [];
    let y = across(i, down(j, i * 92));
    y = across(i, down(j, y));
    return [path(y - 20, y + 20, (t) => [down(j, t), t])];
  }),
);

export default function Threads({ svg }: { svg: React.Ref<SVGSVGElement> }) {
  return (
    <svg className="threads" ref={svg} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {[...cols, ...rows].map((d, i) => (
        <path key={i} d={d} />
      ))}
      {overs.map((d, i) => (
        <g key={i}>
          <path className="gap" d={d} />
          <path d={d} />
        </g>
      ))}
    </svg>
  );
}
