/** The small models behind the Sensation and perception demos. */

/** Area under the standard normal curve up to z (Zelen and Severo approximation). */
export function normal(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const tail = 0.3989423 * Math.exp((-z * z) / 2) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - tail : tail;
}

/**
 * Equal-variance signal detection. Noise alone is centred on 0, signal plus noise on d.
 * The person says "yes" whenever what they sense is above the criterion c.
 */
export function detection(d: number, c: number) {
  const hit = 1 - normal(c - d);
  const falseAlarm = 1 - normal(c);
  return { hit, miss: 1 - hit, falseAlarm, correctRejection: 1 - falseAlarm };
}

/** Weber's law: the change needed is a fixed share of what you start with. */
export const noticeable = (start: number, k: number) => start * k;

/** Fogg's model, drawn with a simple curve: the easier the action, the less motivation it needs. Both run 0 to 1. */
export const actionLine = (ability: number) => Math.min(1, 0.12 / (ability + 0.02));
export const acts = (motivation: number, ability: number, prompted: boolean) => prompted && motivation >= actionLine(ability);
