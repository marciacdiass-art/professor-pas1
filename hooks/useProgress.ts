"use client";

/**
 * Progresso persistido do aluno (localStorage via lib/storage.ts).
 * Guarda: último status por questão, histórico de sessões e questões geradas pelo Claude.
 */
import { useEffect, useState } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Question } from "@/lib/pas-content";
import type { AnswerRecord, AnswerStatus } from "@/lib/quiz-engine";
import { safeStorage, STORAGE_KEYS } from "@/lib/storage";
import type { QuizMode } from "@/lib/quiz-store";

export interface SessionSummary {
  id: string;
  mode: QuizMode;
  finishedAt: number;
  durationMs: number;
  records: AnswerRecord[];
}

interface ProgressState {
  lastStatus: Record<string, AnswerStatus>;
  sessions: SessionSummary[];
  generated: Question[];
  saveSession: (s: SessionSummary) => void;
  addGenerated: (qs: Question[]) => void;
  clearGenerated: () => void;
  resetAll: () => void;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      lastStatus: {},
      sessions: [],
      generated: [],
      saveSession: (s) =>
        set((st) => {
          const lastStatus = { ...st.lastStatus };
          for (const r of s.records) lastStatus[r.questionId] = r.status;
          // mantém as 30 sessões mais recentes
          return { lastStatus, sessions: [s, ...st.sessions.filter((x) => x.id !== s.id)].slice(0, 30) };
        }),
      addGenerated: (qs) =>
        set((st) => {
          const ids = new Set(st.generated.map((q) => q.id));
          return { generated: [...st.generated, ...qs.filter((q) => !ids.has(q.id))].slice(-60) };
        }),
      clearGenerated: () => set({ generated: [] }),
      resetAll: () => set({ lastStatus: {}, sessions: [], generated: [] }),
    }),
    { name: STORAGE_KEYS.progress, storage: createJSONStorage(() => safeStorage), version: 1 },
  ),
);

/** IDs com último status ≠ correto (erradas ou em branco). */
export function selectWrongIds(s: Pick<ProgressState, "lastStatus">): string[] {
  return Object.entries(s.lastStatus)
    .filter(([, st]) => st !== "correct")
    .map(([id]) => id);
}

export function useWrongIds(): string[] {
  const lastStatus = useProgress((s) => s.lastStatus);
  return selectWrongIds({ lastStatus });
}

/** Evita mismatch de hidratação: true após o persist carregar do storage. */
export function useProgressHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    if (useProgress.persist.hasHydrated()) setHydrated(true);
    return useProgress.persist.onFinishHydration(() => setHydrated(true));
  }, []);
  return hydrated;
}
