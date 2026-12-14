import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpenCheck, Check, Layers, Lock, ShieldAlert } from "lucide-react";

import { HeroArt, Section, StartButton } from "@/components/site/Blocks";
import { langSearch, pageHead, useLang, useT } from "@/i18n";

export const Route = createFileRoute("/")({
  head: ({ match }) => pageHead(match.search.lang, "home"),
  component: Index,
});

const FEATURE_ICONS = [Layers, BookOpenCheck, Lock];

function Index() {
  const t = useT();
  const lang = useLang();
  const h = t.home;

  return (
    <>
      <section className="bg-hero border-b border-border/60">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <p className="eyebrow">{h.eyebrow}</p>
            <h1 className="mt-5 text-5xl leading-[1.02] text-foreground sm:text-7xl">{h.headline}</h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">{h.lead}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <StartButton />
              <Link
                to="/about"
                search={langSearch(lang)}
                className="text-sm font-medium text-primary underline decoration-rose decoration-2 underline-offset-8"
              >
                {t.common.learnMore}
              </Link>
            </div>
            <p className="mt-9 grid max-w-xl grid-cols-[auto_minmax(0,1fr)] gap-2.5 text-sm leading-relaxed text-muted-foreground">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-foreground">{t.common.disclaimerTitle}.</strong>{" "}
                {t.common.disclaimerBody}
              </span>
            </p>
          </div>
          <div className="mx-auto w-full max-w-sm lg:max-w-none">
            <HeroArt />
          </div>
        </div>
      </section>

      <Section number="01" title={h.purposeTitle}>
        <p className="text-lg leading-relaxed text-muted-foreground">{h.purposeBody}</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {h.features.map((feature, i) => {
            const Icon = FEATURE_ICONS[i] ?? Layers;
            return (
              <div key={feature.title} className="rounded-2xl border border-border p-5">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl leading-snug text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section number="02" title={h.howTitle}>
        <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {h.steps.map((step, i) => (
            <li key={step.title} className="border-t border-primary/25 pt-4">
              <span className="font-display text-3xl text-rose">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-1 text-2xl text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section number="03" title={h.limitsTitle} className="bg-muted">
        <p className="text-lg text-muted-foreground">{h.limitsIntro}</p>
        <ul className="mt-6 space-y-3">
          {h.limits.map((item) => (
            <li
              key={item}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl border border-border bg-background px-4 py-3.5 text-foreground"
            >
              <Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <section className="bg-deep text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 sm:px-8 sm:py-20 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-4xl sm:text-5xl">{h.ctaTitle}</h2>
            <p className="mt-3 max-w-lg text-primary-foreground/75">{h.ctaBody}</p>
          </div>
          <StartButton inverted />
        </div>
      </section>
    </>
  );
}
