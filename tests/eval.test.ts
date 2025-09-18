import { describe, it, expect } from "vitest";
import { evaluateFlag } from "../src/lib/eval";

const snapshot = {
  version: "test",
  projectId: "p1",
  flags: {
    featureX: {
      key: "featureX",
      type: "BOOLEAN",
      enabled: true,
      variations: [true, false],
      defaultVar: 1,
      rules: [
        { name: "US", conditions: [{ attr: "country", op: "eq", value: "US" }], serve: 0 }
      ]
    }
  }
} as const;

describe("evaluateFlag", () => {
  it("serves true for US, default false otherwise", () => {
    const us = evaluateFlag(snapshot as any, "featureX", "u1", { country: "US" });
    expect(us?.value).toBe(true);

    const fr = evaluateFlag(snapshot as any, "featureX", "u1", { country: "FR" });
    expect(fr?.value).toBe(false);
  });
});
