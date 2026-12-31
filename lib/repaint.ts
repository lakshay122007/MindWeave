// Animated colour changes, using the View Transitions API. Browsers without it switch at once.
export type Point = { x: number; y: number };
type Play = () => void;

const layer = "::view-transition-new(root)";

export function repaint(change: () => void, play: Play) {
  if (typeof document.startViewTransition !== "function" || matchMedia("(prefers-reduced-motion: reduce)").matches) return change();
  document.startViewTransition(change).ready.then(play, () => {});
}

/** The new colours grow as a circle from the button that was pressed. */
export const spread =
  ({ x, y }: Point): Play =>
  () => {
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
      { duration: 850, easing: "cubic-bezier(0.65, 0, 0.25, 1)", pseudoElement: layer },
    );
  };

const STRIPS = 9;

/** One outline holding every strip; strips come from the left and right in turn. */
function strips(width: (i: number) => number) {
  const points: string[] = [];
  for (let i = 0; i < STRIPS; i++) {
    const top = `${(100 * i) / STRIPS}%`;
    const bottom = `${(100 * (i + 1)) / STRIPS}%`;
    const from = i % 2 ? 100 : 0;
    const to = i % 2 ? 100 - width(i) : width(i);
    points.push(`${from}% ${top}`, `${to}% ${top}`, `${to}% ${bottom}`, `${from}% ${bottom}`);
  }
  return `polygon(${points.join(",")})`;
}

/** The new colours weave in as threads from both sides. */
export const weave: Play = () => {
  document.documentElement.animate(
    { clipPath: [strips(() => 0), strips((i) => 30 + ((i * 37) % 55)), strips(() => 100)] },
    { duration: 950, easing: "cubic-bezier(0.7, 0, 0.3, 1)", pseudoElement: layer },
  );
};
