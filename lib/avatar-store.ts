"use client";

import { create } from "zustand";

/**
 * Estados emocionais do Claudezinho:
 *  - idle: respirando, aguardando
 *  - neutral: explicando (fala)
 *  - happy: reação a acerto
 *  - thinking: reação a erro / dúvida
 *  - pointing: chama atenção para a questão
 */
export type AvatarMood = "idle" | "neutral" | "happy" | "thinking" | "pointing";

export type AvatarRenderer = "loading" | "live2d" | "sprite";

interface AvatarState {
  mood: AvatarMood;
  /** Texto atualmente falado (exibido no balão). */
  caption: string | null;
  speaking: boolean;
  renderer: AvatarRenderer;
  /** Contador que incrementa a cada clique no avatar (para animação "TapBody"). */
  taps: number;
  setMood: (m: AvatarMood, revertAfterMs?: number) => void;
  setCaption: (c: string | null) => void;
  setSpeaking: (s: boolean) => void;
  setRenderer: (r: AvatarRenderer) => void;
  tap: () => void;
}

let revertTimer: ReturnType<typeof setTimeout> | undefined;

export const useAvatarStore = create<AvatarState>((set) => ({
  mood: "idle",
  caption: null,
  speaking: false,
  renderer: "loading",
  taps: 0,
  setMood: (mood, revertAfterMs) => {
    if (revertTimer) clearTimeout(revertTimer);
    set({ mood });
    if (revertAfterMs) revertTimer = setTimeout(() => set({ mood: "idle" }), revertAfterMs);
  },
  setCaption: (caption) => set({ caption }),
  setSpeaking: (speaking) => set({ speaking }),
  setRenderer: (renderer) => set({ renderer }),
  tap: () => set((s) => ({ taps: s.taps + 1 })),
}));
