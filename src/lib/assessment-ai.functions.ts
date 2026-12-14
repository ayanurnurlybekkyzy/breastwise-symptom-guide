import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { suggestSymptoms } from "./assessment-ai.server";
import type { AiAssistantStatus, AiFollowUpResult } from "./assessment/ai-contract";

/**
 * Server-side entry points for the language model. The model only suggests which
 * listed symptoms a description mentions; urgency stays in urgency-rules.ts.
 * The key is read from the server environment and never reaches browser code.
 */
function isConfigured(): boolean {
  return Boolean(process.env["LOVABLE_API_KEY"]);
}

export const getAiAssistantStatus = createServerFn({ method: "GET" }).handler(
  async (): Promise<AiAssistantStatus> => ({ connected: isConfigured() }),
);

export const requestAiFollowUp = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        description: z.string().trim().min(1).max(2000),
        lang: z.enum(["en", "ru", "kk"]),
      })
      .parse(data),
  )
  .handler(async ({ data }): Promise<AiFollowUpResult> => {
    if (!isConfigured()) return { status: "not_configured" };
    return suggestSymptoms(data.description);
  });
