/**
 * URGENCY RULES — DRAFT, NOT CLINICALLY REVIEWED.
 *
 * This file is the only place that decides an urgency level. It is deliberately
 * separate from any language model: a model may help collect answers, but it must
 * never assign or change the level.
 *
 * Each rule restates a published recommendation and cites it. No rule may be added
 * without a source. The mapping of source wording to the three levels is:
 *   urgent  — the source recommends an urgent referral or urgent appointment
 *   prompt  — the source advises seeing a doctor, or asks clinicians to consider referral
 *   routine — no rule matched (never a statement that nothing is wrong)
 *
 * The whole set must be reviewed by qualified clinicians, and adapted to the local
 * health system, before any real-world use.
 */
import type { SourceId } from "./sources";
import type { Answers, SymptomId, UrgencyLevel } from "./types";

export const RULES_CLINICALLY_REVIEWED = false;

export type RuleId =
  | "lumpAge30"
  | "nippleAge50"
  | "painFever"
  | "skinChange"
  | "armpitLump"
  | "lumpUnder30"
  | "breastOrNippleChange"
  | "painFamilyHistory"
  | "swelling";

export interface UrgencyRule {
  id: RuleId;
  level: Exclude<UrgencyLevel, "routine">;
  sources: SourceId[];
  applies: (answers: Answers) => boolean;
}

const has = (a: Answers, s: SymptomId) => a.symptoms.includes(s);
const nippleSymptom = (a: Answers) => has(a, "nippleDischarge") || has(a, "nippleChange");

// NICE NG12: aged 50 and over with discharge, retraction or other changes of concern in
// one nipple only. "Not sure" about the side is treated as one-sided, the cautious reading.
const nippleAge50 = (a: Answers) => a.ageGroup === "50plus" && nippleSymptom(a) && a.side !== "both";

export const URGENCY_RULES: UrgencyRule[] = [
  {
    // NICE NG12: suspected cancer pathway referral, aged 30 and over with an unexplained breast lump.
    id: "lumpAge30",
    level: "urgent",
    sources: ["nice-ng12", "nhs-lump"],
    applies: (a) => has(a, "breastLump") && a.ageGroup !== "under30",
  },
  {
    id: "nippleAge50",
    level: "urgent",
    sources: ["nice-ng12"],
    applies: nippleAge50,
  },
  {
    // NHS breast pain: ask for an urgent appointment for breast pain with a very high temperature.
    id: "painFever",
    level: "urgent",
    sources: ["nhs-breast-pain"],
    applies: (a) => has(a, "pain") && a.fever === "yes",
  },
  {
    // NICE NG12: consider a suspected cancer pathway referral for skin changes. NHS: see a GP.
    id: "skinChange",
    level: "prompt",
    sources: ["nice-ng12", "nhs-symptoms"],
    applies: (a) => has(a, "skinChange"),
  },
  {
    // NHS: see a GP for a lump or swelling in the armpit. NICE NG12: consider referral from age 30.
    id: "armpitLump",
    level: "prompt",
    sources: ["nhs-symptoms", "nice-ng12"],
    applies: (a) => has(a, "armpitLump"),
  },
  {
    // NICE NG12: consider non-urgent referral under 30 with an unexplained breast lump. NHS: always get it checked.
    id: "lumpUnder30",
    level: "prompt",
    sources: ["nhs-lump", "nice-ng12"],
    applies: (a) => has(a, "breastLump") && a.ageGroup === "under30",
  },
  {
    // NHS: see a GP for any changes in your breasts or nipples that are not normal for you.
    id: "breastOrNippleChange",
    level: "prompt",
    sources: ["nhs-symptoms"],
    applies: (a) => has(a, "sizeShapeChange") || (nippleSymptom(a) && !nippleAge50(a)),
  },
  {
    // NHS: see a GP for breast or armpit pain with a family history of breast or ovarian cancer.
    id: "painFamilyHistory",
    level: "prompt",
    sources: ["nhs-symptoms"],
    applies: (a) => has(a, "pain") && a.familyHistory === "yes",
  },
  {
    // NHS breast pain: ask for an urgent appointment if any part of the breast is hot,
    // swollen or has a change in colour.
    id: "swelling",
    level: "urgent",
    sources: ["nhs-breast-pain", "nhs-mastitis"],
    applies: (a) => has(a, "hotSwollen"),
  },
];

/** Sources shown when no rule matched, so a routine report still points to guidance. */
export const ROUTINE_SOURCES: SourceId[] = ["nhs-symptoms", "nhs-breast-pain"];
