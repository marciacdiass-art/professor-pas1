"use client";

/**
 * Painel de feedback (lateral no desktop, abaixo do cartão no mobile).
 * Mostra: resultado + pontos, conceito correto, armadilha usada e a explicação
 * extra do Claude (streaming) com campo para pergunta de acompanhamento.
 */
import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ArrowRight, CheckCircle2, CircleSlash, Loader2, MessageCircleQuestion, Send, XCircle } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import type { ExplainStatus } from "@/hooks/useQuiz";
import { slideInPanel } from "@/lib/motion";
import { TRAP_LABEL, type Question } from "@/lib/pas-content";
import { formatScore, type AnswerRecord } from "@/lib/quiz-engine";
import { cn } from "@/lib/utils";

interface Props {
  question: Question;
  record: AnswerRecord;
  isLast: boolean;
  onNext: () => void;
  onAskTeacher: (followUp?: string) => void;
  teacherText: string;
  explainStatus: ExplainStatus;
  explainError: string | null;
}

export function FeedbackOverlay({ question, record, isLast, onNext, onAskTeacher, teacherText, explainStatus, explainError }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [followUp, setFollowUp] = useState("");

  useEffect(() => {
    if (ref.current) slideInPanel(ref.current);
    nextRef.current?.focus({ preventScroll: true });
  }, [record.questionId]);

  // Atalhos: N/Enter = próxima, P = pedir ao professor
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      if (e.key === "n" || e.key === "N") onNext();
      if ((e.key === "p" || e.key === "P") && explainStatus !== "loading" && explainStatus !== "streaming") onAskTeacher();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onNext, onAskTeacher, explainStatus]);

  const status = record.status;
  const correctLabel =
    question.type === "A" ? (question.answer === "C" ? "CERTO" : "ERRADO") : `Alternativa ${question.answer}`;
  const busy = explainStatus === "loading" || explainStatus === "streaming";

  return (
    <Card ref={ref} role="region" aria-label="Correção da questão" className="overflow-hidden">
      <div
        className={cn(
          "flex items-center gap-3 px-5 py-4",
          status === "correct" && "bg-success/15",
          status === "wrong" && "bg-destructive/15",
          status === "blank" && "bg-warning/15",
        )}
        aria-live="assertive"
      >
        {status === "correct" && <CheckCircle2 className="size-7 text-success" aria-hidden />}
        {status === "wrong" && <XCircle className="size-7 text-destructive" aria-hidden />}
        {status === "blank" && <CircleSlash className="size-7 text-warning" aria-hidden />}
        <div className="flex-1">
          <p className="text-lg font-bold">
            {status === "correct" ? "Você acertou!" : status === "wrong" ? "Não foi dessa vez" : "Item deixado em branco"}
          </p>
          <p className="text-sm text-muted-foreground">
            Gabarito: <strong className="text-foreground">{correctLabel}</strong>
          </p>
        </div>
        <span
          className={cn(
            "rounded-lg px-2.5 py-1 font-mono text-sm font-bold tabular-nums",
            status === "correct" && "bg-success text-success-foreground",
            status === "wrong" && "bg-destructive text-destructive-foreground",
            status === "blank" && "bg-secondary",
          )}
        >
          {formatScore(record.points)}
        </span>
      </div>

      <div className="space-y-4 p-5">
        <section>
          <h3 className="mb-1 text-sm font-bold uppercase tracking-wide text-primary">Conceito correto</h3>
          <p className="leading-relaxed">{question.explanation}</p>
        </section>

        <section className="rounded-xl border border-warning/40 bg-warning/10 p-4">
          <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
            <AlertTriangle className="size-4 text-warning" aria-hidden /> Armadilha do item
          </h3>
          <div className="mb-2 flex flex-wrap gap-1.5">
            {question.traps.map((t) => (
              <Badge key={t} variant="outline" title={TRAP_LABEL[t].tip}>
                {TRAP_LABEL[t].label}
              </Badge>
            ))}
          </div>
          <p className="text-sm leading-relaxed">{question.trapExplanation}</p>
        </section>

        {/* Explicação extra do Claude */}
        <section aria-live="polite" aria-busy={busy}>
          {explainStatus === "idle" && (
            <Button variant="outline" className="h-auto w-full whitespace-normal py-3" onClick={() => onAskTeacher()}>
              <MessageCircleQuestion /> Pedir explicação ao professor
              <kbd className="hidden rounded border px-1.5 text-xs font-normal sm:inline">P</kbd>
            </Button>
          )}
          {explainStatus === "loading" && (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" aria-hidden /> O professor está pensando…
            </p>
          )}
          {(explainStatus === "streaming" || explainStatus === "done") && (
            <div className="rounded-xl bg-secondary/60 p-4">
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-primary">Claudezinho explica</h3>
              <div className="whitespace-pre-wrap text-[15px] leading-relaxed">
                {teacherText}
                {explainStatus === "streaming" && <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-primary align-middle" aria-hidden />}
              </div>
              {explainStatus === "done" && (
                <form
                  className="mt-3 flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!followUp.trim()) return;
                    onAskTeacher(followUp.trim());
                    setFollowUp("");
                  }}
                >
                  <label htmlFor="followup" className="sr-only">
                    Pergunta de acompanhamento
                  </label>
                  <input
                    id="followup"
                    value={followUp}
                    maxLength={400}
                    onChange={(e) => setFollowUp(e.target.value)}
                    placeholder="Ainda com dúvida? Pergunte…"
                    className="min-h-11 flex-1 rounded-xl border-2 border-input bg-card px-3 text-sm focus-visible:border-primary"
                  />
                  <Button type="submit" size="icon" aria-label="Enviar pergunta" disabled={!followUp.trim()}>
                    <Send />
                  </Button>
                </form>
              )}
            </div>
          )}
          {explainStatus === "error" && (
            <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm">
              <p>{explainError}</p>
              <Button variant="link" className="h-auto min-h-0 p-0" onClick={() => onAskTeacher()} disabled={busy}>
                Tentar novamente
              </Button>
            </div>
          )}
        </section>

        <Button ref={nextRef} size="lg" className="w-full" onClick={onNext}>
          {isLast ? "Ver resultado" : "Próxima questão"} <ArrowRight />
        </Button>
      </div>
    </Card>
  );
}
