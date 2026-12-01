"use client";

/**
 * Palco fixo do Claudezinho.
 *  - Desktop: canto inferior direito, ~260px, fundo transparente, balão de fala acima.
 *  - Mobile: faixa no rodapé com avatar à esquerda e legenda à direita.
 *
 * Decide o renderizador: Live2D (se habilitado, WebGL2 ok e model3.json existe) ou
 * sprite SVG (fallback). Ambos recebem o mesmo estado e o mesmo lip-sync.
 */
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Square, Volume2, VolumeX } from "lucide-react";
import { ClaudezinhoSprite } from "./ClaudezinhoSprite";
import { teacherSay, useAvatarLipSync } from "@/hooks/useAvatarLipSync";
import { avatarConfig } from "@/lib/avatar-config";
import { useAvatarStore, type AvatarMood } from "@/lib/avatar-store";
import { useSettings } from "@/lib/settings-store";
import { cn } from "@/lib/utils";

const Live2DAvatar = dynamic(() => import("./Live2DAvatar"), { ssr: false });

const MOOD_LABEL: Record<AvatarMood, string> = {
  idle: "aguardando",
  neutral: "explicando",
  happy: "feliz com o seu acerto",
  thinking: "pensativo",
  pointing: "apontando para a questão",
};

const GREETINGS = [
  "Oi! Eu sou o Claudezinho, seu professor para o PAS 1. Estou aqui para te ajudar em todas as 7 matérias!",
  "Clicou em mim? Bora treinar mais uma? Lembre: no Cebraspe, palavra absoluta pede atenção!",
  "Dica rápida: no tipo A, só chute com mais de 50% de certeza. Errar tira ponto!",
  "Sabia que no PAS a nota pode ficar negativa? Por isso o botão Não Sei existe. Use com sabedoria!",
  "Filosofia e Sociologia são as matérias com mais questões no PAS 1. Foque nelas primeiro!",
  "Em Literatura, fique de olho nas armadilhas de troca de sujeito. A banca adora trocar autor e personagem.",
  "Na dúvida entre Certo e Errado, procure a palavra que torna a frase absoluta. Essa é a pegadinha clássica.",
  "Tente o Simulado PAS quando se sentir pronto. São 30 questões misturando todas as matérias!",
];

export function AvatarStage() {
  const mood = useAvatarStore((s) => s.mood);
  const caption = useAvatarStore((s) => s.caption);
  const speaking = useAvatarStore((s) => s.speaking);
  const renderer = useAvatarStore((s) => s.renderer);
  const setRenderer = useAvatarStore((s) => s.setRenderer);
  const tap = useAvatarStore((s) => s.tap);
  const { stop } = useAvatarLipSync();
  const voiceEnabled = useSettings((s) => s.voiceEnabled);
  const setVoiceEnabled = useSettings((s) => s.setVoiceEnabled);
  const avatarVisible = useSettings((s) => s.avatarVisible);
  const setAvatarVisible = useSettings((s) => s.setAvatarVisible);
  const [tryLive2D, setTryLive2D] = useState(false);
  const [greet, setGreet] = useState(0);

  // ---- Escolha do renderizador ----
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!avatarConfig.live2dEnabled) return setRenderer("sprite");
      try {
        const res = await fetch(avatarConfig.modelPath, { method: "HEAD", cache: "force-cache" });
        if (cancelled) return;
        if (res.ok) setTryLive2D(true);
        else setRenderer("sprite");
      } catch {
        if (!cancelled) setRenderer("sprite");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [setRenderer]);

  const onAvatarClick = () => {
    tap();
    void teacherSay(GREETINGS[greet % GREETINGS.length], { mood: "happy", after: "idle" });
    setGreet((g) => g + 1);
  };

  // O sprite fica visível até o Live2D estar pronto (sem "buraco" durante o carregamento).
  const showSprite = renderer !== "live2d";
  const label = `Claudezinho, professor virtual, ${MOOD_LABEL[mood]}${speaking ? " e falando" : ""}.`;

  if (!avatarVisible) {
    return (
      <button
        type="button"
        onClick={() => setAvatarVisible(true)}
        className="fixed bottom-4 right-4 z-40 flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-lg"
      >
        <ChevronUp className="size-4" aria-hidden /> Mostrar professor
      </button>
    );
  }

  return (
    <aside
      aria-label="Professor virtual Claudezinho"
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-end gap-3 px-3 pb-2",
        "border-t bg-background/90 backdrop-blur-md lg:inset-x-auto lg:right-4 lg:bottom-4 lg:flex-col lg:items-end lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none",
      )}
    >
      {/* Balão de fala (desktop: acima; mobile: à direita) */}
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "pointer-events-auto order-2 mb-2 flex-1 lg:order-1 lg:mb-0 lg:w-[300px] lg:flex-none",
          !caption && "lg:invisible",
        )}
      >
        <div className="relative max-h-28 overflow-y-auto rounded-2xl border bg-card p-3 text-sm leading-snug shadow-lg lg:max-h-48">
          {caption ? (
            <p>{caption}</p>
          ) : (
            <p className="text-muted-foreground lg:hidden">Toque no Claudezinho para uma dica.</p>
          )}
          <span className="absolute -bottom-2 right-16 hidden size-4 rotate-45 border-b border-r bg-card lg:block" aria-hidden />
        </div>
      </div>

      <div className="pointer-events-auto relative order-1 flex shrink-0 flex-col items-center lg:order-2">
        {/* Palco do avatar */}
        <div
          role="img"
          aria-label={label}
          className="relative h-[150px] w-[130px] lg:h-[300px] lg:w-[260px]"
        >
          {tryLive2D && renderer !== "sprite" && (
            <button
              type="button"
              aria-label="Falar com o Claudezinho"
              onClick={onAvatarClick}
              className={cn("absolute inset-0 z-10 rounded-3xl transition-opacity duration-500", renderer === "live2d" ? "opacity-100" : "opacity-0")}
            >
              <Live2DAvatar onReady={() => setRenderer("live2d")} onFail={() => setRenderer("sprite")} />
            </button>
          )}
          {showSprite && (
            <button
              type="button"
              aria-label="Falar com o Claudezinho"
              onClick={onAvatarClick}
              className="absolute inset-0 flex items-end justify-center rounded-3xl text-foreground"
            >
              <ClaudezinhoSprite mood={mood} speaking={speaking} size={240} className="h-full w-full" />
            </button>
          )}
          {speaking && (
            <span className="pointer-events-none absolute right-3 top-3 size-3 rounded-full bg-success" aria-hidden>
              <span className="absolute inset-0 rounded-full bg-success motion-safe:animate-pulse-ring" />
            </span>
          )}
        </div>

        {/* Controles */}
        <div className="mt-1 flex gap-1 rounded-full border bg-card/95 p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            aria-pressed={!voiceEnabled}
            aria-label={voiceEnabled ? "Desligar voz" : "Ligar voz"}
            title={voiceEnabled ? "Desligar voz" : "Ligar voz"}
            className="grid size-9 place-items-center rounded-full hover:bg-secondary"
          >
            {voiceEnabled ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
          </button>
          <button
            type="button"
            onClick={stop}
            disabled={!speaking}
            aria-label="Parar fala"
            title="Parar fala"
            className="grid size-9 place-items-center rounded-full hover:bg-secondary disabled:opacity-40"
          >
            <Square className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setAvatarVisible(false)}
            aria-label="Esconder professor"
            title="Esconder professor"
            className="grid size-9 place-items-center rounded-full hover:bg-secondary"
          >
            <ChevronDown className="size-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
