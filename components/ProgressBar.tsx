"use client";

import { Progress } from "./ui/progress";
import type { AnswerRecord } from "@/lib/quiz-engine";
import { cn } from "@/lib/utils";

interface Props {
  index: number;
  total: number;
  records: AnswerRecord[];
}

/** Barra de progresso + trilha de bolinhas coloridas por resultado. */
export function ProgressBar({ index, total, records }: Props) {
  const done = records.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">Progresso</span>
        <span className="tabular-nums text-muted-foreground">
          {done}/{total} respondidas
        </span>
      </div>
      <Progress value={pct} aria-label={`Progresso: ${done} de ${total} questões respondidas`} />
      {total <= 40 && (
        <ol className="flex flex-wrap gap-1.5" aria-label="Situação de cada questão">
          {Array.from({ length: total }, (_, i) => {
            const r = records[i];
            const state: string = r?.status ?? (i === index ? "current" : "todo");
            const label = ({ correct: "certa", wrong: "errada", blank: "em branco", current: "atual", todo: "não respondida" } as Record<string, string>)[state];
            return (
              <li
                key={i}
                aria-label={`Questão ${i + 1}: ${label}`}
                className={cn(
                  "size-3 rounded-full",
                  state === "correct" && "bg-success",
                  state === "wrong" && "bg-destructive",
                  state === "blank" && "bg-warning",
                  state === "current" && "bg-primary ring-2 ring-primary/30 ring-offset-1 ring-offset-background",
                  state === "todo" && "bg-secondary",
                )}
              />
            );
          })}
        </ol>
      )}
    </div>
  );
}
