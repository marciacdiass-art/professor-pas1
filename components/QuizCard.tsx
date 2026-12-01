"use client";

/**
 * Cartão de questão no formato PAS/Cebraspe.
 *  - Tipo A: Certo / Errado
 *  - Tipo C: alternativas A–D
 *  - "Não sei (deixar em branco)": vale 0, estratégia real do PAS
 * Teclado: A–D ou 1–4 (tipo C) · C/E (tipo A) · B = em branco (tipo A) / 0 (ambos)
 * Animações GSAP via lib/motion (respeitam "desligar animações").
 */
import { useEffect, useRef } from "react";
import { Check, CircleSlash, Headphones, X } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { enterQuestion, feedbackCorrect, feedbackWrong } from "@/lib/motion";
import { DISCIPLINE_LABEL, topicById, type Question } from "@/lib/pas-content";
import { SCORE_WEIGHTS, type UserAnswer } from "@/lib/quiz-engine";
import { cn } from "@/lib/utils";

interface Props {
  question: Question;
  index: number;
  total: number;
  answered: UserAnswer | null;
  onAnswer: (a: UserAnswer) => void;
  onRead?: () => void;
}

const LETTERS = ["A", "B", "C", "D"] as const;

/** 0.885 → "+0,885"; −0.59 → "−0,59" */
const formatWeight = (n: number) =>
  `${n < 0 ? "−" : "+"}${Math.abs(n).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 3 })}`;

export function QuizCard({ question, index, total, answered, onAnswer, onRead }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);
  const isAnswered = answered !== null;

  // Entrada animada a cada nova questão
  useEffect(() => {
    const card = cardRef.current;
    const items = optionsRef.current?.querySelectorAll("[data-option]");
    if (card && items) enterQuestion(card, items);
    // foca o cartão para leitores de tela/teclado
    card?.focus({ preventScroll: true });
  }, [question.id]);

  // Feedback animado ao responder
  useEffect(() => {
    if (!isAnswered || answered === "blank") return;
    const chosen = optionsRef.current?.querySelector(`[data-value="${answered}"]`);
    if (!chosen) return;
    if (answered === question.answer) feedbackCorrect(chosen);
    else feedbackWrong(chosen);
  }, [isAnswered, answered, question.answer]);

  // Atalhos de teclado
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isAnswered || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      const k = e.key.toUpperCase();
      if (k === "0") return onAnswer("blank");
      if (question.type === "A") {
        if (k === "C") onAnswer("C");
        else if (k === "E") onAnswer("E");
        else if (k === "B") onAnswer("blank");
      } else {
        const i = ["1", "2", "3", "4"].indexOf(k);
        const letter = i >= 0 ? LETTERS[i] : (LETTERS as readonly string[]).includes(k) ? (k as (typeof LETTERS)[number]) : null;
        if (letter) onAnswer(letter);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [question, isAnswered, onAnswer]);

  const optionState = (value: string) => {
    if (!isAnswered) return "idle";
    if (value === question.answer) return "correct";
    if (value === answered) return "wrong";
    return "dim";
  };

  const optionClass = (state: string) =>
    cn(
      "group relative flex w-full items-start gap-3 rounded-xl border-2 p-4 text-left text-[15px] leading-relaxed transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      state === "idle" && "border-border bg-card hover:border-primary hover:bg-secondary/60",
      state === "correct" && "border-success bg-success/10",
      state === "wrong" && "border-destructive bg-destructive/10",
      state === "dim" && "border-border bg-card opacity-60",
    );

  const w = SCORE_WEIGHTS[question.type];
  const topic = topicById(question.topic);

  return (
    <Card
      ref={cardRef}
      tabIndex={-1}
      aria-labelledby={`q-${question.id}-statement`}
      className="overflow-hidden outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
    >
      {/* Cabeçalho */}
      <div className="flex flex-wrap items-center gap-2 border-b bg-secondary/50 px-5 py-3">
        <span className="text-sm font-bold tabular-nums">
          Item {index + 1} <span className="font-normal text-muted-foreground">de {total}</span>
        </span>
        <Badge variant={question.discipline === "filosofia" ? "default" : "accent"}>{DISCIPLINE_LABEL[question.discipline]}</Badge>
        <Badge variant="outline">{topic.label}</Badge>
        <Badge variant="secondary" title="Pontuação PAS">
          Tipo {question.type} · {formatWeight(w.correct)} / {formatWeight(w.wrong)}
        </Badge>
        {question.generated && <Badge variant="warning">Gerada pelo Claude</Badge>}
        {onRead && (
          <Button variant="ghost" size="sm" className="ml-auto" onClick={onRead} aria-label="Ouvir a questão">
            <Headphones /> Ouvir
          </Button>
        )}
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {/* Texto-base */}
        <figure className="rounded-xl border-l-4 border-accent bg-muted/60 p-4">
          <blockquote className="font-serif text-[15px] italic leading-relaxed">{question.baseText}</blockquote>
          <figcaption className="mt-2 text-xs text-muted-foreground">{question.baseSource}</figcaption>
        </figure>

        <p className="text-sm text-muted-foreground">
          {question.type === "A"
            ? "Julgue o item a seguir, com base no texto e em seus conhecimentos."
            : "Com base no texto, responda à questão."}
        </p>

        {/* Enunciado */}
        <p id={`q-${question.id}-statement`} className="text-lg font-semibold leading-relaxed text-balance">
          {question.statement}
        </p>

        {/* Alternativas */}
        <div ref={optionsRef} role="group" aria-label="Alternativas" className="space-y-3">
          {question.type === "A" ? (
            <div className="grid grid-cols-2 gap-3">
              {(["C", "E"] as const).map((v) => {
                const st = optionState(v);
                return (
                  <button
                    key={v}
                    type="button"
                    data-option
                    data-value={v}
                    disabled={isAnswered}
                    aria-pressed={answered === v}
                    onClick={() => onAnswer(v)}
                    className={cn(optionClass(st), "min-h-16 items-center justify-center text-base font-bold")}
                  >
                    {v === "C" ? <Check className="size-5" aria-hidden /> : <X className="size-5" aria-hidden />}
                    {v === "C" ? "Certo" : "Errado"}
                    <kbd className="ml-1 hidden rounded border px-1.5 text-xs font-normal text-muted-foreground sm:inline">{v}</kbd>
                  </button>
                );
              })}
            </div>
          ) : (
            question.options.map((opt, i) => {
              const v = LETTERS[i];
              const st = optionState(v);
              return (
                <button
                  key={v}
                  type="button"
                  data-option
                  data-value={v}
                  disabled={isAnswered}
                  aria-pressed={answered === v}
                  onClick={() => onAnswer(v)}
                  className={optionClass(st)}
                >
                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-lg border-2 text-sm font-bold",
                      st === "correct" && "border-success bg-success text-success-foreground",
                      st === "wrong" && "border-destructive bg-destructive text-destructive-foreground",
                      st === "idle" && "group-hover:border-primary",
                    )}
                    aria-hidden
                  >
                    {v}
                  </span>
                  <span className="pt-0.5">
                    <span className="sr-only">Alternativa {v}: </span>
                    {opt}
                  </span>
                  {st === "correct" && <span className="sr-only"> (gabarito)</span>}
                  {st === "wrong" && <span className="sr-only"> (sua resposta, incorreta)</span>}
                </button>
              );
            })
          )}

          <button
            type="button"
            data-option
            data-value="blank"
            disabled={isAnswered}
            onClick={() => onAnswer("blank")}
            className={cn(
              "flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-foreground disabled:opacity-60",
              answered === "blank" && "border-warning text-foreground",
            )}
          >
            <CircleSlash className="size-4" aria-hidden />
            Não sei — deixar em branco (0 ponto)
            <kbd className="hidden rounded border px-1.5 text-xs sm:inline">0</kbd>
          </button>
        </div>
      </div>
    </Card>
  );
}
