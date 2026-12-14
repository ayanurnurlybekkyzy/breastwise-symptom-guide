import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { RotateCcw, SendHorizontal, TriangleAlert } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import ReactMarkdown from "react-markdown";

import { LogoMark } from "@/components/site/Logo";
import { useLang, useT } from "@/i18n";
import { sendAssessmentMessage } from "@/lib/assessment-ai.functions";
import { MAX_MESSAGE_LENGTH, MAX_MESSAGES, type ChatMessage } from "@/lib/assessment/ai-contract";
import { buildReport } from "@/lib/assessment/report";
import type { Answers } from "@/lib/assessment/types";
import { cn } from "@/lib/utils";

import { Report } from "./Report";

const MARKDOWN =
  "space-y-2 [&_li]:mt-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:pl-5";

function Bubble({ from, name, text, muted = false }: { from: "assistant" | "user"; name: string; text: string; muted?: boolean }) {
  const isUser = from === "user";
  return (
    <div data-testid="chat-message" data-from={from} className={cn("flex gap-3", isUser && "justify-end")}>
      {!isUser && <LogoMark className="mt-5 size-8 shrink-0" />}
      <div className={cn("min-w-0 max-w-[85%]", isUser && "text-right")}>
        <p className="mb-1 text-xs text-muted-foreground">{name}</p>
        <div
          className={cn(
            "inline-block rounded-2xl px-4 py-3 text-left leading-relaxed wrap-anywhere",
            isUser
              ? "rounded-tr-sm bg-primary whitespace-pre-wrap text-primary-foreground"
              : "rounded-tl-sm bg-secondary text-foreground",
            muted && "text-muted-foreground",
          )}
        >
          {isUser || muted ? (
            text
          ) : (
            <div className={MARKDOWN}>
              {/* The model's text is shown as written; links and images are dropped. */}
              <ReactMarkdown disallowedElements={["a", "img"]} unwrapDisallowed>
                {text}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * One assessment session: a conversation with the AI assistant. Everything lives in
 * component state only, nothing is written to cookies or browser storage. Each turn
 * sends the conversation to the server for the model to answer; it is not stored.
 * The model only talks and records answers: the report is built by the urgency rules.
 */
function Session({ number, aiConnected, onNew }: { number: number; aiConnected: boolean; onNew: () => void }) {
  const t = useT().assessment;
  const lang = useLang();
  const ask = useServerFn(sendAssessmentMessage);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [answers, setAnswers] = useState<Answers | null>(null);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const reportRef = useRef<HTMLDivElement>(null);
  const reportShown = useRef(false);

  const ai = useMutation({
    mutationFn: (history: ChatMessage[]) => ask({ data: { messages: history, lang } }),
    onSuccess: (result) => {
      if (result.status !== "ok") return;
      setMessages((current) => [...current, { role: "assistant", content: result.reply }]);
      if (result.answers) setAnswers(result.answers);
    },
  });
  const failed = ai.isError || (ai.data !== undefined && ai.data.status !== "ok");

  const report = useMemo(() => {
    if (!answers) return null;
    const ownWords = messages.filter((message) => message.role === "user").map((message) => message.content);
    return buildReport(ownWords.join("\n"), answers);
  }, [answers, messages]);

  useEffect(() => {
    if (report && !reportShown.current) {
      reportShown.current = true;
      reportRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (messages.length > 0) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages.length, report, ai.isPending, failed]);

  const atLimit = messages.length >= MAX_MESSAGES;
  const waitingForReply = ai.isPending || failed;

  function send(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || waitingForReply || atLimit) return;
    const history: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(history);
    setDraft("");
    ai.mutate(history);
  }

  return (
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
        <Bubble from="assistant" name={t.assistant} text={t.welcome} />

        {messages.map((message, index) => (
          <Bubble
            key={index}
            from={message.role}
            name={message.role === "user" ? t.you : t.assistant}
            text={message.content}
          />
        ))}

        {ai.isPending && <Bubble from="assistant" name={t.assistant} text={t.typing} muted />}

        {failed && !ai.isPending && (
          <div
            role="alert"
            className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border border-border bg-muted p-4 text-sm leading-relaxed text-foreground"
          >
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <p>{t.aiFailed}</p>
              <button
                type="button"
                onClick={() => ai.mutate(messages)}
                className="mt-3 rounded-full bg-deep px-4 py-2 text-sm font-medium text-primary-foreground"
              >
                {t.retry}
              </button>
            </div>
          </div>
        )}

        {report && (
          <div ref={reportRef} className="scroll-mt-24 space-y-3 pt-2">
            <Report report={report} />
            {!atLimit && <p className="px-1 text-sm leading-relaxed text-muted-foreground">{t.reportHint}</p>}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t border-border px-4 py-4 sm:px-6">
        {atLimit ? (
          <p className="text-sm text-muted-foreground">{t.limitReached}</p>
        ) : (
          aiConnected && (
            <form onSubmit={send} className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
              <textarea
                autoFocus
                rows={2}
                value={draft}
                maxLength={MAX_MESSAGE_LENGTH}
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
                disabled={!draft.trim() || waitingForReply}
                aria-label={t.send}
                className="inline-flex size-14 items-center justify-center rounded-2xl bg-deep text-primary-foreground transition-opacity disabled:opacity-40"
              >
                <SendHorizontal className="size-5" aria-hidden="true" />
              </button>
            </form>
          )
        )}
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{t.privacy}</p>
      </div>
    </div>
  );
}

export function AssessmentChat({ aiConnected }: { aiConnected: boolean }) {
  const [session, setSession] = useState(1);
  // A new key discards every piece of state from the previous session.
  return <Session key={session} number={session} aiConnected={aiConnected} onNew={() => setSession((n) => n + 1)} />;
}
