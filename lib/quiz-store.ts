"use client";

import { create } from "zustand";
import type { Question } from "./pas-content";
import { buildRecord, type AnswerRecord, type UserAnswer } from "./quiz-engine";

export type QuizMode = "padrao" | "maratona" | "erradas" | "gerado" | "obra" | "simulado";

interface QuizState {
  mode: QuizMode;
  questions: Question[];
  index: number;
  records: AnswerRecord[];
  /** resposta da questão atual (null = ainda não respondeu) */
  current: UserAnswer | null;
  startedAt: number;
  questionStartedAt: number;
  finishedAt: number | null;
  start: (questions: Question[], mode: QuizMode) => void;
  answer: (a: UserAnswer) => AnswerRecord | null;
  next: () => void;
  finish: () => void;
  reset: () => void;
}

export const useQuizStore = create<QuizState>((set, get) => ({
  mode: "padrao",
  questions: [],
  index: 0,
  records: [],
  current: null,
  startedAt: 0,
  questionStartedAt: 0,
  finishedAt: null,
  start: (questions, mode) => {
    const now = Date.now();
    set({ questions, mode, index: 0, records: [], current: null, startedAt: now, questionStartedAt: now, finishedAt: null });
  },
  answer: (a) => {
    const { questions, index, current, questionStartedAt, records } = get();
    const q = questions[index];
    if (!q || current !== null) return null;
    const rec = buildRecord(q, a, Date.now() - questionStartedAt);
    set({ current: a, records: [...records, rec] });
    return rec;
  },
  next: () => {
    const { index, questions } = get();
    if (index + 1 >= questions.length) return get().finish();
    set({ index: index + 1, current: null, questionStartedAt: Date.now() });
  },
  finish: () => set({ finishedAt: Date.now() }),
  reset: () => set({ questions: [], index: 0, records: [], current: null, finishedAt: null }),
}));
