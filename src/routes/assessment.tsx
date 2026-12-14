import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";

import { AssessmentChat } from "@/components/assessment/AssessmentChat";
import { pageHead, useT } from "@/i18n";
import { getAiAssistantStatus } from "@/lib/assessment-ai.functions";

export const Route = createFileRoute("/assessment")({
  loader: () => getAiAssistantStatus(),
  head: ({ match }) => pageHead(match.search.lang, "assessment"),
  component: Assessment,
  errorComponent: () => (
    <p className="mx-auto max-w-3xl px-5 py-24 text-center text-muted-foreground">
      This page didn't load. Please refresh.
    </p>
  ),
  notFoundComponent: () => <p className="mx-auto max-w-3xl px-5 py-24 text-center">404</p>,
});

function Assessment() {
  const t = useT().assessment;
  const status = Route.useLoaderData();

  return (
    <div className="bg-hero">
      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="eyebrow">BreastGuard AI</p>
        <h1 className="mt-3 text-4xl leading-[1.05] text-foreground sm:text-5xl">{t.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{t.intro}</p>

        {status.connected ? (
          <p className="mt-6 inline-block rounded-full bg-secondary px-3.5 py-1.5 text-sm text-secondary-foreground">
            {t.statusConnected}
          </p>
        ) : (
          <p className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border border-border bg-background p-4 text-sm leading-relaxed text-muted-foreground">
            <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-foreground">{t.statusLabel}.</strong> {t.statusNote}
            </span>
          </p>
        )}

        <div className="mt-8">
          <AssessmentChat aiConnected={status.connected} />
        </div>
      </div>
    </div>
  );
}
