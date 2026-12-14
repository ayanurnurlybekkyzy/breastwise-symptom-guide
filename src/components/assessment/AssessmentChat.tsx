import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { RotateCcw, SendHorizontal, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import { LogoMark } from "@/components/site/Logo";
import { useLang, useT } from "@/i18n";
import { requestAiFollowUp } from "@/lib/assessment-ai.functions";
import { buildReport, type AssessmentReport } from "@/lib/assessment/report";
import type { Answers } from "@/lib/assessment/types";
import { cn } from "@/lib/utils";

import { FollowUpForm } from "./FollowUpForm";
import { Report } from "./Report";

const MAX_LENGTH = 2000;

function Bubble({ from, name, children }: { from: "assistant" | "user"; name: string; children: ReactNode }) {
  const isUser = from === "user";
  return (
    <div className={cn("flex gap-3", isUser && "justify-end")}>
      {!isUser && <LogoMark className="mt-5 size-8 shrink-0" />}
      <div className={cn("min-w-0 max-w-[85%]", isUser && "text-right")}>
        <p className="mb-1 text-xs text-muted-foreground">{name}</p>
        <div
          className={cn(
            "inline-block rounded-2xl px-4 py-3 text-left leading-relaxed whitespace-pre-wrap",
            isUser
              ? "rounded-tr-sm bg-primary text-primary-foreground"
              : "rounded-tl-sm bg-secondary text-foreground",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * One assessment session. Everything lives in component state only: nothing is
 * written to cookies or browser storage. When the AI assistant is connected, the
 * description is sent once to the server to be read by the model and is not stored.
 */
function Session({ number, aiConnected, onNew }: { number: number; aiConnected: boolean; onNew: () => void }) {
  const t = useT().assessment;
  const lang = useLang();
  const askAi = useServerFn(requestAiFollowUp);
  const ai = useMutation({ mutationFn: (text: string) => askAi({ data: { description: text, lang } }) });
  const suggested = ai.data?.status === "ok" ? ai.data.suggestedSymptoms : [];
  const aiNote = ai.isError || ai.data?.status === "unavailable"
    ? t.aiFailed
    : ai.data?.status === "ok"
      ? suggested.length > 0
        ? t.aiPrefilled
        : t.aiNothing
      : null;
  const [draft, setDraft] = useState("");
  const [description, setDescription] = useState<string | null>(null);
  const [report, setReport] = useState<AssessmentReport | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (report) reportRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    else if (description) endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [description, report, ai.isPending]);

  function send(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDescription(text);
    setDraft("");
    if (aiConnected) ai.mutate(text);
  }

  function submitAnswers(answers: Answers) {
    if (description) setReport(buildReport(description, answers));
  }

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-3xl border border-border bg-background">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted px-5 py-3">
          <p className="text-sm font-medium text-foreground">
            {t.session} {number}
          </p>
          <button
            type="button"
            onClick={onNew}
            className="inline-flex items-center gap-2 rounded-full border border-input bg-background px-3.5 py-1.5 text-sm text-foreground transition-colors hover:border-primary"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            {t.newSession}
          </button>
        </div>

        <div className="space-y-5 px-4 py-6 sm:px-6" aria-live="polite">
          <Bubble from="assistant" name={t.assistant}>
            {t.welcome}
          </Bubble>

          {description && (
            <>
              <Bubble from="user" name={t.you}>
                {description}
              </Bubble>
              {ai.isPending ? (
                <Bubble from="assistant" name={t.assistant}>
                  {t.aiReading}
                </Bubble>
              ) : (
                <>
                  <Bubble from="assistant" name={t.assistant}>
                    {t.followUpIntro}
                  </Bubble>
                  {aiNote && (
                    <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border border-border bg-muted p-4 text-sm leading-relaxed text-foreground">
                      <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{aiNote}</span>
                    </p>
                  )}
                  {report ? (
                    <Bubble from="user" name={t.you}>
                      {t.answersSent}
                    </Bubble>
                  ) : (
                    <FollowUpForm onSubmit={submitAnswers} initialSymptoms={suggested} />
                  )}
                </>
              )}
            </>
          )}
          <div ref={endRef} />
        </div>

        <div className="border-t border-border px-4 py-4 sm:px-6">
          {description ? (
            report && <p className="text-sm text-muted-foreground">{t.finished}</p>
          ) : (
            <form onSubmit={send} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
              <textarea
                autoFocus
                rows={2}
                value={draft}
                maxLength={MAX_LENGTH}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    e.currentTarget.form?.requestSubmit();
                  }
                }}
                aria-label={t.inputLabel}
                placeholder={t.inputPlaceholder}
                className="min-h-14 w-full resize-none rounded-2xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                aria-label={t.send}
                className="inline-flex size-14 items-center justify-center rounded-2xl bg-deep text-primary-foreground transition-opacity disabled:opacity-40"
              >
                <SendHorizontal className="size-5" aria-hidden="true" />
              </button>
            </form>
          )}
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{t.privacy}</p>
        </div>
      </div>

      {report && (
        <div ref={reportRef} className="scroll-mt-24">
          <Report report={report} />
        </div>
      )}
    </div>
  );
}

export function AssessmentChat({ aiConnected }: { aiConnected: boolean }) {
  const [session, setSession] = useState(1);
  // A new key discards every piece of state from the previous session.
  return <Session key={session} number={session} aiConnected={aiConnected} onNew={() => setSession((n) => n + 1)} />;
}
