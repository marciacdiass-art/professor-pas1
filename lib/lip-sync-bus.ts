/**
 * Barramento de lip-sync: valor de abertura da boca (0–1) atualizado a ~60 fps.
 *
 * Fica FORA do React/Zustand de propósito: escrever em estado React 60x/s
 * re-renderizaria a árvore. Quem desenha (Live2D/SVG) lê `getMouth()` no próprio loop.
 *
 * Fontes:
 *  - `setTarget(v)`: alvo bruto (RMS do áudio ou envelope sintético);
 *  - o valor exposto é suavizado (ataque rápido, soltura lenta), como uma boca real.
 */
type Listener = (v: number) => void;

let target = 0;
let value = 0;
let speaking = false;
let raf = 0;
const listeners = new Set<Listener>();

const ATTACK = 0.55; // quão rápido abre
const RELEASE = 0.22; // quão rápido fecha

function tick() {
  const k = target > value ? ATTACK : RELEASE;
  value += (target - value) * k;
  if (value < 0.003 && target === 0) value = 0;
  for (const l of listeners) l(value);
  if (speaking || value > 0) raf = requestAnimationFrame(tick);
  else raf = 0;
}

function ensureLoop() {
  if (!raf && typeof window !== "undefined") raf = requestAnimationFrame(tick);
}

export const lipSyncBus = {
  setTarget(v: number) {
    target = Math.max(0, Math.min(1, v));
    ensureLoop();
  },
  setSpeaking(s: boolean) {
    speaking = s;
    if (!s) target = 0;
    ensureLoop();
  },
  isSpeaking: () => speaking,
  getMouth: () => value,
  subscribe(l: Listener) {
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  },
};
