/**
 * Valida o banco de questões: contagens, gabaritos, armadilhas e tamanho do texto-base.
 * Uso: npm run validate:content
 */
import { QUESTIONS, TOPICS, TRAP_LABEL, WORKS, type TrapType } from "../lib/pas-content";
import { computeScore, buildRecord, SCORE_WEIGHTS, selectQuestions } from "../lib/quiz-engine";

const errors: string[] = [];
const warn: string[] = [];
const ids = new Set<string>();

for (const q of QUESTIONS) {
  if (ids.has(q.id)) errors.push(`ID duplicado: ${q.id}`);
  ids.add(q.id);
  const topic = TOPICS.find((t) => t.id === q.topic);
  if (!topic) errors.push(`${q.id}: tópico inexistente ${q.topic}`);
  else if (topic.discipline !== q.discipline) errors.push(`${q.id}: disciplina não bate com o tópico`);
  if (q.workId && !WORKS.some((w) => w.id === q.workId)) errors.push(`${q.id}: obra inexistente ${q.workId}`);
  if (q.traps.length === 0) errors.push(`${q.id}: sem armadilha`);
  for (const t of q.traps) if (!(t in TRAP_LABEL)) errors.push(`${q.id}: armadilha inválida ${t}`);
  if (q.type === "A" && !["C", "E"].includes(q.answer)) errors.push(`${q.id}: gabarito tipo A inválido`);
  if (q.type === "C") {
    if (q.options.length !== 4) errors.push(`${q.id}: tipo C precisa de 4 opções`);
    if (!["A", "B", "C", "D"].includes(q.answer)) errors.push(`${q.id}: gabarito tipo C inválido`);
  }
  const words = q.baseText.split(/\s+/).length;
  if (words < 8 || words > 75) warn.push(`${q.id}: texto-base com ${words} palavras (ideal: 2–4 linhas)`);
  for (const f of ["statement", "explanation", "trapExplanation", "baseSource"] as const) if (!q[f].trim()) errors.push(`${q.id}: campo vazio ${f}`);
}

const fil = QUESTIONS.filter((q) => q.discipline === "filosofia").length;
const soc = QUESTIONS.filter((q) => q.discipline === "sociologia").length;
if (QUESTIONS.length !== 30) errors.push(`Esperadas 30 questões, há ${QUESTIONS.length}`);
if (fil !== 15 || soc !== 15) errors.push(`Esperado 15/15, há Filosofia=${fil}, Sociologia=${soc}`);

const required: TrapType[] = ["absoluta", "causa-efeito", "troca-sujeito", "conceito-invertido", "etnocentrismo-relativismo"];
for (const t of required) if (!QUESTIONS.some((q) => q.traps.includes(t))) errors.push(`Armadilha obrigatória ausente: ${t}`);
for (const t of TOPICS) if (!QUESTIONS.some((q) => q.topic === t.id)) warn.push(`Tópico sem questões: ${t.id}`);

// Sanidade da engine de pontuação
const a = QUESTIONS.find((q) => q.type === "A")!;
const c = QUESTIONS.find((q) => q.type === "C")!;
const wrongA = a.answer === "C" ? "E" : "C";
const wrongC = c.answer === "A" ? "B" : "A";
const s = computeScore([buildRecord(a, a.answer, 0), buildRecord(a, wrongA, 0), buildRecord(c, c.answer, 0), buildRecord(c, wrongC, 0), buildRecord(c, "blank", 0)]);
const expected = SCORE_WEIGHTS.A.correct + SCORE_WEIGHTS.A.wrong + SCORE_WEIGHTS.C.correct + SCORE_WEIGHTS.C.wrong;
if (Math.abs(s.points - expected) > 1e-9 || Math.abs(expected - 1.18) > 1e-9) errors.push(`Pontuação incorreta: ${s.points} (esperado 1,18)`);
if (selectQuestions({ count: 10, seed: 1 }).length !== 10) errors.push("selectQuestions(count=10) não retornou 10 itens");
if (new Set(selectQuestions({ seed: 7 }).map((q) => q.id)).size !== 30) errors.push("selectQuestions duplicou ou perdeu itens");

const typeA = QUESTIONS.filter((q) => q.type === "A");
const certos = typeA.filter((q) => q.answer === "C").length;
const trapCount = Object.fromEntries(required.map((t) => [t, QUESTIONS.filter((q) => q.traps.includes(t)).length]));

console.log(`Questões: ${QUESTIONS.length} (Filosofia ${fil} · Sociologia ${soc})`);
console.log(`Tipo A: ${typeA.length} (Certo ${certos} · Errado ${typeA.length - certos}) · Tipo C: ${QUESTIONS.length - typeA.length}`);
console.log("Armadilhas:", trapCount);
for (const w of warn) console.warn("⚠", w);
if (errors.length) {
  for (const e of errors) console.error("✖", e);
  process.exit(1);
}
console.log("✔ Banco de questões válido.");
