"use client";

/**
 * Motor de fala do Claudezinho + fonte de lip-sync.
 *
 * Ordem de tentativa para cada fala:
 *  1. Áudio pré-gravado (avatarConfig.audioClips[key])        → RMS real via AnalyserNode
 *  2. /api/tts (ElevenLabs, se configurado no servidor)        → RMS real via AnalyserNode
 *  3. Web Speech API (speechSynthesis, pt-BR)                  → envelope sintético + eventos `boundary`
 *  4. Modo silencioso (voz desligada / sem suporte)            → envelope sintético pela duração estimada
 *
 * Em todos os casos o valor 0–1 vai para `lipSyncBus`, que alimenta ParamMouthOpenY (Live2D)
 * ou a boca do sprite SVG.
 */
import { avatarConfig } from "./avatar-config";
import { lipSyncBus } from "./lip-sync-bus";
import { getSettings } from "./settings-store";

export interface SpeakOptions {
  /** chave para áudio pré-gravado em avatarConfig.audioClips */
  clipKey?: string;
  /** força modo silencioso (só boca), ex.: textos longos de explicação */
  silent?: boolean;
}

let token = 0; // invalida falas anteriores
let audioCtx: AudioContext | null = null;
let currentAudio: HTMLAudioElement | null = null;
let rafId = 0;
let ttsServerAvailable: boolean | null = null;

/* ------------------------------ utilidades ------------------------------- */

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    if (!audioCtx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      audioCtx = new Ctor();
    }
    if (audioCtx.state === "suspended") void audioCtx.resume();
    return audioCtx;
  } catch {
    return null;
  }
}

/** Desbloqueia áudio no primeiro gesto do usuário (política de autoplay). */
export function unlockAudio() {
  getAudioContext();
}

function stopLoop() {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
}

/** Remove marcações e emojis que o TTS leria em voz alta. */
export function cleanForSpeech(text: string): string {
  return text
    .replace(/\*\*|__|`|#+\s/g, "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

function estimateDurationMs(text: string): number {
  const rate = getSettings().speechRate || 1;
  return Math.max(900, (text.length * 62) / rate);
}

/* ------------------------- 1/2. áudio real com RMS ------------------------ */

function playWithRms(url: string, my: number): Promise<void> {
  return new Promise((resolve) => {
    const audio = new Audio();
    audio.crossOrigin = "anonymous";
    audio.src = url;
    currentAudio = audio;
    const ctx = getAudioContext();
    let analyser: AnalyserNode | null = null;
    if (ctx) {
      try {
        const src = ctx.createMediaElementSource(audio);
        analyser = ctx.createAnalyser();
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = 0.4;
        src.connect(analyser);
        analyser.connect(ctx.destination);
      } catch {
        analyser = null;
      }
    }
    const buf = new Float32Array(analyser ? analyser.fftSize : 0);
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      stopLoop();
      lipSyncBus.setSpeaking(false);
      resolve();
    };

    // RMS (raiz da média dos quadrados) da forma de onda → abertura da boca.
    const loop = () => {
      if (my !== token) return finish();
      if (analyser) {
        analyser.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        const rms = Math.sqrt(sum / buf.length);
        // ruído de fundo ~0,01; fala típica 0,05–0,3. Mapeia para 0–1 com ganho.
        const v = Math.min(1, Math.max(0, (rms - 0.012) * 5.5 * avatarConfig.mouthGain));
        lipSyncBus.setTarget(v);
      } else {
        lipSyncBus.setTarget(syntheticMouth(performance.now() / 1000));
      }
      rafId = requestAnimationFrame(loop);
    };

    audio.onplay = () => {
      lipSyncBus.setSpeaking(true);
      stopLoop();
      rafId = requestAnimationFrame(loop);
    };
    audio.onended = finish;
    audio.onerror = finish;
    audio.play().catch(finish);
  });
}

async function tryServerTts(text: string, my: number): Promise<boolean> {
  if (ttsServerAvailable === false) return false;
  try {
    const res = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (res.status === 204 || res.status === 503 || res.status === 501) {
      ttsServerAvailable = false; // servidor sem provedor de voz: não insistir
      return false;
    }
    if (!res.ok || !(res.headers.get("content-type") ?? "").startsWith("audio/")) return false;
    ttsServerAvailable = true;
    const blob = await res.blob();
    if (my !== token) return true;
    const url = URL.createObjectURL(blob);
    await playWithRms(url, my);
    URL.revokeObjectURL(url);
    return true;
  } catch {
    return false;
  }
}

/* ------------------- 3. Web Speech + envelope sintético ------------------- */

/**
 * Envelope de "sílabas": ~6,5 Hz com variação pseudoaleatória.
 * Serve quando não temos acesso ao áudio (Web Speech não expõe o stream).
 */
let accent = 0;
let pauseUntil = 0;
function syntheticMouth(t: number): number {
  if (performance.now() < pauseUntil) return 0;
  const syll1 = Math.max(0, Math.sin(t * Math.PI * 2 * 5.8));
  const syll2 = Math.max(0, Math.sin(t * Math.PI * 2 * 3.2 + 0.7));
  const syll = syll1 * 0.6 + syll2 * 0.4;
  const wobble = 0.6 + 0.4 * Math.sin(t * 1.9 + Math.sin(t * 5.3));
  accent *= 0.85;
  return Math.min(1, syll * wobble * 0.9 + accent * 0.4);
}

function pickVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  const pt = voices.filter((v) => v.lang?.toLowerCase().replace("_", "-").startsWith("pt-br"));
  const preferred = [
    "Google português do Brasil", "Luciana", "Francisca", "Thalita",
    "Microsoft Daniel", "Daniel", "Antonio", "Felipe", "Fernanda",
  ];
  for (const name of preferred) {
    const v = pt.find((x) => x.name.includes(name));
    if (v) return v;
  }
  // Prefere vozes locais (melhor qualidade) sobre remotas
  const local = pt.find((v) => v.localService);
  if (local) return local;
  return pt[0] ?? voices.find((v) => v.lang?.toLowerCase().startsWith("pt")) ?? null;
}

/* Pré-carregamento: vozes do navegador e disponibilidade de /api/tts, para a 1ª fala não atrasar. */
const bootAt = typeof performance !== "undefined" ? performance.now() : 0;
if (typeof window !== "undefined") {
  try {
    window.speechSynthesis?.getVoices();
  } catch {
    /* ignorado */
  }
  fetch("/api/tts", { method: "GET" })
    .then((r) => (r.ok ? (r.json() as Promise<{ enabled?: boolean }>) : { enabled: false }))
    .then((d) => {
      if (ttsServerAvailable === null) ttsServerAvailable = Boolean(d.enabled);
    })
    .catch(() => undefined);
}

/** Espera as vozes carregarem só nos primeiros segundos de vida da página. */
function waitVoices(): Promise<void> {
  return new Promise((resolve) => {
    const budget = 1500 - (performance.now() - bootAt);
    if (window.speechSynthesis.getVoices().length || budget <= 0) return resolve();
    const done = () => resolve();
    window.speechSynthesis.addEventListener("voiceschanged", done, { once: true });
    setTimeout(done, budget);
  });
}

/** Divide em frases (o Chrome corta utterances longas após ~15 s). */
function chunk(text: string): string[] {
  const parts = text.match(/[^.!?;:]+[.!?;:]*\s*/g) ?? [text];
  const out: string[] = [];
  let acc = "";
  for (const p of parts) {
    if ((acc + p).length > 180 && acc) {
      out.push(acc.trim());
      acc = p;
    } else acc += p;
  }
  if (acc.trim()) out.push(acc.trim());
  return out;
}

/** Resolve `false` se o navegador não conseguiu falar (sem vozes/erro antes de começar). */
function speakWebSpeech(text: string, my: number): Promise<boolean> {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const voice = pickVoice();
    const rate = getSettings().speechRate || 1;
    const chunks = chunk(text);
    let i = 0;
    let ended = false;
    let started = false;

    const finish = (ok = true) => {
      if (ended) return;
      ended = true;
      stopLoop();
      lipSyncBus.setSpeaking(false);
      resolve(ok);
    };

    const loop = () => {
      if (my !== token) {
        synth.cancel();
        return finish();
      }
      lipSyncBus.setTarget(syntheticMouth(performance.now() / 1000));
      rafId = requestAnimationFrame(loop);
    };

    const next = () => {
      if (my !== token || i >= chunks.length) return finish();
      const part = chunks[i++];
      const u = new SpeechSynthesisUtterance(part);
      u.lang = "pt-BR";
      if (voice) u.voice = voice;
      u.rate = rate;
      u.pitch = 1.05;
      u.volume = 0.95;
      u.onboundary = (e) => {
        accent = 1;
        const prev = part.slice(Math.max(0, e.charIndex - 2), e.charIndex);
        if (/[.!?]/.test(prev)) pauseUntil = performance.now() + 200;
        else if (/[,;:]/.test(prev)) pauseUntil = performance.now() + 120;
      };
      // Segurança: alguns navegadores não disparam onend.
      const guard = setTimeout(() => next(), estimateDurationMs(part) * 1.8 + 1500);
      u.onend = () => {
        clearTimeout(guard);
        if (!started && performance.now() - t0 < 150) return finish(false); // terminou sem falar
        pauseUntil = performance.now() + 120;
        next();
      };
      u.onstart = () => {
        started = true;
      };
      u.onerror = (e) => {
        clearTimeout(guard);
        // Falhou antes de produzir qualquer som (ex.: Linux sem vozes) → modo silencioso.
        if (!started && e.error !== "interrupted" && e.error !== "canceled") return finish(false);
        next();
      };
      const t0 = performance.now();
      synth.speak(u);
    };

    lipSyncBus.setSpeaking(true);
    stopLoop();
    rafId = requestAnimationFrame(loop);
    next();
  });
}

/* ----------------------------- 4. silencioso ------------------------------ */

function speakSilently(text: string, my: number): Promise<void> {
  return new Promise((resolve) => {
    const end = performance.now() + estimateDurationMs(text);
    lipSyncBus.setSpeaking(true);
    const loop = () => {
      if (my !== token || performance.now() >= end) {
        stopLoop();
        lipSyncBus.setSpeaking(false);
        return resolve();
      }
      lipSyncBus.setTarget(syntheticMouth(performance.now() / 1000) * 0.8);
      rafId = requestAnimationFrame(loop);
    };
    stopLoop();
    rafId = requestAnimationFrame(loop);
  });
}

/* --------------------------------- API ---------------------------------- */

export function stopSpeaking() {
  token++;
  stopLoop();
  try {
    window.speechSynthesis?.cancel();
  } catch {
    /* ignorado */
  }
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  lipSyncBus.setSpeaking(false);
}

/** Fala o texto e resolve quando termina (ou quando é interrompido por outra fala). */
export async function speak(raw: string, opts: SpeakOptions = {}): Promise<void> {
  stopSpeaking();
  const my = token;
  const text = cleanForSpeech(raw);
  if (!text) return;

  const { voiceEnabled } = getSettings();
  if (!voiceEnabled || opts.silent || typeof window === "undefined") return speakSilently(text, my);

  const clip = opts.clipKey ? avatarConfig.audioClips[opts.clipKey] : undefined;
  if (clip) return playWithRms(clip, my);

  if (await tryServerTts(text, my)) return;
  if (my !== token) return;

  if ("speechSynthesis" in window) {
    await waitVoices();
    if (my !== token) return;
    if (window.speechSynthesis.getVoices().length && (await speakWebSpeech(text, my))) return;
    if (my !== token) return;
  }
  return speakSilently(text, my);
}
