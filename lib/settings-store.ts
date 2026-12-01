"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { safeStorage, STORAGE_KEYS } from "./storage";

export type ThemePref = "light" | "dark" | "system";

interface SettingsState {
  theme: ThemePref;
  reduceMotion: boolean;
  voiceEnabled: boolean;
  speechRate: number;
  timerEnabled: boolean;
  avatarVisible: boolean;
  setTheme: (t: ThemePref) => void;
  setReduceMotion: (v: boolean) => void;
  setVoiceEnabled: (v: boolean) => void;
  setSpeechRate: (v: number) => void;
  setTimerEnabled: (v: boolean) => void;
  setAvatarVisible: (v: boolean) => void;
}

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      theme: "system",
      reduceMotion: false,
      voiceEnabled: true,
      speechRate: 1.05,
      timerEnabled: false,
      avatarVisible: true,
      setTheme: (theme) => set({ theme }),
      setReduceMotion: (reduceMotion) => set({ reduceMotion }),
      setVoiceEnabled: (voiceEnabled) => set({ voiceEnabled }),
      setSpeechRate: (speechRate) => set({ speechRate: Math.min(1.6, Math.max(0.7, speechRate)) }),
      setTimerEnabled: (timerEnabled) => set({ timerEnabled }),
      setAvatarVisible: (avatarVisible) => set({ avatarVisible }),
    }),
    { name: STORAGE_KEYS.settings, storage: createJSONStorage(() => safeStorage) },
  ),
);

/** Leitura fora do React (ex.: lib/motion.ts, lib/speech.ts). */
export const getSettings = () => useSettings.getState();

export function prefersReducedMotion(): boolean {
  if (getSettings().reduceMotion) return true;
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}
