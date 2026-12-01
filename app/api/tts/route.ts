/**
 * POST /api/tts — voz neural opcional (ElevenLabs) para lip-sync por RMS de áudio real.
 * Body: { text: string }
 *  - Com ELEVENLABS_API_KEY: retorna audio/mpeg.
 *  - Sem chave: 204 No Content → o cliente usa a Web Speech API (fallback padrão).
 */
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BodySchema = z.object({ text: z.string().trim().min(1).max(1200) });

// Voz multilíngue padrão da biblioteca pública da ElevenLabs; troque via ELEVENLABS_VOICE_ID.
const DEFAULT_VOICE = "21m00Tcm4TlvDq8ikWAM";

/** GET /api/tts → { enabled } : o cliente descobre de antemão se há voz neural no servidor. */
export function GET() {
  return Response.json({ enabled: Boolean(process.env.ELEVENLABS_API_KEY) }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) return new Response(null, { status: 204 });

  let text: string;
  try {
    ({ text } = BodySchema.parse(await req.json()));
  } catch {
    return Response.json({ error: "Texto inválido." }, { status: 400 });
  }

  const voice = process.env.ELEVENLABS_VOICE_ID || DEFAULT_VOICE;
  try {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_64`, {
      method: "POST",
      headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
      body: JSON.stringify({
        text,
        model_id: "eleven_multilingual_v2",
        voice_settings: { stability: 0.5, similarity_boost: 0.75 },
      }),
      signal: req.signal,
    });
    if (!res.ok || !res.body) {
      console.error("[api/tts] ElevenLabs", res.status, await res.text().catch(() => ""));
      // 204 faz o cliente cair para a Web Speech API sem mostrar erro ao aluno.
      return new Response(null, { status: 204 });
    }
    return new Response(res.body, {
      headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("[api/tts]", err);
    return new Response(null, { status: 204 });
  }
}
