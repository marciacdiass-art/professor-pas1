"use client";

/**
 * Ponte entre fala (lib/speech.ts), lip-sync (lib/lip-sync-bus.ts) e estado do avatar.
 *
 * - `teacherSay()` pode ser chamado de qualquer lugar do cliente (inclusive fora de componentes).
 * - `useAvatarLipSync()` expõe `say/stop` e o estado `speaking` para componentes.
 * - `useMouthValue(cb)` assina o valor da boca a 60 fps sem re-render (para quem desenha).
 */
import { useCallback, useEffect, useRef } from "react";
import { useAvatarStore, type AvatarMood } from "@/lib/avatar-store";
import { lipSyncBus } from "@/lib/lip-sync-bus";
import { speak, stopSpeaking, unlockAudio, type SpeakOptions } from "@/lib/speech";

export interface SayOptions extends SpeakOptions {
  /** estado do avatar enquanto fala (padrão: neutral) */
  mood?: AvatarMood;
  /** estado após terminar (padrão: idle) */
  after?: AvatarMood;
  /** mantém o balão visível por mais X ms após a fala */
  holdCaptionMs?: number;
}

let captionTimer: ReturnType<typeof setTimeout> | undefined;
let sayId = 0;

export async function teacherSay(text: string, opts: SayOptions = {}): Promise<void> {
  const my = ++sayId;
  const store = useAvatarStore.getState();
  if (captionTimer) clearTimeout(captionTimer);
  store.setCaption(text);
  store.setMood(opts.mood ?? "neutral");
  store.setSpeaking(true);
  await speak(text, opts);
  if (my !== sayId) return; // outra fala assumiu
  const s = useAvatarStore.getState();
  s.setSpeaking(false);
  s.setMood(opts.after ?? "idle");
  captionTimer = setTimeout(() => {
    if (my === sayId) useAvatarStore.getState().setCaption(null);
  }, opts.holdCaptionMs ?? 3500);
}

export function teacherStop() {
  sayId++;
  stopSpeaking();
  const s = useAvatarStore.getState();
  s.setSpeaking(false);
  s.setCaption(null);
  s.setMood("idle");
}

export function useAvatarLipSync() {
  const speaking = useAvatarStore((s) => s.speaking);
  const say = useCallback((text: string, opts?: SayOptions) => teacherSay(text, opts), []);
  const stop = useCallback(() => teacherStop(), []);

  // Desbloqueia o AudioContext no primeiro gesto (política de autoplay dos navegadores).
  useEffect(() => {
    const unlock = () => unlockAudio();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  return { say, stop, speaking };
}

/** Assina o valor da boca (0–1) a cada frame, sem causar re-render. */
export function useMouthValue(cb: (v: number) => void) {
  const ref = useRef(cb);
  ref.current = cb;
  useEffect(() => lipSyncBus.subscribe((v) => ref.current(v)), []);
}
