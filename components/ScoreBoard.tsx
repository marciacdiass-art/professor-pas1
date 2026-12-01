"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2, CircleSlash, XCircle } from "lucide-react";
import { countUp } from "@/lib/motion";
import { computeScore, formatScore, type AnswerRecord } from "@/lib/quiz-engine";
import { cn } from "@/lib/utils";

interface Props {
  records: AnswerRecord[];
  compact?: boolean;
  className?: string;
}

/** Placar PAS em tempo real (nota líquida com pesos oficiais). */
export function ScoreBoard({ records, compact, className }: Props) {
  const s = computeScore(records);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!compact && ref.current) countUp(ref.current, s.points, (n) => formatScore(n));
  }, [compact, s.points]);

  return (
    <div className={cn("rounded-2xl border bg-card p-4", className)} aria-label="Placar">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Nota PAS (líquida)</p>
      <p className={cn("font-mono font-bold tabular-nums", compact ? "text-2xl" : "text-4xl", s.points < 0 && "text-destructive")}>
        <span ref={ref}>{formatScore(s.points)}</span>
      </p>
      <p className="text-xs text-muted-foreground">máximo possível nesta sessão: {formatScore(s.maxPoints)}</p>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
        <div className="rounded-lg bg-success/10 p-2">
          <dt className="flex items-center justify-center gap-1 text-xs"><CheckCircle2 className="size-3.5 text-success" aria-hidden /> Certas</dt>
          <dd className="text-lg font-bold tabular-nums">{s.correct}</dd>
        </div>
        <div className="rounded-lg bg-destructive/10 p-2">
          <dt className="flex items-center justify-center gap-1 text-xs"><XCircle className="size-3.5 text-destructive" aria-hidden /> Erradas</dt>
          <dd className="text-lg font-bold tabular-nums">{s.wrong}</dd>
        </div>
        <div className="rounded-lg bg-warning/10 p-2">
          <dt className="flex items-center justify-center gap-1 text-xs"><CircleSlash className="size-3.5 text-warning" aria-hidden /> Branco</dt>
          <dd className="text-lg font-bold tabular-nums">{s.blank}</dd>
        </div>
      </dl>
    </div>
  );
}
