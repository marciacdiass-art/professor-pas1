"use client";

/**
 * Orquestra o quiz: engine (puro) + store da sessão + reações/fala do avatar + LLM.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { teacherSay, teacherStop } from "./useAvatarLipSync";
import { useProgress } from "./useProgress";
import { useAvatarStore } from "@/lib/avatar-store";
import { QUESTIONS, TRAP_LABEL, type Question } from "@/lib/pas-content";
import type { AnswerRecord, UserAnswer } from "@/lib/quiz-engine";
import { useQuizStore } from "@/lib/quiz-store";

const PRAISE = [
  "Isso! Você não caiu na armadilha.",
  "Mandou bem! Leitura atenta é metade da prova.",
  "Certíssimo! É assim que se pontua no PAS.",
  "Boa! Esse raciocínio vale ponto na UnB.",
];
const COMFORT = [
  "Quase! Essa é uma pegadinha clássica do Cebraspe.",
  "Opa, essa enganou. Vamos entender o porquê.",
  "Calma, errar aqui é melhor que errar na prova. Olha só:",
];

const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

export type ExplainStatus = "idle" | "loading" | "streaming" | "done" | "error";

export function useQuiz() {
  const router = useRouter();
  const quiz = useQuizStore();
  const saveSession = useProgress((s) => s.saveSession);
  const [teacherText, setTeacherText] = useState("");
  const [explainStatus, setExplainStatus] = useState<ExplainStatus>("idle");
  const [explainError, setExplainError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const question: Question | undefined = quiz.questions[quiz.index];
  const lastRecord: AnswerRecord | undefined = quiz.current !== null ? quiz.records[quiz.records.length - 1] : undefined;

  // Ao entrar numa questão: avatar "aponta" para ela.
  useEffect(() => {
    if (!question) return;
    useAvatarStore.getState().setMood("pointing", 1800);
    setTeacherText("");
    setExplainStatus("idle");
    setExplainError(null);
    abortRef.current?.abort();
  }, [question?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => abortRef.current?.abort(), []);

  const answer = useCallback(
    (a: UserAnswer) => {
      const rec = useQuizStore.getState().answer(a);
      if (!rec || !question) return rec;
      if (rec.status === "correct") {
        void teacherSay(pick(PRAISE), {
          mood: "happy",
          after: "happy",
          clipKey: "acerto",
        }).then(() => useAvatarStore.getState().setMood("idle", 0));
      } else if (rec.status === "wrong") {
        const trap = TRAP_LABEL[question.traps[0]].label;
        void teacherSay(`${pick(COMFORT)} A armadilha aqui é: ${trap.toLowerCase()}.`, {
          mood: "thinking",
          after: "thinking",
          clipKey: "erro",
        });
      } else {
        void teacherSay("Deixar em branco não tira ponto. Às vezes é a melhor estratégia. Veja a explicação.", {
          mood: "neutral",
          clipKey: "branco",
        });
      }
      return rec;
    },
    [question],
  );

  /** Pede ao Claude uma explicação personalizada (streaming). */
  const askTeacher = useCallback(
    async (followUp?: string) => {
      if (!question || quiz.current === null) return;
      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      setTeacherText("");
      setExplainError(null);
      setExplainStatus("loading");
      useAvatarStore.getState().setMood("thinking");
      try {
        const res = await fetch("/api/explain", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question, studentAnswer: quiz.current, followUp }),
          signal: ctrl.signal,
        });
        if (!res.ok || !res.body) {
          const data = (await res.json().catch(() => null)) as { error?: string } | null;
          throw new Error(data?.error ?? "Não consegui falar com o professor agora.");
        }
        setExplainStatus("streaming");
        useAvatarStore.getState().setMood("neutral");
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let full = "";
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          full += decoder.decode(value, { stream: true });
          setTeacherText(full);
        }
        setExplainStatus("done");
        void teacherSay(full, { mood: "neutral", holdCaptionMs: 1500 });
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setExplainStatus("error");
        setExplainError((err as Error).message);
        useAvatarStore.getState().setMood("idle");
      }
    },
    [question, quiz.current], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const readQuestion = useCallback(() => {
    if (!question) return;
    const opts =
      question.type === "C"
        ? " " + question.options.map((o, i) => `Opção ${"ABCD"[i]}: ${o}`).join(" ")
        : " Certo ou errado?";
    void teacherSay(`${question.baseText} ${question.statement}${opts}`, { mood: "pointing", after: "idle", holdCaptionMs: 800 });
  }, [question]);

  const finishSession = useCallback(() => {
    const st = useQuizStore.getState();
    st.finish();
    const id = `s-${Date.now().toString(36)}`;
    saveSession({ id, mode: st.mode, finishedAt: Date.now(), durationMs: Date.now() - st.startedAt, records: st.records });
    teacherStop();
    router.push(`/resultado?sessao=${id}`);
  }, [router, saveSession]);

  const next = useCallback(() => {
    abortRef.current?.abort();
    teacherStop();
    const st = useQuizStore.getState();
    if (st.index + 1 >= st.questions.length) return finishSession();
    st.next();
  }, [finishSession]);

  return {
    ...quiz,
    question,
    lastRecord,
    total: quiz.questions.length,
    answer,
    next,
    finishSession,
    askTeacher,
    readQuestion,
    teacherText,
    explainStatus,
    explainError,
  };
}

/** Banco completo disponível (estático + gerado pelo Claude). */
export function useQuestionPool(): Question[] {
  const generated = useProgress((s) => s.generated);
  return generated.length ? [...QUESTIONS, ...generated] : QUESTIONS;
}
