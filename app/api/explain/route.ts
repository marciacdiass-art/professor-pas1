/**
 * POST /api/explain — explicação personalizada do Claude em STREAMING de texto.
 * Body: { question: Question, studentAnswer: "C"|"E"|"A".."D"|"blank", followUp?: string }
 * Resposta: text/plain (UTF-8) em chunks. Erros: JSON { error }.
 */
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { CLAUDE_MODEL, EXPLAIN_SYSTEM, FALLBACK_BETA, getAnthropic, hasAnthropicKey } from "@/lib/anthropic";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const QuestionSchema = z.object({
  id: z.string().max(80),
  type: z.enum(["A", "C"]),
  baseText: z.string().max(1500),
  statement: z.string().max(1000),
  options: z.array(z.string().max(500)).max(4).optional(),
  answer: z.string().max(2),
  explanation: z.string().max(1500),
  trapExplanation: z.string().max(1500),
  traps: z.array(z.string().max(40)).max(5),
  topic: z.string().max(40),
});

const BodySchema = z.object({
  question: QuestionSchema,
  studentAnswer: z.enum(["C", "E", "A", "B", "D", "blank"]),
  followUp: z.string().trim().max(400).optional(),
});

function describeAnswer(type: "A" | "C", a: string): string {
  if (a === "blank") return "deixou em branco";
  if (type === "A") return a === "C" ? "marcou CERTO" : "marcou ERRADO";
  return `marcou a alternativa ${a}`;
}

export async function POST(req: Request) {
  if (!hasAnthropicKey()) {
    return Response.json(
      { error: "O professor por IA não está configurado neste servidor (falta ANTHROPIC_API_KEY). As explicações do banco continuam disponíveis." },
      { status: 503 },
    );
  }

  let body: z.infer<typeof BodySchema>;
  try {
    body = BodySchema.parse(await req.json());
  } catch {
    return Response.json({ error: "Requisição inválida." }, { status: 400 });
  }

  const { question: q, studentAnswer, followUp } = body;
  const correct = studentAnswer !== "blank" && studentAnswer === q.answer;
  const gabarito = q.type === "A" ? (q.answer === "C" ? "CERTO" : "ERRADO") : `alternativa ${q.answer}`;
  const opts = q.type === "C" && q.options ? q.options.map((o, i) => `${"ABCD"[i]}) ${o}`).join("\n") : "";

  const prompt = `Item (Tipo ${q.type}, tópico ${q.topic}):
Texto-base: ${q.baseText}
Enunciado: ${q.statement}
${opts}
Gabarito: ${gabarito}
Explicação de referência: ${q.explanation}
Armadilha(s): ${q.traps.join(", ")} — ${q.trapExplanation}

O aluno ${describeAnswer(q.type, studentAnswer)} (${studentAnswer === "blank" ? "sem pontuar" : correct ? "acertou" : "errou"}).
${followUp ? `Pergunta de acompanhamento do aluno: "${followUp}". Responda a ela diretamente, mantendo as regras de saída.` : "Explique a correção para este aluno."}`;

  const client = getAnthropic();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const s = client.beta.messages.stream(
          {
            model: CLAUDE_MODEL,
            max_tokens: 4000,
            betas: [FALLBACK_BETA],
            fallbacks: "default",
            output_config: { effort: "low" }, // resposta de chat: prioriza latência
            system: [{ type: "text", text: EXPLAIN_SYSTEM, cache_control: { type: "ephemeral" } }],
            messages: [{ role: "user", content: prompt }],
          },
          { signal: req.signal },
        );
        for await (const event of s) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await s.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode("\n\n(Não consegui completar esta explicação. Tente reformular a pergunta.)"));
        }
        controller.close();
      } catch (err) {
        let msg = "\n\n(O professor teve um problema para responder agora. Tente novamente em instantes.)";
        if (err instanceof Anthropic.RateLimitError) msg = "\n\n(Muitos pedidos ao mesmo tempo. Espere alguns segundos e tente de novo.)";
        else if (err instanceof Anthropic.AuthenticationError) msg = "\n\n(Chave da API inválida no servidor.)";
        else if (err instanceof Anthropic.APIUserAbortError) return controller.close();
        console.error("[api/explain]", err);
        try {
          controller.enqueue(encoder.encode(msg));
          controller.close();
        } catch {
          /* stream já fechado */
        }
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
