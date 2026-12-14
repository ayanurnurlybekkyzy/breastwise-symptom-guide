/**
 * Contract for the language-model connection.
 *
 * The model holds the conversation and records what the user said as a fixed set
 * of structured answers. It never produces an urgency level: the level comes from
 * urgency-rules.ts, applied to the answers that survive parseAiTurn.
 */
import {
  AGE_GROUPS,
  DURATIONS,
  SIDES,
  SYMPTOMS,
  YES_NO,
  YES_NO_UNSURE,
  type Answers,
} from "./types";

export interface AiAssistantStatus {
  /** True only when the server can reach a model. The interface must say so honestly. */
  connected: boolean;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

/** Longest conversation sent to the model, counting both sides. */
export const MAX_MESSAGES = 40;
export const MAX_MESSAGE_LENGTH = 2000;

export interface AiTurn {
  reply: string;
  /** Set only once every answer is known and valid; otherwise the conversation continues. */
  answers: Answers | null;
}

export type AiFollowUpResult =
  | { status: "not_configured" }
  /** The model was called but gave no usable reply. */
  | { status: "unavailable" }
  | ({ status: "ok" } & AiTurn);

function oneOf<T extends string>(options: readonly T[], value: unknown): T | null {
  return options.find((option) => option === value) ?? null;
}

/**
 * Reads the model's JSON reply. Only the known answer values survive, so the model
 * cannot add an urgency level or any other field. Answers are returned only when the
 * model marked them complete and every one of them is a known value. Returns null
 * when the reply is not the expected shape.
 */
export function parseAiTurn(raw: string): AiTurn | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (parsed === null || typeof parsed !== "object") return null;
  const turn = parsed as Record<string, unknown>;

  const reply = typeof turn["reply"] === "string" ? turn["reply"].trim() : "";
  if (!reply) return null;

  const given = turn["answers"];
  if (turn["complete"] !== true || given === null || typeof given !== "object") {
    return { reply, answers: null };
  }
  const a = given as Record<string, unknown>;
  const list = a["symptoms"];

  const ageGroup = oneOf(AGE_GROUPS, a["ageGroup"]);
  const side = oneOf(SIDES, a["side"]);
  const duration = oneOf(DURATIONS, a["duration"]);
  const fever = oneOf(YES_NO, a["fever"]);
  const pregnantOrBreastfeeding = oneOf(YES_NO_UNSURE, a["pregnantOrBreastfeeding"]);
  const familyHistory = oneOf(YES_NO_UNSURE, a["familyHistory"]);

  if (!Array.isArray(list) || !ageGroup || !side || !duration || !fever || !pregnantOrBreastfeeding || !familyHistory) {
    return { reply, answers: null };
  }

  return {
    reply,
    answers: {
      ageGroup,
      symptoms: SYMPTOMS.filter((id) => list.includes(id)),
      side,
      duration,
      fever,
      pregnantOrBreastfeeding,
      familyHistory,
    },
  };
}
