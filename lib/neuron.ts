/** A teaching model of one neuron firing. The shapes are simplified, not a biophysical simulation. */

export const REST = -70;
export const THRESHOLD = -55;
export const PEAK = 40;
export const DURATION = 60; // milliseconds shown

/** Stimulus strength runs 0 to 100. It moves the membrane this far towards firing. */
export const push = (strength: number) => strength * 0.375;
export const fires = (strength: number) => REST + push(strength) >= THRESHOLD;

/** Milliseconds between spikes: stronger input, shorter gap, never shorter than the refractory period. */
export const gap = (strength: number) => Math.max(6, 30 - (strength - 40) * 0.4);

export function spikeTimes(strength: number) {
  if (!fires(strength)) return [];
  const times = [];
  for (let t = 8; t < DURATION - 6; t += gap(strength)) times.push(t);
  return times;
}

// [ms after the spike starts, millivolts]
const shape = [[0, THRESHOLD], [1, PEAK], [2.2, -60], [2.8, -78], [5, REST]];

export function voltage(t: number, strength: number) {
  const spikes = spikeTimes(strength);
  if (!spikes.length) {
    // A graded potential: its size follows the input, then it fades.
    const since = t - 7;
    return since < 0 ? REST : REST + push(strength) * Math.min(1, since) * Math.exp(-Math.max(0, since - 1) / 6);
  }
  const start = spikes.findLast((s) => t >= s - 2);
  if (start === undefined) return REST;
  const d = t - start;
  if (d < 0) return REST + (THRESHOLD - REST) * ((d + 2) / 2);
  for (let i = 1; i < shape.length; i++) {
    const [t0, v0] = shape[i - 1];
    const [t1, v1] = shape[i];
    const k = (d - t0) / (t1 - t0);
    // Eased, so the trace curves instead of turning corners.
    if (d <= t1) return v0 + (v1 - v0) * k * k * (3 - 2 * k);
  }
  return REST;
}
