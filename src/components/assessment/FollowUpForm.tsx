import { useState, type FormEvent, type ReactNode } from "react";

import { useT } from "@/i18n";
import {
  AGE_GROUPS,
  DURATIONS,
  SIDES,
  SYMPTOMS,
  YES_NO,
  YES_NO_UNSURE,
  type AgeGroup,
  type Answers,
  type Duration,
  type Side,
  type SymptomId,
  type YesNo,
  type YesNoUnsure,
} from "@/lib/assessment/types";
import { cn } from "@/lib/utils";

function Choice<T extends string>({
  name,
  legend,
  options,
  labels,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: readonly T[];
  labels: Record<T, string>;
  value: T | null;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-foreground">{legend}</legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className={cn(
              "cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring",
              value === option
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-background text-foreground hover:border-primary",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            {labels[option]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Block({ children }: { children: ReactNode }) {
  return <div className="border-t border-border pt-5 first:border-t-0 first:pt-0">{children}</div>;
}

export function FollowUpForm({
  onSubmit,
  initialSymptoms = [],
}: {
  onSubmit: (answers: Answers) => void;
  /** Symptoms pre-selected for the user to confirm or correct. */
  initialSymptoms?: SymptomId[];
}) {
  const f = useT().assessment.form;
  const [ageGroup, setAgeGroup] = useState<AgeGroup | null>(null);
  const [symptoms, setSymptoms] = useState<SymptomId[]>(initialSymptoms);
  const [side, setSide] = useState<Side | null>(null);
  const [duration, setDuration] = useState<Duration | null>(null);
  const [fever, setFever] = useState<YesNo | null>(null);
  const [pregnant, setPregnant] = useState<YesNoUnsure | null>(null);
  const [family, setFamily] = useState<YesNoUnsure | null>(null);
  const [showError, setShowError] = useState(false);

  const yesNo = { yes: f.yes, no: f.no, unsure: f.unsure };

  function toggle(id: SymptomId) {
    setSymptoms((current) => (current.includes(id) ? current.filter((s) => s !== id) : [...current, id]));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!ageGroup || !side || !duration || !fever || !pregnant || !family) {
      setShowError(true);
      return;
    }
    onSubmit({
      ageGroup,
      symptoms: SYMPTOMS.filter((s) => symptoms.includes(s)),
      side,
      duration,
      fever,
      pregnantOrBreastfeeding: pregnant,
      familyHistory: family,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-border bg-background p-5 sm:p-6">
      <Block>
        <Choice name="age" legend={f.age} options={AGE_GROUPS} labels={f.ageOptions} value={ageGroup} onChange={setAgeGroup} />
      </Block>

      <Block>
        <fieldset>
          <legend className="text-sm font-medium text-foreground">{f.symptoms}</legend>
          <p className="mt-1 text-xs text-muted-foreground">{f.noneHint}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {SYMPTOMS.map((id) => {
              const checked = symptoms.includes(id);
              return (
                <label
                  key={id}
                  className={cn(
                    "grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border px-3.5 py-3 text-sm leading-snug transition-colors",
                    checked ? "border-primary bg-secondary text-foreground" : "border-input hover:border-primary",
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(id)}
                    className="mt-0.5 size-4 accent-primary"
                  />
                  <span>{f.symptomOptions[id]}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </Block>

      <Block>
        <Choice name="side" legend={f.side} options={SIDES} labels={f.sideOptions} value={side} onChange={setSide} />
      </Block>
      <Block>
        <Choice name="duration" legend={f.duration} options={DURATIONS} labels={f.durationOptions} value={duration} onChange={setDuration} />
      </Block>
      <Block>
        <Choice name="fever" legend={f.fever} options={YES_NO} labels={yesNo} value={fever} onChange={setFever} />
      </Block>
      <Block>
        <Choice name="pregnant" legend={f.pregnant} options={YES_NO_UNSURE} labels={yesNo} value={pregnant} onChange={setPregnant} />
      </Block>
      <Block>
        <Choice name="family" legend={f.family} options={YES_NO_UNSURE} labels={yesNo} value={family} onChange={setFamily} />
      </Block>

      <div className="flex flex-wrap items-center gap-4 border-t border-border pt-5">
        <button
          type="submit"
          className="rounded-full bg-deep px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft"
        >
          {f.submit}
        </button>
        {showError && (
          <p role="alert" className="text-sm text-destructive">
            {f.required}
          </p>
        )}
      </div>
    </form>
  );
}
