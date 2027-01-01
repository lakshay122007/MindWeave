import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { classify, partGroups, parts, tours } from "../lib/atlas";
import { fires, PEAK, spikeTimes, THRESHOLD, voltage } from "../lib/neuron";

// The mesh facts live in the JSON header of the .glb file.
const glb = readFileSync("public/models/brain/brain.glb");
const nodes: { extras: Record<string, string> }[] = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)).toString()).nodes;
const meshes = nodes.map(({ extras: e }) => classify({ category: e.bx_cat, region: e.bx_region, label: e.bx_label, side: e.bx_side }));

describe("brain atlas", () => {
  it("has a description for every part a mesh can belong to", () => {
    for (const m of meshes) if (m) for (const key of [m.group, m.area]) if (key) expect(parts[key], key).toBeDefined();
  });
  it("can light up every listed part and every tour step", () => {
    const found = new Set(meshes.flatMap((m) => (m ? [m.group, m.area] : [])));
    for (const key of [...partGroups.flatMap((g) => g[1]), ...tours.flatMap((t) => t.steps.map((s) => s[0]))]) expect(found, key).toContain(key);
  });
});

describe("neuron model", () => {
  it("fires only at or above threshold, and always to the same height", () => {
    expect(fires(39)).toBe(false);
    expect(Math.max(...Array.from({ length: 600 }, (_, i) => voltage(i / 10, 39)))).toBeLessThan(THRESHOLD);
    for (const strength of [40, 100]) expect(voltage(spikeTimes(strength)[0] + 1, strength)).toBeCloseTo(PEAK);
  });
  it("fires more often when the input is stronger", () => {
    expect(spikeTimes(100).length).toBeGreaterThan(spikeTimes(45).length);
  });
});
