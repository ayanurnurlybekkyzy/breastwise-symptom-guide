/**
 * Contract for the future language-model connection.
 *
 * The model's only job is to read a free-text description and suggest which
 * structured answers it mentions, so the follow-up questions can be pre-filled for
 * the user to confirm. It never produces an urgency level, a diagnosis or
 * reassurance: those stay in urgency-rules.ts.
 */
import type { SymptomId } from "./types";

export interface AiAssistantStatus {
  /** False until a model is connected on the server. The interface must say so honestly. */
  connected: boolean;
}

export type AiFollowUpResult =
  | { status: "not_configured" }
  | { status: "ok"; suggestedSymptoms: SymptomId[] };
