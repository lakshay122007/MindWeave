import { describe, expect, it } from "vitest";
import { response, rest, serialPosition, trial, untrained, type Conditioning } from "../lib/memory";
import { acts, detection, noticeable } from "../lib/perception";

const run = (s: Conditioning, food: boolean, times: number) => {
  for (let i = 0; i < times; i++) s = trial(s, food);
  return s;
};

describe("perception models", () => {
  it("raises hits and lowers false alarms as sensitivity grows", () => {
    const weak = detection(0.5, 0.25);
    const strong = detection(2.5, 1.25);
    expect(strong.hit).toBeGreaterThan(weak.hit);
    expect(strong.falseAlarm).toBeLessThan(weak.falseAlarm);
    expect(detection(0, 0).hit).toBeCloseTo(0.5, 3);
    expect(detection(1.5, 0).falseAlarm).toBeCloseTo(0.5, 3);
  });
  it("keeps Weber's change proportional", () => expect(noticeable(1000, 0.02)).toBe(20));
  it("needs a prompt, and enough motivation and ability", () => {
    expect(acts(1, 1, false)).toBe(false);
    expect(acts(0.6, 0.8, true)).toBe(true);
    expect(acts(0.1, 0.1, true)).toBe(false);
  });
});

describe("memory models", () => {
  it("learns, extinguishes, then partly recovers", () => {
    const learned = run(untrained, true, 8);
    const out = run(learned, false, 12);
    expect(response(learned)).toBeGreaterThan(0.9);
    expect(response(out)).toBeLessThan(0.05);
    expect(response(rest(out))).toBeGreaterThan(0.3);
    expect(response(rest(out))).toBeLessThan(response(learned));
  });
  it("scores a list by thirds", () => {
    expect(serialPosition([true, true, true, true, false, false, false, false, true, true, false, false])).toEqual([100, 0, 50]);
  });
});
