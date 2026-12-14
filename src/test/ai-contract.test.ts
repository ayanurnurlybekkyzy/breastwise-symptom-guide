import { describe, expect, it } from "vitest";

import { parseSuggestedSymptoms } from "@/lib/assessment/ai-contract";

describe("parseSuggestedSymptoms", () => {
  it("keeps only known symptom ids, so the model cannot add an urgency level or anything else", () => {
    expect(parseSuggestedSymptoms('{"symptoms":["pain","urgent","breastLump","cancer"]}')).toEqual([
      "breastLump",
      "pain",
    ]);
  });

  it("returns an empty list when the model found nothing", () => {
    expect(parseSuggestedSymptoms('{"symptoms":[]}')).toEqual([]);
  });

  it("rejects a reply that is not the expected shape", () => {
    expect(parseSuggestedSymptoms("You probably have a cyst.")).toBeNull();
    expect(parseSuggestedSymptoms('{"urgency":"urgent"}')).toBeNull();
  });
});
