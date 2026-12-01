"use client";

import { useEffect, useState } from "react";
import { Timer as TimerIcon } from "lucide-react";

/** Cronômetro opcional (tempo da sessão e da questão atual). */
export function Timer({ startedAt, questionStartedAt, paused }: { startedAt: number; questionStartedAt: number; paused?: boolean }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [paused]);
  const fmt = (ms: number) => {
    const s = Math.max(0, Math.floor(ms / 1000));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  };
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 text-sm" role="timer" aria-live="off">
      <TimerIcon className="size-5 text-primary" aria-hidden />
      <div>
        <p className="font-mono text-lg font-bold tabular-nums">{fmt(now - startedAt)}</p>
        <p className="text-xs text-muted-foreground">nesta questão: {fmt(now - questionStartedAt)}</p>
      </div>
    </div>
  );
}
