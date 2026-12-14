import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle } from "lucide-react";

import { PageHero, Section, SourceList } from "@/components/site/Blocks";
import { pageHead, useT } from "@/i18n";

export const Route = createFileRoute("/education")({
  head: ({ match }) => pageHead(match.search.lang, "education"),
  component: Education,
});

function Education() {
  const t = useT();
  const e = t.education;
  const toc = [
    { id: "symptoms", title: e.symptoms.title },
    { id: "conditions", title: e.conditions.title },
    { id: "risk", title: e.risk.title },
    { id: "detection", title: e.detection.title },
    { id: "consult", title: e.consult.title },
    { id: "myths", title: e.myths.title },
  ];

  return (
    <>
      <PageHero eyebrow="BreastGuard AI" title={e.title} intro={e.intro} />

      <nav aria-label={e.contents} className="border-b border-border/60">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-2 px-5 py-5 sm:px-8">
          {toc.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="inline-block rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="symptoms" number="01" title={e.symptoms.title}>
        <p className="text-lg leading-relaxed text-muted-foreground">{e.symptoms.intro}</p>
        <dl className="mt-8 divide-y divide-border border-y border-border">
          {e.symptoms.items.map((item) => (
            <div key={item.title} className="grid gap-1 py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
              <dt className="font-medium text-foreground">{item.title}</dt>
              <dd className="leading-relaxed text-muted-foreground">{item.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="conditions" number="02" title={e.conditions.title}>
        <p className="text-lg leading-relaxed text-muted-foreground">{e.conditions.intro}</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {[
            { title: e.conditions.benignTitle, items: e.conditions.benign, tone: "bg-muted" },
            { title: e.conditions.malignantTitle, items: e.conditions.malignant, tone: "bg-rose-soft" },
          ].map((group) => (
            <div key={group.title} className={`rounded-2xl border border-border p-6 ${group.tone}`}>
              <h3 className="text-2xl text-foreground">{group.title}</h3>
              <ul className="mt-4 space-y-4">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm font-medium text-primary">{e.conditions.note}</p>
      </Section>

      <Section id="risk" number="03" title={e.risk.title}>
        <p className="text-lg leading-relaxed text-muted-foreground">{e.risk.intro}</p>
        <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
          {e.risk.items.map((item) => (
            <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-foreground">
              <span className="mt-2.5 size-1.5 rounded-full bg-rose" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 rounded-2xl bg-secondary p-5 leading-relaxed text-secondary-foreground">{e.risk.note}</p>
      </Section>

      <Section id="detection" number="04" title={e.detection.title}>
        <p className="text-lg leading-relaxed text-muted-foreground">{e.detection.intro}</p>
        <ol className="mt-8 space-y-5">
          {e.detection.items.map((item, i) => (
            <li key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-5">
              <span className="font-display text-3xl leading-none text-rose">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl leading-tight text-foreground">{item.title}</h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="consult" number="05" title={e.consult.title} className="bg-muted">
        <p className="text-lg text-muted-foreground">{e.consult.intro}</p>
        <ul className="mt-5 space-y-3">
          {e.consult.items.map((item) => (
            <li key={item} className="rounded-xl border border-border bg-background px-4 py-3.5 text-foreground">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border border-urgency-urgent/30 bg-urgency-urgent-soft p-5">
          <AlertTriangle className="mt-0.5 size-5 shrink-0 text-urgency-urgent" aria-hidden="true" />
          <div>
            <p className="font-semibold text-urgency-urgent">{e.consult.urgentTitle}</p>
            <p className="mt-1 leading-relaxed text-foreground">{e.consult.urgent}</p>
          </div>
        </div>
      </Section>

      <Section id="myths" number="06" title={e.myths.title}>
        <ul className="space-y-4">
          {e.myths.items.map((item) => (
            <li key={item.myth} className="overflow-hidden rounded-2xl border border-border">
              <div className="bg-rose-soft px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">{e.myths.mythLabel}</p>
                <p className="mt-1 font-display text-2xl leading-snug text-foreground">{item.myth}</p>
              </div>
              <div className="px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-urgency-routine">
                  {e.myths.factLabel}
                </p>
                <p className="mt-1 leading-relaxed text-foreground">{item.fact}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={e.sourcesTitle} className="border-b-0">
        <SourceList
          ids={["nhs-symptoms", "nhs-lump", "nhs-breast-pain", "nhs-mastitis", "who-factsheet", "acs-signs", "nci-breast"]}
        />
      </Section>
    </>
  );
}
