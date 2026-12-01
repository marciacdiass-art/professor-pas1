/**
 * Acesso seguro ao localStorage. Em modo privado, SSR ou com armazenamento bloqueado,
 * as funções simplesmente não persistem — o app continua funcionando.
 */
import type { StateStorage } from "zustand/middleware";

const memory = new Map<string, string>();

function ls(): Storage | null {
  try {
    if (typeof window === "undefined") return null;
    const s = window.localStorage;
    const probe = "__pas1_probe__";
    s.setItem(probe, "1");
    s.removeItem(probe);
    return s;
  } catch {
    return null;
  }
}

export const safeStorage: StateStorage = {
  getItem: (name) => {
    try {
      return ls()?.getItem(name) ?? memory.get(name) ?? null;
    } catch {
      return memory.get(name) ?? null;
    }
  },
  setItem: (name, value) => {
    memory.set(name, value);
    try {
      ls()?.setItem(name, value);
    } catch {
      /* cota cheia ou bloqueado: mantém só em memória */
    }
  },
  removeItem: (name) => {
    memory.delete(name);
    try {
      ls()?.removeItem(name);
    } catch {
      /* ignorado */
    }
  },
};

export function readJSON<T>(key: string, fallback: T): T {
  const raw = safeStorage.getItem(key);
  if (typeof raw !== "string") return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJSON(key: string, value: unknown): void {
  try {
    safeStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignorado */
  }
}

export const STORAGE_KEYS = {
  settings: "pas1:settings:v1",
  progress: "pas1:progress:v1",
  session: "pas1:last-session:v1",
  generated: "pas1:generated-questions:v1",
} as const;
