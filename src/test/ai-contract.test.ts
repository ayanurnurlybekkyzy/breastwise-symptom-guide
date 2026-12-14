import { describe, expect, it } from "vitest";

import { parseAiTurn } from "@/lib/assessment/ai-contract";

const answers = {
  ageGroup: "30to49",
  symptoms: ["pain", "breastLump"],
  side: "one",
  duration: "weeks",
  fever: "no",
  pregnantOrBreastfeeding: "no",
  familyHistory: "unsure",
};

describe("parseAiTurn", () => {
  it("returns the answers once the model marks them complete", () => {
    const turn = parseAiTurn(JSON.stringify({ reply: "Thank you.", complete: true, answers }));

    expect(turn).toEqual({ reply: "Thank you.", answers: { ...answers, symptoms: ["breastLump", "pain"] } });
  });

  it("keeps only known values, so the model cannot add an urgency level or anything else", () => {
    const turn = parseAiTurn(
      JSON.stringify({
        reply: "Thank you.",
        complete: true,
        urgency: "routine",
        answers: { ...answers, symptoms: ["pain", "urgent", "cancer"], urgency: "routine" },
      }),
    );

    expect(turn?.answers).toEqual({ ...answers, symptoms: ["pain"] });
    expect(turn).not.toHaveProperty("urgency");
  });

  it("gives no answers while a question is still open, even if the model says it is complete", () => {
    const open = { ...answers, ageGroup: null };

    expect(parseAiTurn(JSON.stringify({ reply: "How old are you?", complete: true, answers: open }))).toEqual({
      reply: "How old are you?",
      answers: null,
    });
    expect(parseAiTurn(JSON.stringify({ reply: "And the side?", complete: false, answers }))?.answers).toBeNull();
  });

  it("rejects a reply that is not the expected shape", () => {
    expect(parseAiTurn("You probably have a cyst.")).toBeNull();
    expect(parseAiTurn('{"urgency":"urgent"}')).toBeNull();
  });
});
