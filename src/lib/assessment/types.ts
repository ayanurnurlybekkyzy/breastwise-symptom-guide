export const AGE_GROUPS = ["under30", "30to49", "50plus"] as const;
export type AgeGroup = (typeof AGE_GROUPS)[number];

export const SYMPTOMS = [
  "breastLump",
  "armpitLump",
  "skinChange",
  "nippleDischarge",
  "nippleChange",
  "sizeShapeChange",
  "pain",
  "hotSwollen",
] as const;
export type SymptomId = (typeof SYMPTOMS)[number];

export const SIDES = ["one", "both", "unsure"] as const;
export type Side = (typeof SIDES)[number];

export const DURATIONS = ["days", "weeks", "months"] as const;
export type Duration = (typeof DURATIONS)[number];

export const YES_NO = ["yes", "no"] as const;
export type YesNo = (typeof YES_NO)[number];

export const YES_NO_UNSURE = ["yes", "no", "unsure"] as const;
export type YesNoUnsure = (typeof YES_NO_UNSURE)[number];

/** Structured information collected by the follow-up questions. */
export interface Answers {
  ageGroup: AgeGroup;
  symptoms: SymptomId[];
  side: Side;
  duration: Duration;
  fever: YesNo;
  pregnantOrBreastfeeding: YesNoUnsure;
  familyHistory: YesNoUnsure;
}

export const URGENCY_LEVELS = ["routine", "prompt", "urgent"] as const;
export type UrgencyLevel = (typeof URGENCY_LEVELS)[number];
