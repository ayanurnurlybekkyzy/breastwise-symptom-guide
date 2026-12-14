import type { SourceId } from "./sources";
import type { Answers, UrgencyLevel } from "./types";
import { ROUTINE_SOURCES, URGENCY_RULES, type RuleId, type UrgencyRule } from "./urgency-rules";

export interface AssessmentReport {
  answers: Answers;
  /** The user's own description, shown back verbatim. It never affects the urgency level. */
  description: string;
  signs: RuleId[];
  urgency: UrgencyLevel;
  sources: SourceId[];
}

const RANK: Record<UrgencyLevel, number> = { routine: 0, prompt: 1, urgent: 2 };

export function buildReport(
  description: string,
  answers: Answers,
  rules: UrgencyRule[] = URGENCY_RULES,
): AssessmentReport {
  const matched = rules.filter((rule) => rule.applies(answers));

  let urgency: UrgencyLevel = "routine";
  for (const rule of matched) {
    if (RANK[rule.level] > RANK[urgency]) urgency = rule.level;
  }

  const sources = matched.length > 0 ? matched.flatMap((rule) => rule.sources) : ROUTINE_SOURCES;

  return {
    answers,
    description,
    signs: matched.map((rule) => rule.id),
    urgency,
    sources: [...new Set(sources)],
  };
}
