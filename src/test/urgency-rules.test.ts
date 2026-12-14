import { describe, expect, it } from "vitest";

import { buildReport } from "@/lib/assessment/report";
import { SOURCES } from "@/lib/assessment/sources";
import type { Answers } from "@/lib/assessment/types";
import { RULES_CLINICALLY_REVIEWED, URGENCY_RULES } from "@/lib/assessment/urgency-rules";

const base: Answers = {
  ageGroup: "30to49",
  symptoms: [],
  side: "one",
  duration: "weeks",
  fever: "no",
  pregnantOrBreastfeeding: "no",
  familyHistory: "no",
};

describe("urgency rules", () => {
  it("uses only the three levels: routine, prompt and urgent", () => {
    const levels = new Set(["routine", ...URGENCY_RULES.map((rule) => rule.level)]);
    expect([...levels].sort()).toEqual(["prompt", "routine", "urgent"]);
  });

  it("backs every rule with at least one listed medical source", () => {
    for (const rule of URGENCY_RULES) {
      expect(rule.sources.length).toBeGreaterThan(0);
      for (const id of rule.sources) expect(SOURCES[id]).toBeDefined();
    }
  });

  it("stays marked as not clinically reviewed", () => {
    expect(RULES_CLINICALLY_REVIEWED).toBe(false);
  });

  it("gives routine with no signs when nothing listed is reported, and still cites sources", () => {
    const report = buildReport("x", base);
    expect(report.urgency).toBe("routine");
    expect(report.signs).toEqual([]);
    expect(report.sources.length).toBeGreaterThan(0);
  });

  it("gives urgent for a breast lump at 30 or over (NICE NG12)", () => {
    const report = buildReport("x", { ...base, symptoms: ["breastLump"] });
    expect(report.urgency).toBe("urgent");
    expect(report.sources).toContain("nice-ng12");
  });

  it("gives prompt for a breast lump under 30 (NICE NG12, NHS)", () => {
    const report = buildReport("x", { ...base, ageGroup: "under30", symptoms: ["breastLump"] });
    expect(report.urgency).toBe("prompt");
  });

  it("gives urgent for a one-sided nipple change at 50 or over, prompt when younger", () => {
    const older = buildReport("x", { ...base, ageGroup: "50plus", symptoms: ["nippleChange"] });
    const younger = buildReport("x", { ...base, symptoms: ["nippleChange"] });
    expect(older.urgency).toBe("urgent");
    expect(younger.urgency).toBe("prompt");
  });

  it("gives urgent for breast pain with a high temperature (NHS)", () => {
    const report = buildReport("x", { ...base, symptoms: ["pain"], fever: "yes" });
    expect(report.urgency).toBe("urgent");
  });

  it("gives urgent for a hot, swollen area of the breast (NHS)", () => {
    const report = buildReport("x", { ...base, symptoms: ["hotSwollen"] });
    expect(report.urgency).toBe("urgent");
  });

  it("takes the highest level when several rules match", () => {
    const report = buildReport("x", { ...base, symptoms: ["skinChange", "breastLump"] });
    expect(report.signs).toEqual(expect.arrayContaining(["skinChange", "lumpAge30"]));
    expect(report.urgency).toBe("urgent");
  });
});
