/**
 * Configuração do avatar. Para trocar o modelo Live2D, veja CLAUDE.md §5.
 */
import type { AvatarMood } from "./avatar-store";

export interface ParamPose {
  /** IDs padrão do Cubism. Valores somados ao estado atual com peso suave. */
  ParamAngleX?: number;
  ParamAngleY?: number;
  ParamAngleZ?: number;
  ParamBodyAngleX?: number;
  ParamEyeLSmile?: number;
  ParamEyeRSmile?: number;
  ParamBrowLY?: number;
  ParamBrowRY?: number;
  ParamMouthForm?: number;
  ParamEyeBallX?: number;
  ParamEyeBallY?: number;
}

export interface AvatarConfig {
  live2dEnabled: boolean;
  modelPath: string;
  cubismCoreUrl: string;
  idleGroup: string;
  tapGroup: string;
  /** Parâmetro de boca a receber a amplitude (0–1). */
  mouthParam: string;
  /** Ganho aplicado à amplitude antes de escrever na boca. */
  mouthGain: number;
  /** Motion (grupo/índice) disparada ao entrar em cada estado. Opcional. */
  stateMotions: Partial<Record<AvatarMood, { group: string; no: number }>>;
  /** Pose procedural por estado — funciona em qualquer modelo com IDs padrão. */
  statePoses: Record<AvatarMood, ParamPose>;
  /**
   * Áudios pré-gravados opcionais em /public/audio, por chave de fala.
   * Ex.: { "acerto-1": "/audio/acerto-1.mp3" }. Se vazio, usa TTS.
   */
  audioClips: Record<string, string>;
}

export const avatarConfig: AvatarConfig = {
  live2dEnabled: process.env.NEXT_PUBLIC_LIVE2D_ENABLED !== "false",
  modelPath: process.env.NEXT_PUBLIC_LIVE2D_MODEL || "/models/hiyori/Hiyori.model3.json",
  cubismCoreUrl:
    process.env.NEXT_PUBLIC_CUBISM_CORE_URL || "https://cubism.live2d.com/sdk-web/cubismcore/live2dcubismcore.min.js",
  idleGroup: "Idle",
  tapGroup: "TapBody",
  mouthParam: "ParamMouthOpenY",
  mouthGain: 1.15,
  stateMotions: {
    // Hiyori só tem "Idle" e "TapBody"; o TapBody (m04) é um gesto animado, bom para acerto.
    happy: { group: "TapBody", no: 0 },
  },
  statePoses: {
    idle: {},
    neutral: { ParamAngleY: 4, ParamMouthForm: 0.3 },
    happy: { ParamAngleZ: 8, ParamAngleY: 6, ParamEyeLSmile: 1, ParamEyeRSmile: 1, ParamMouthForm: 1 },
    thinking: { ParamAngleX: -14, ParamAngleY: 12, ParamAngleZ: -6, ParamBrowLY: -0.6, ParamBrowRY: -0.6, ParamMouthForm: -0.6, ParamEyeBallX: -0.5, ParamEyeBallY: 0.6 },
    pointing: { ParamAngleX: -22, ParamBodyAngleX: -8, ParamEyeBallX: -1, ParamMouthForm: 0.5 },
  },
  audioClips: {},
};
