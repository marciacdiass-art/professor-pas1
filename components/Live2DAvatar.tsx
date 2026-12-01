"use client";

/**
 * Avatar Live2D (easy-live2d + pixi.js v8, WebGL2).
 *
 * Carregue SEMPRE via next/dynamic({ ssr: false }) — pixi e Cubism dependem de window.
 *
 * Pipeline por frame (sprite.onBeforePhysics):
 *   1. Pose procedural do estado (feliz/pensativo/apontando) interpolada suavemente
 *   2. Lip-sync: lipSyncBus.getMouth() (RMS do áudio ou envelope do TTS) → ParamMouthOpenY
 * Isso roda depois das motions e antes da física, então cabelo/roupa reagem naturalmente.
 */
import { useEffect, useRef } from "react";
import { avatarConfig, type ParamPose } from "@/lib/avatar-config";
import { useAvatarStore, type AvatarMood } from "@/lib/avatar-store";
import { lipSyncBus } from "@/lib/lip-sync-bus";

declare global {
  interface Window {
    Live2DCubismCore?: unknown;
  }
}

interface Props {
  onReady: () => void;
  onFail: (reason: string) => void;
}

let corePromise: Promise<void> | null = null;

/** Injeta o Cubism Core (proprietário da Live2D; não pode ser empacotado no bundle). */
function loadCubismCore(url: string): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("SSR"));
  if (window.Live2DCubismCore) return Promise.resolve();
  if (corePromise) return corePromise;
  corePromise = new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = url;
    s.async = true;
    s.onload = () => (window.Live2DCubismCore ? resolve() : reject(new Error("Cubism Core carregado sem API global")));
    s.onerror = () => {
      corePromise = null;
      reject(new Error(`Falha ao carregar Cubism Core de ${url}`));
    };
    document.head.appendChild(s);
  });
  return corePromise;
}

export function hasWebGL2(): boolean {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2"));
  } catch {
    return false;
  }
}

const POSE_KEYS: (keyof ParamPose)[] = [
  "ParamAngleX",
  "ParamAngleY",
  "ParamAngleZ",
  "ParamBodyAngleX",
  "ParamEyeLSmile",
  "ParamEyeRSmile",
  "ParamBrowLY",
  "ParamBrowRY",
  "ParamMouthForm",
  "ParamEyeBallX",
  "ParamEyeBallY",
];

export default function Live2DAvatar({ onReady, onFail }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    // Tipos importados dinamicamente: mantidos como `unknown`-safe via inferência local.
    let app: import("pixi.js").Application | null = null;
    let sprite: import("easy-live2d").Live2DSprite | null = null;
    let unsubMood: (() => void) | undefined;
    let unsubTap: (() => void) | undefined;
    let canvas: HTMLCanvasElement | null = null;

    const fail = (reason: string) => {
      if (disposed) return;
      console.warn("[Claudezinho] Live2D indisponível → usando sprite SVG:", reason);
      onFail(reason);
    };

    (async () => {
      if (!hasWebGL2()) return fail("WebGL2 não suportado");
      await loadCubismCore(avatarConfig.cubismCoreUrl);
      if (disposed) return;

      const [{ Application }, live2d] = await Promise.all([import("pixi.js"), import("easy-live2d")]);
      const { Config, Live2DSprite, LogLevel, Priority } = live2d;
      if (disposed || !hostRef.current) return;

      // Canvas criado a cada montagem: no StrictMode o efeito roda 2x e o pixi
      // perde o contexto WebGL do canvas anterior ao ser destruído.
      canvas = document.createElement("canvas");
      canvas.className = "block h-full w-full";
      canvas.setAttribute("aria-hidden", "true");
      hostRef.current.appendChild(canvas);

      // ---- Config global do easy-live2d ----
      Config.MotionGroupIdle = avatarConfig.idleGroup; // respiração/idle em loop
      Config.MouseFollow = true; // cabeça e olhos seguem o cursor
      Config.MotionSound = false; // o áudio é nosso (lib/speech.ts)
      Config.CubismLoggingLevel = LogLevel.LogLevel_Warning;

      app = new Application();
      await app.init({
        canvas,
        backgroundAlpha: 0, // fundo transparente
        resizeTo: hostRef.current,
        autoDensity: true,
        resolution: Math.min(window.devicePixelRatio || 1, 2),
        antialias: true,
      });
      if (disposed) return;

      sprite = new Live2DSprite({ modelPath: avatarConfig.modelPath });
      sprite.width = canvas.clientWidth;
      sprite.height = canvas.clientHeight;
      app.stage.addChild(sprite);

      sprite.onLive2D("error", (e) => fail(e instanceof Error ? e.message : String(e)));
      sprite.onLive2D("hit", () => useAvatarStore.getState().tap());

      // ---- Pose procedural + lip-sync a cada frame ----
      const current: Record<string, number> = {};
      sprite.onBeforePhysics((p, dt) => {
        const mood = useAvatarStore.getState().mood;
        const target = avatarConfig.statePoses[mood] ?? {};
        const k = Math.min(1, (dt || 1 / 60) * 6); // interpolação ~160 ms
        for (const key of POSE_KEYS) {
          const goal = target[key] ?? 0;
          const cur = current[key] ?? 0;
          const v = cur + (goal - cur) * k;
          current[key] = v;
          if (Math.abs(v) > 0.001) p.addParameterValueById(key, v);
        }
        // Lip-sync: amplitude 0–1 → parâmetro de boca. Só sobrescreve enquanto há fala,
        // para não cortar movimentos de boca das motions do modelo.
        const mouth = lipSyncBus.getMouth();
        if (lipSyncBus.isSpeaking() || mouth > 0.01) {
          p.setParameterValueById(avatarConfig.mouthParam, Math.min(1, mouth * avatarConfig.mouthGain));
        }
      });

      const timeout = new Promise<never>((_, rej) => setTimeout(() => rej(new Error("Tempo esgotado ao carregar o modelo")), 20000));
      await Promise.race([sprite.ready, timeout]);
      if (disposed) return;

      // ---- Motions por estado (ex.: TapBody no acerto) ----
      const playMotion = (m?: { group: string; no: number }) => {
        if (!m || !sprite) return;
        sprite.startMotion({ group: m.group, no: m.no, priority: Priority.Normal }).catch(() => undefined);
      };
      let prevMood: AvatarMood = useAvatarStore.getState().mood;
      unsubMood = useAvatarStore.subscribe((s) => {
        if (s.mood !== prevMood) {
          prevMood = s.mood;
          playMotion(avatarConfig.stateMotions[s.mood]);
        }
      });
      let prevTaps = useAvatarStore.getState().taps;
      unsubTap = useAvatarStore.subscribe((s) => {
        if (s.taps !== prevTaps) {
          prevTaps = s.taps;
          playMotion({ group: avatarConfig.tapGroup, no: 0 });
        }
      });

      onReady();
    })().catch((e: unknown) => fail(e instanceof Error ? e.message : String(e)));

    return () => {
      disposed = true;
      unsubMood?.();
      unsubTap?.();
      try {
        sprite?.onBeforePhysics(null);
        sprite?.destroy();
      } catch {
        /* ignorado */
      }
      try {
        app?.destroy();
      } catch {
        /* ignorado */
      }
      canvas?.remove();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={hostRef} className="absolute inset-0" />
  );
}
