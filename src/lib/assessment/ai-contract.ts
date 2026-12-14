/**
 * Contract for the language-model connection.
 *
 * The model's only job is to read a free-text description and suggest which
 * structured answers it mentions, so the follow-up questions can be pre-filled for
 * the user to confirm. It never produces an urgency level, a diagnosis or
 * reassurance: those stay in urgency-rules.ts.
 */
import { SYMPTOMS, type SymptomId } from "./types";

export interface AiAssistantStatus {
  /** True only when the server can reach a model. The interface must say so honestly. */
  connected: boolean;
}

export type AiFollowUpResult =
  | { status: "not_configured" }
  /** The model was called but gave no usable answer; the user fills the form unaided. */
  | { status: "unavailable" }
  | { status: "ok"; suggestedSymptoms: SymptomId[] };

/**
 * Reads the model's JSON reply. Only known symptom ids survive, in the fixed
 * SYMPTOMS order; anything else the model wrote is dropped. Returns null when the
 * reply is not the expected shape.
 */
export function parseSuggestedSymptoms(raw: string): SymptomId[] | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (parsed === null || typeof parsed !== "object") return null;
  const list = (parsed as Record<string, unknown>)["symptoms"];
  if (!Array.isArray(list)) return null;
  return SYMPTOMS.filter((id) => list.includes(id));
}
