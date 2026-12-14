import { AlertTriangle, ClipboardList, Footprints, Library, ShieldAlert } from "lucide-react";
import type { ReactNode } from "react";

import { SourceList } from "@/components/site/Blocks";
import { useT } from "@/i18n";
import type { AssessmentReport } from "@/lib/assessment/report";
import type { UrgencyLevel } from "@/lib/assessment/types";
import { cn } from "@/lib/utils";

const LEVEL_STYLE: Record<UrgencyLevel, string> = {
  routine: "border-urgency-routine/30 bg-urgency-routine-soft text-urgency-routine",
  prompt: "border-urgency-prompt/30 bg-urgency-prompt-soft text-urgency-prompt",
  urgent: "border-urgency-urgent/30 bg-urgency-urgent-soft text-urgency-urgent",
};

function Part({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section className="border-t border-border px-5 py-6 sm:px-7">
      <h3 className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 text-2xl text-foreground">
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-secondary text-primary">
          {icon}
        </span>
        {title}
      </h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function Report({ report }: { report: AssessmentReport }) {
  const t = useT().assessment;
  const r = t.report;
  const f = t.form;
  const { answers } = report;
  const yesNo = { yes: f.yes, no: f.no, unsure: f.unsure };
  const level = r.levels[report.urgency];

  const details: [string, string][] = [
    [f.age, f.ageOptions[answers.ageGroup]],
    [f.side, f.sideOptions[answers.side]],
    [f.duration, f.durationOptions[answers.duration]],
    [f.fever, yesNo[answers.fever]],
    [f.pregnant, yesNo[answers.pregnantOrBreastfeeding]],
    [f.family, yesNo[answers.familyHistory]],
  ];

  return (
    <article
      data-testid="assessment-report"
      className="overflow-hidden rounded-3xl border border-border bg-background shadow-soft"
    >
      <header className="bg-rose-soft px-5 py-6 sm:px-7">
        <h2 className="text-3xl text-foreground sm:text-4xl">{r.title}</h2>
        <p className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-2.5 text-sm leading-relaxed text-foreground">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{r.notDiagnosis}</span>
        </p>
      </header>

      <Part icon={<ClipboardList className="size-4" aria-hidden="true" />} title={r.summaryTitle}>
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{r.yourWords}</p>
        <blockquote className="mt-1.5 border-l-2 border-rose pl-4 leading-relaxed whitespace-pre-wrap text-foreground">
          {report.description}
        </blockquote>

        <p className="mt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {r.reportedSymptoms}
        </p>
        {answers.symptoms.length > 0 ? (
          <ul className="mt-2 space-y-1.5">
            {answers.symptoms.map((id) => (
              <li key={id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-foreground">
                <span className="mt-2.5 size-1.5 rounded-full bg-primary" aria-hidden="true" />
                <span>{f.symptomOptions[id]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-muted-foreground">{r.noneReported}</p>
        )}

        <p className="mt-5 text-xs font-medium uppercase tracking-wider text-muted-foreground">{r.details}</p>
        <dl className="mt-2 divide-y divide-border border-y border-border text-sm">
          {details.map(([label, value]) => (
            <div key={label} className="grid gap-x-4 gap-y-0.5 py-2.5 sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </Part>

      <Part icon={<AlertTriangle className="size-4" aria-hidden="true" />} title={r.signsTitle}>
        {report.signs.length > 0 ? (
          <ul className="space-y-3">
            {report.signs.map((id) => (
              <li key={id} className="rounded-xl border border-border bg-muted px-4 py-3.5 leading-relaxed text-foreground">
                {t.rules[id]}
              </li>
            ))}
          </ul>
        ) : (
          <p className="leading-relaxed text-foreground">{r.noSigns}</p>
        )}
      </Part>

      <Part icon={<Footprints className="size-4" aria-hidden="true" />} title={r.nextTitle}>
        <div
          data-testid="urgency-level"
          data-level={report.urgency}
          className={cn("rounded-2xl border px-5 py-4", LEVEL_STYLE[report.urgency])}
        >
          <p className="text-xs font-semibold uppercase tracking-widest">{r.urgencyLabel}</p>
          <p className="mt-1 font-display text-4xl leading-none">{level.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-foreground">{level.summary}</p>
        </div>
        <ol className="mt-5 space-y-3">
          {r.steps[report.urgency].map((step, i) => (
            <li key={step} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 leading-relaxed text-foreground">
              <span className="font-display text-2xl leading-none text-rose">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </Part>

      <Part icon={<Library className="size-4" aria-hidden="true" />} title={r.sourcesTitle}>
        <SourceList ids={report.sources} />
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{r.reviewNote}</p>
      </Part>
    </article>
  );
}
