import { createFileRoute } from "@tanstack/react-router";
import { Check, Info } from "lucide-react";

import { PageHero, Section, SourceList, StartButton } from "@/components/site/Blocks";
import { pageHead, useT } from "@/i18n";

export const Route = createFileRoute("/about")({
  head: ({ match }) => pageHead(match.search.lang, "about"),
  component: About,
});

function About() {
  const t = useT();
  const a = t.about;

  return (
    <>
      <PageHero eyebrow="BreastGuard AI" title={a.title} intro={a.intro} />

      <Section number="01" title={a.mission.title}>
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          {a.mission.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section number="02" title={a.how.title}>
        <ol className="space-y-6">
          {a.how.steps.map((step, i) => (
            <li key={step.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
              <span className="font-display text-3xl leading-none text-rose">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl leading-tight text-foreground">{step.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl bg-secondary p-5 text-sm leading-relaxed text-secondary-foreground">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{a.how.aiNote}</span>
        </p>
      </Section>

      <Section number="03" title={a.science.title}>
        <p className="text-lg leading-relaxed text-muted-foreground">{a.science.body}</p>
        <ul className="mt-6 space-y-3">
          {a.science.points.map((point) => (
            <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-foreground">
              <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <h3 className="mt-10 mb-4 text-2xl text-foreground">{t.common.sources}</h3>
        <SourceList
          ids={["nice-ng12", "nhs-symptoms", "nhs-lump", "nhs-breast-pain", "who-factsheet", "acs-signs", "nci-breast"]}
        />
      </Section>

      <Section number="04" title={a.safety.title} className="bg-muted">
        <ul className="space-y-3">
          {a.safety.items.map((item) => (
            <li
              key={item}
              className="rounded-xl border border-border bg-background px-4 py-3.5 leading-relaxed text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section number="05" title={a.privacy.title}>
        <p className="text-lg leading-relaxed text-muted-foreground">{a.privacy.body}</p>
        <div className="mt-8">
          <StartButton />
        </div>
      </Section>
    </>
  );
}
