import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { replyToConversation } from "./assessment-ai.server";
import {
  MAX_MESSAGE_LENGTH,
  MAX_MESSAGES,
  type AiAssistantStatus,
  type AiFollowUpResult,
} from "./assessment/ai-contract";

/**
 * Server-side entry points for the language model. The model holds the conversation
 * and records the answers; urgency stays in urgency-rules.ts.
 * The key is read from the server environment and never reaches browser code.
 */
function isConfigured(): boolean {
  return Boolean(process.env["LOVABLE_API_KEY"]);
}

export const getAiAssistantStatus = createServerFn({ method: "GET" }).handler(
  async (): Promise<AiAssistantStatus> => ({ connected: isConfigured() }),
);

const conversation = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        // The model's own messages can run longer than what a person may type.
        content: z.string().trim().min(1).max(MAX_MESSAGE_LENGTH * 3),
      }),
    )
    .min(1)
    .max(MAX_MESSAGES)
    .refine((list) => list.at(-1)?.role === "user"),
  lang: z.enum(["en", "ru", "kk"]),
});

export const sendAssessmentMessage = createServerFn({ method: "POST" })
  .inputValidator((data) => conversation.parse(data))
  .handler(async ({ data }): Promise<AiFollowUpResult> => {
    if (!isConfigured()) return { status: "not_configured" };
    return replyToConversation(data.messages, data.lang);
  });
