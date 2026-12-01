/**
 * Engine de quiz — funções PURAS (sem React, sem window).
 * Regras de pontuação do PAS/UnB (Cebraspe):
 *   Tipo A (Certo/Errado):   acerto +0,8850 · erro −0,8850 · em branco 0
 *   Tipo C (Múltipla esc.):  acerto +1,7700 · erro −0,5900 · em branco 0
 */
import {
  QUESTIONS,
  TOPICS,
  type Discipline,
  type Question,
  type QuestionType,
  type TopicId,
  type TrapType,
  type TypeAAnswer,
  type TypeCAnswer,
} from "./pas-content";

export const SCORE_WEIGHTS: Record<QuestionType, { correct: number; wrong: number }> = {
  A: { correct: 0.885, wrong: -0.885 },
  C: { correct: 1.77, wrong: -0.59 },
};

export type UserAnswer = TypeAAnswer | TypeCAnswer | "blank";
export type AnswerStatus = "correct" | "wrong" | "blank";

export interface AnswerRecord {
  questionId: string;
  topic: TopicId;
  discipline: Discipline;
  type: QuestionType;
  answer: UserAnswer;
  status: AnswerStatus;
  points: number;
  traps: TrapType[];
  /** ms gastos na questão */
  timeMs: number;
}

export interface TopicScore {
  topic: TopicId;
  correct: number;
  wrong: number;
  blank: number;
  points: number;
  maxPoints: number;
}

export interface SessionScore {
  points: number;
  maxPoints: number;
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  /** acertos / respondidas (sem brancos), 0–1 */
  accuracy: number;
  byTopic: TopicScore[];
  byDiscipline: Record<Discipline, { points: number; maxPoints: number; correct: number; answered: number }>;
  /** armadilhas em que o aluno caiu (contagem) */
  trapsFallen: Partial<Record<TrapType, number>>;
}

export interface SelectOptions {
  topics?: TopicId[];
  disciplines?: Discipline[];
  ids?: string[];
  types?: QuestionType[];
  count?: number;
  shuffle?: boolean;
  /** semente opcional para embaralhamento reprodutível (testes) */
  seed?: number;
  /** banco alternativo (ex.: banco + questões geradas) */
  pool?: Question[];
}

/** PRNG determinístico (mulberry32) para embaralhamento reprodutível. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher–Yates; não altera o array original. */
export function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Seleciona questões por tópico/disciplina/tipo/ids. Quando há vários tópicos e `count`,
 * intercala tópicos (round-robin) para garantir cobertura equilibrada.
 */
export function selectQuestions(opts: SelectOptions = {}): Question[] {
  const pool = opts.pool ?? QUESTIONS;
  const rng = opts.seed !== undefined ? mulberry32(opts.seed) : Math.random;
  let list = pool.filter(
    (q) =>
      (!opts.ids || opts.ids.includes(q.id)) &&
      (!opts.topics || opts.topics.length === 0 || opts.topics.includes(q.topic)) &&
      (!opts.disciplines || opts.disciplines.length === 0 || opts.disciplines.includes(q.discipline)) &&
      (!opts.types || opts.types.length === 0 || opts.types.includes(q.type)),
  );
  if (opts.ids) {
    // preserva a ordem pedida
    list = opts.ids.map((id) => list.find((q) => q.id === id)).filter((q): q is Question => Boolean(q));
  }
  if (opts.shuffle !== false) list = shuffle(list, rng);
  if (!opts.count || opts.count >= list.length) return list;

  // round-robin entre tópicos para cobertura equilibrada
  const byTopic = new Map<TopicId, Question[]>();
  for (const q of list) byTopic.set(q.topic, [...(byTopic.get(q.topic) ?? []), q]);
  const buckets = shuffle([...byTopic.values()], rng);
  const out: Question[] = [];
  while (out.length < opts.count) {
    let added = false;
    for (const b of buckets) {
      const next = b.shift();
      if (next) {
        out.push(next);
        added = true;
        if (out.length === opts.count) break;
      }
    }
    if (!added) break;
  }
  return out;
}

export function isCorrect(q: Question, answer: UserAnswer): boolean {
  return answer !== "blank" && answer === q.answer;
}

export function gradeAnswer(q: Question, answer: UserAnswer): { status: AnswerStatus; points: number } {
  if (answer === "blank") return { status: "blank", points: 0 };
  const w = SCORE_WEIGHTS[q.type];
  return isCorrect(q, answer) ? { status: "correct", points: w.correct } : { status: "wrong", points: w.wrong };
}

export function buildRecord(q: Question, answer: UserAnswer, timeMs: number): AnswerRecord {
  const { status, points } = gradeAnswer(q, answer);
  return {
    questionId: q.id,
    topic: q.topic,
    discipline: q.discipline,
    type: q.type,
    answer,
    status,
    points,
    traps: q.traps,
    timeMs,
  };
}

export function computeScore(records: AnswerRecord[]): SessionScore {
  const byTopicMap = new Map<TopicId, TopicScore>();
  const byDiscipline: SessionScore["byDiscipline"] = {
    filosofia: { points: 0, maxPoints: 0, correct: 0, answered: 0 },
    sociologia: { points: 0, maxPoints: 0, correct: 0, answered: 0 },
  };
  const trapsFallen: SessionScore["trapsFallen"] = {};
  let points = 0;
  let maxPoints = 0;
  let correct = 0;
  let wrong = 0;
  let blank = 0;

  for (const r of records) {
    const max = SCORE_WEIGHTS[r.type].correct;
    points += r.points;
    maxPoints += max;
    const t = byTopicMap.get(r.topic) ?? { topic: r.topic, correct: 0, wrong: 0, blank: 0, points: 0, maxPoints: 0 };
    t.points += r.points;
    t.maxPoints += max;
    const d = byDiscipline[r.discipline];
    d.points += r.points;
    d.maxPoints += max;
    if (r.status === "correct") {
      correct++;
      t.correct++;
      d.correct++;
      d.answered++;
    } else if (r.status === "wrong") {
      wrong++;
      t.wrong++;
      d.answered++;
      for (const trap of r.traps) trapsFallen[trap] = (trapsFallen[trap] ?? 0) + 1;
    } else {
      blank++;
      t.blank++;
    }
    byTopicMap.set(r.topic, t);
  }

  const order = TOPICS.map((t) => t.id);
  const byTopic = [...byTopicMap.values()].sort((a, b) => order.indexOf(a.topic) - order.indexOf(b.topic));
  const answered = correct + wrong;
  return {
    points,
    maxPoints,
    correct,
    wrong,
    blank,
    total: records.length,
    accuracy: answered ? correct / answered : 0,
    byTopic,
    byDiscipline,
    trapsFallen,
  };
}

/** Formata a nota no padrão brasileiro com 4 casas (ex.: "−0,8850"). */
export function formatScore(n: number, digits = 4): string {
  const s = Math.abs(n).toLocaleString("pt-BR", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  if (Math.abs(n) < 1e-9) return s;
  return n < 0 ? `−${s}` : `+${s}`;
}

/** Tópicos mais fracos (pior aproveitamento), para sugestão de estudo. */
export function weakestTopics(score: SessionScore, limit = 3): TopicScore[] {
  return score.byTopic
    .filter((t) => t.wrong + t.blank > 0)
    .sort((a, b) => a.points / a.maxPoints - b.points / b.maxPoints)
    .slice(0, limit);
}

/**
 * Estratégia de chute do PAS: no Tipo A, com probabilidade p de acerto, o valor esperado é
 * p·0,885 − (1−p)·0,885 → só vale a pena responder se p > 50%.
 * No Tipo C, valor esperado = p·1,77 − (1−p)·0,59 → vale a pena se p > 25%.
 */
export function shouldAnswer(type: QuestionType, confidence: number): boolean {
  const w = SCORE_WEIGHTS[type];
  return confidence * w.correct + (1 - confidence) * w.wrong > 0;
}

export function wrongQuestionIds(records: AnswerRecord[]): string[] {
  return records.filter((r) => r.status !== "correct").map((r) => r.questionId);
}
