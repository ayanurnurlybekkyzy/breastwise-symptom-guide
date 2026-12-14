import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import type { AiAssistantStatus, AiFollowUpResult } from "./assessment/ai-contract";

/**
 * Server-side entry points for the language model. No model is connected yet, so
 * both report that plainly and nothing is generated or pretended.
 *
 * To connect a model later: call it inside these handlers only, read its key from
 * the server environment inside the handler, and keep the response within
 * AiFollowUpResult. The key must never reach browser code.
 */
export const getAiAssistantStatus = createServerFn({ method: "GET" }).handler(
  async (): Promise<AiAssistantStatus> => ({ connected: false }),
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
  .handler(async (): Promise<AiFollowUpResult> => ({ status: "not_configured" }));
