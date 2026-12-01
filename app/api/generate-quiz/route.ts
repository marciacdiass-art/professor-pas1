/**
 * POST /api/generate-quiz — gera novas questões no formato PAS com o Claude.
 * Body: { topics?: TopicId[], count?: 1–10 (padrão 5), type?: "A" | "C" | "misto" }
 * Resposta: { questions: Question[] } (validadas e normalizadas). Erros: { error }.
 */
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { CLAUDE_MODEL, FALLBACK_BETA, GENERATE_SYSTEM, getAnthropic, hasAnthropicKey } from "@/lib/anthropic";
import { QUESTIONS, TOPICS, type Question, type TopicId, type TrapType } from "@/lib/pas-content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 120;

const TOPIC_IDS = TOPICS.map((t) => t.id) as [TopicId, ...TopicId[]];
const TRAP_IDS = ["absoluta", "causa-efeito", "troca-sujeito", "conceito-invertido", "etnocentrismo-relativismo"] as const satisfies readonly TrapType[];

const BodySchema = z.object({
  topics: z.array(z.enum(TOPIC_IDS)).max(TOPIC_IDS.length).optional(),
  count: z.number().int().min(1).max(10).default(5),
  type: z.enum(["A", "C", "misto"]).default("misto"),
});

/** Esquema da saída estruturada (sem restrições de tamanho: validamos depois). */
const GeneratedItem = z.object({
  topic: z.enum(TOPIC_IDS),
  type: z.enum(["A", "C"]),
  baseText: z.string(),
  baseSource: z.string(),
  statement: z.string(),
  options: z.array(z.string()),
  answer: z.enum(["C", "E", "A", "B", "D"]),
  explanation: z.string(),
  traps: z.array(z.enum(TRAP_IDS)),
  trapExplanation: z.string(),
  difficulty: z.enum(["1", "2", "3"]),
});
const OutputSchema = z.object({ questions: z.array(GeneratedItem) });
type GeneratedItem = z.infer<typeof GeneratedItem>;

/** Garante coerência com o domínio; descarta itens malformados. */
function normalizeGeneratedQuestion(g: GeneratedItem, i: number): Question | null {
  const topic = TOPICS.find((t) => t.id === g.topic);
  if (!topic || g.traps.length === 0) return null;
  if (!g.baseText.trim() || !g.statement.trim() || !g.explanation.trim()) return null;
  const base = {
    id: `gen-${Date.now().toString(36)}-${i}-${Math.random().toString(36).slice(2, 6)}`,
    discipline: topic.discipline,
    topic: topic.id,
    baseText: g.baseText.trim(),
    baseSource: g.baseSource.trim() || "Texto-base elaborado para fins didáticos.",
    statement: g.statement.trim(),
    explanation: g.explanation.trim(),
    traps: [...new Set(g.traps)],
    trapExplanation: g.trapExplanation.trim(),
    difficulty: Number(g.difficulty) as 1 | 2 | 3,
    generated: true,
  };
  if (g.type === "A") {
    if (g.answer !== "C" && g.answer !== "E") return null;
    return { ...base, type: "A", answer: g.answer };
  }
  if (g.options.length !== 4 || g.options.some((o) => !o.trim())) return null;
  if (!["A", "B", "C", "D"].includes(g.answer)) return null;
  const [a, b, c, d] = g.options.map((o) => o.trim());
  return { ...base, type: "C", options: [a, b, c, d], answer: g.answer as "A" | "B" | "C" | "D" };
}

export async function POST(req: Request) {
  if (!hasAnthropicKey()) {
    return Response.json(
      { error: "A geração de questões por IA não está configurada neste servidor (falta ANTHROPIC_API_KEY)." },
      { status: 503 },
    );
  }

  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await req.json().catch(() => ({})));
  } catch {
    return Response.json({ error: "Parâmetros inválidos." }, { status: 400 });
  }

  const topics = body.topics?.length ? body.topics : TOPIC_IDS;
  const labels = TOPICS.filter((t) => topics.includes(t.id)).map((t) => `${t.id} (${t.label})`);
  // Exemplos reais do banco ajudam a manter o estilo (2 por tipo, dos tópicos pedidos se houver).
  const examples = [
    ...QUESTIONS.filter((q) => q.type === "A" && topics.includes(q.topic)).slice(0, 2),
    ...QUESTIONS.filter((q) => q.type === "C" && topics.includes(q.topic)).slice(0, 1),
  ];
  const examplesText = JSON.stringify(
    examples.map(({ id: _id, discipline: _d, workId: _w, ...rest }) => rest),
    null,
    2,
  );

  const typeRule =
    body.type === "misto" ? "Misture Tipo A (cerca de 60%) e Tipo C." : `Todos os itens devem ser do Tipo ${body.type}.`;

  try {
    const client = getAnthropic();
    const response = await client.beta.messages.parse({
      model: CLAUDE_MODEL,
      max_tokens: 16000,
      betas: [FALLBACK_BETA],
      fallbacks: "default",
      output_config: { effort: "medium", format: betaZodOutputFormat(OutputSchema) },
      system: [{ type: "text", text: GENERATE_SYSTEM, cache_control: { type: "ephemeral" } }],
      messages: [
        {
          role: "user",
          content: `Crie ${body.count} item(ns) inédito(s) sobre: ${labels.join("; ")}.
${typeRule}
Distribua entre os tópicos pedidos e use armadilhas variadas.

Exemplos do estilo esperado (NÃO repita):
${examplesText}`,
        },
      ],
    });

    if (response.stop_reason === "refusal") {
      return Response.json({ error: "Não foi possível gerar questões para esse pedido." }, { status: 422 });
    }
    const parsed = OutputSchema.safeParse(response.parsed_output);
    if (!parsed.success) {
      return Response.json({ error: "A resposta do modelo veio em formato inesperado. Tente novamente." }, { status: 502 });
    }
    const questions = parsed.data.questions
      .map((g, i) => normalizeGeneratedQuestion(g, i))
      .filter((q): q is Question => q !== null)
      .slice(0, body.count);
    if (!questions.length) {
      return Response.json({ error: "Nenhuma questão válida foi gerada. Tente novamente." }, { status: 502 });
    }
    return Response.json({ questions }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[api/generate-quiz]", err);
    if (err instanceof Anthropic.RateLimitError) {
      return Response.json({ error: "Muitos pedidos agora. Tente em alguns segundos." }, { status: 429 });
    }
    if (err instanceof Anthropic.AuthenticationError) {
      return Response.json({ error: "Chave da API inválida no servidor." }, { status: 500 });
    }
    if (err instanceof Anthropic.APIError) {
      return Response.json({ error: "O serviço de IA está indisponível no momento." }, { status: 502 });
    }
    return Response.json({ error: "Erro inesperado ao gerar questões." }, { status: 500 });
  }
}
