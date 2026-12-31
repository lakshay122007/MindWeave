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

// A wide feathered edge: solid up to 38% of a strip three screens wide, clear after 62%.
const EDGE = "linear-gradient(105deg, #000 38%, #0000 62%)";

/** The new colours glide across from the left behind a soft edge. */
export const glide: Play = () => {
  const mask = { maskImage: EDGE, maskSize: "300% 100%", maskRepeat: "no-repeat" };
  document.documentElement.animate(
    [
      { ...mask, maskPosition: "100% 0" },
      { ...mask, maskPosition: "0% 0" },
    ],
    { duration: 1100, easing: "cubic-bezier(0.45, 0, 0.25, 1)", pseudoElement: layer },
  );
};
