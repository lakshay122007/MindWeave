/** The small models behind the Learning and memory demos. */

export type Conditioning = { excite: number; inhibit: number; history: number[] };
export const untrained: Conditioning = { excite: 0, inhibit: 0, history: [0] };

/** How strong the conditioned response is, from 0 to 1. */
export const response = (s: Pick<Conditioning, "excite" | "inhibit">) => Math.max(0, s.excite - s.inhibit);

/**
 * One trial, in the spirit of Rescorla and Wagner: learning is fast when the outcome is a surprise.
 * Extinction adds new inhibitory learning and leaves the old association in place,
 * so that some of the response can return after a rest.
 */
export function trial(s: Conditioning, withFood: boolean): Conditioning {
  let { excite, inhibit } = s;
  if (withFood) {
    excite += 0.3 * (1 - excite);
    inhibit *= 0.5;
  } else inhibit += 0.3 * response(s);
  return { excite, inhibit, history: [...s.history, response({ excite, inhibit })].slice(-30) };
}

/** A day’s rest: the newer inhibitory learning fades more than the original one. */
export function rest(s: Conditioning): Conditioning {
  const inhibit = s.inhibit * 0.5;
  return { excite: s.excite, inhibit, history: [...s.history, response({ excite: s.excite, inhibit })].slice(-30) };
}

/** Percentage of items recalled in each part of a list of twelve. */
export function serialPosition(recalled: boolean[]) {
  const share = (from: number) => Math.round((recalled.slice(from, from + 4).filter(Boolean).length / 4) * 100);
  return [share(0), share(4), share(8)];
}
