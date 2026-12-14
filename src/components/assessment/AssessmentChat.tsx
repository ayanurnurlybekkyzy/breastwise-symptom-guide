import { RotateCcw, SendHorizontal } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

import { LogoMark } from "@/components/site/Logo";
import { useT } from "@/i18n";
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
 * written to cookies or browser storage, and nothing is sent to a server.
 */
function Session({ number, onNew }: { number: number; onNew: () => void }) {
  const t = useT().assessment;
  const [draft, setDraft] = useState("");
  const [description, setDescription] = useState<string | null>(null);
  const [report, setReport] = useState<AssessmentReport | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (report) reportRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    else if (description) endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [description, report]);

  function send(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDescription(text);
    setDraft("");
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
              <Bubble from="assistant" name={t.assistant}>
                {t.followUpIntro}
              </Bubble>
              {report ? (
                <Bubble from="user" name={t.you}>
                  {t.answersSent}
                </Bubble>
              ) : (
                <FollowUpForm onSubmit={submitAnswers} />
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

export function AssessmentChat() {
  const [session, setSession] = useState(1);
  // A new key discards every piece of state from the previous session.
  return <Session key={session} number={session} onNew={() => setSession((n) => n + 1)} />;
}
