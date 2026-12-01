"use client";

/**
 * Mascote Tigre em SVG — avatar de fallback quando o Live2D não está disponível.
 *
 * Tigre antropomórfico de duas patas com jaqueta vermelha.
 *  - respiração/bobbing e piscadas (CSS, desligáveis)
 *  - olhos e rosto seguem o cursor (pointermove → transform via ref, sem re-render)
 *  - LIP-SYNC: lê o lipSyncBus a cada frame e altera a abertura da boca
 *  - estados: idle, neutral (explicando), happy, thinking, pointing (braço aponta para a questão)
 */
import { useEffect, useRef } from "react";
import { useMouthValue } from "@/hooks/useAvatarLipSync";
import type { AvatarMood } from "@/lib/avatar-store";
import { cn } from "@/lib/utils";

interface Props {
  mood: AvatarMood;
  speaking: boolean;
  className?: string;
  onClick?: () => void;
  /** tamanho em px (largura); altura proporcional */
  size?: number;
}

export function ClaudezinhoSprite({ mood, speaking, className, onClick, size = 220 }: Props) {
  const rootRef = useRef<SVGSVGElement>(null);
  const faceRef = useRef<SVGGElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const mouthRef = useRef<SVGEllipseElement>(null);
  const tongueRef = useRef<SVGEllipseElement>(null);

  // ---- Lip-sync: abertura da boca 0–1 → raio vertical da elipse ----
  useMouthValue((v) => {
    const m = mouthRef.current;
    const t = tongueRef.current;
    if (!m || !t) return;
    const open = 1.2 + v * 11;
    m.setAttribute("ry", open.toFixed(2));
    m.setAttribute("rx", (7 + v * 3).toFixed(2));
    t.setAttribute("ry", Math.max(0, open * 0.45 - 1).toFixed(2));
    t.setAttribute("cy", (118 + open * 0.45).toFixed(2));
  });

  // ---- Cabeça/olhos seguem o cursor ----
  useEffect(() => {
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    const onMove = (e: PointerEvent) => {
      const svg = rootRef.current;
      if (!svg) return;
      const r = svg.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.35);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 500);
      tx = (dx / d) * k;
      ty = (dy / d) * k;
    };
    const loop = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      faceRef.current?.setAttribute("transform", `translate(${(cx * 5).toFixed(2)} ${(cy * 4).toFixed(2)})`);
      pupilsRef.current?.setAttribute("transform", `translate(${(cx * 4).toFixed(2)} ${(cy * 4).toFixed(2)})`);
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const happy = mood === "happy";
  const thinking = mood === "thinking";
  const pointing = mood === "pointing";

  return (
    <svg
      ref={rootRef}
      viewBox="0 0 240 260"
      width={size}
      height={(size * 260) / 240}
      className={cn("select-none overflow-visible", onClick && "cursor-pointer", className)}
      onClick={onClick}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="tiger-body" cx="40%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#F5921A" />
          <stop offset="60%" stopColor="#E8720C" />
          <stop offset="100%" stopColor="#C55A08" />
        </radialGradient>
        <radialGradient id="tiger-face" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#F9A83A" />
          <stop offset="100%" stopColor="#E8720C" />
        </radialGradient>
        <radialGradient id="tiger-muzzle" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="100%" stopColor="#f0e6d6" />
        </radialGradient>
      </defs>

      {/* sombra no chão */}
      <ellipse cx="120" cy="252" rx="52" ry="7" fill="currentColor" opacity="0.12" className="motion-safe:animate-[pulse_3.2s_ease-in-out_infinite]" />

      <g className="origin-bottom motion-safe:animate-bob" style={{ transformBox: "fill-box" }}>

        {/* cauda — atrás do corpo */}
        <g style={{ transformOrigin: "178px 190px" }}>
          <path d="M174 188 Q206 170 218 142 Q224 128 216 122" stroke="#E8720C" strokeWidth="12" strokeLinecap="round" fill="none" />
          <path d="M174 188 Q206 170 218 142 Q224 128 216 122" stroke="#1a1a1a" strokeWidth="3" strokeLinecap="round" fill="none" strokeDasharray="8 14" strokeDashoffset="4" />
        </g>

        {/* pernas */}
        <path d="M96 218 L92 240 Q92 248 100 248 L108 248" fill="#E8720C" stroke="#C55A08" strokeWidth="2" />
        <path d="M144 218 L148 240 Q148 248 140 248 L132 248" fill="#E8720C" stroke="#C55A08" strokeWidth="2" />
        {/* patas (pés) */}
        <ellipse cx="104" cy="247" rx="12" ry="5" fill="#C55A08" />
        <ellipse cx="136" cy="247" rx="12" ry="5" fill="#C55A08" />

        {/* corpo/torso */}
        <path d="M120 70 C168 70 186 108 186 148 C186 196 164 224 120 224 C76 224 54 196 54 148 C54 108 72 70 120 70 Z" fill="url(#tiger-body)" />

        {/* barriga/peito branco */}
        <ellipse cx="120" cy="168" rx="32" ry="40" fill="#fff" opacity="0.85" />

        {/* jaqueta vermelha — aberta na frente */}
        <path d="M120 90 C158 90 176 118 178 148 C180 180 168 210 148 222 L120 224 L92 222 C72 210 60 180 62 148 C64 118 82 90 120 90 Z" fill="none" />
        {/* lado esquerdo da jaqueta */}
        <path d="M74 108 C66 130 62 155 64 180 C66 200 76 216 92 222 L104 224 L104 148 C104 128 96 112 86 102 Z" fill="#CC2222" />
        <path d="M74 108 L86 102" stroke="#E63333" strokeWidth="2" />
        {/* lado direito da jaqueta */}
        <path d="M166 108 C174 130 178 155 176 180 C174 200 164 216 148 222 L136 224 L136 148 C136 128 144 112 154 102 Z" fill="#CC2222" />
        <path d="M166 108 L154 102" stroke="#E63333" strokeWidth="2" />
        {/* gola */}
        <path d="M86 102 Q104 92 120 90 Q136 92 154 102 L148 112 Q134 100 120 98 Q106 100 92 112 Z" fill="#E63333" />
        {/* lapelas */}
        <path d="M92 112 L104 148 L104 118 Z" fill="#E63333" opacity="0.6" />
        <path d="M148 112 L136 148 L136 118 Z" fill="#E63333" opacity="0.6" />

        {/* rosto */}
        <g ref={faceRef}>
          {/* cabeça (formato tigre — mais larga em cima) */}
          <ellipse cx="120" cy="82" rx="52" ry="42" fill="url(#tiger-face)" />

          {/* orelhas */}
          <ellipse cx="78" cy="48" rx="14" ry="16" fill="#E8720C" stroke="#C55A08" strokeWidth="2" />
          <ellipse cx="78" cy="48" rx="8" ry="10" fill="#F5B0B0" />
          <ellipse cx="162" cy="48" rx="14" ry="16" fill="#E8720C" stroke="#C55A08" strokeWidth="2" />
          <ellipse cx="162" cy="48" rx="8" ry="10" fill="#F5B0B0" />

          {/* listras da testa */}
          <g stroke="#1a1a1a" strokeWidth="3.5" strokeLinecap="round" fill="none">
            <path d="M108 54 L102 44" />
            <path d="M120 52 L120 40" />
            <path d="M132 54 L138 44" />
          </g>

          {/* focinho branco */}
          <ellipse cx="120" cy="98" rx="28" ry="18" fill="url(#tiger-muzzle)" />

          {/* nariz */}
          <path d="M115 92 Q120 88 125 92 Q120 96 115 92 Z" fill="#1a1a1a" />

          {/* bochechas */}
          <ellipse cx="84" cy="96" rx="9" ry="5" fill="#e58f7a" opacity={happy ? 0.6 : 0.2} style={{ transition: "opacity 300ms" }} />
          <ellipse cx="156" cy="96" rx="9" ry="5" fill="#e58f7a" opacity={happy ? 0.6 : 0.2} style={{ transition: "opacity 300ms" }} />

          {/* bigodes */}
          <g stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5">
            <line x1="92" y1="94" x2="62" y2="88" />
            <line x1="92" y1="98" x2="60" y2="98" />
            <line x1="92" y1="102" x2="62" y2="108" />
            <line x1="148" y1="94" x2="178" y2="88" />
            <line x1="148" y1="98" x2="180" y2="98" />
            <line x1="148" y1="102" x2="178" y2="108" />
          </g>

          {/* sobrancelhas */}
          <g stroke="#1a1a1a" strokeWidth="3.5" strokeLinecap="round" fill="none" style={{ transition: "transform 300ms" }}>
            <path d={thinking ? "M92 64 Q102 58 112 66" : happy ? "M92 62 Q102 54 112 62" : "M94 66 Q102 62 110 66"} />
            <path d={thinking ? "M128 62 Q138 54 148 58" : happy ? "M128 62 Q138 54 148 62" : "M130 66 Q138 62 146 66"} />
          </g>

          {/* olhos */}
          {happy ? (
            <g stroke="#1a1a1a" strokeWidth="4.5" strokeLinecap="round" fill="none">
              <path d="M92 78 Q102 66 112 78" />
              <path d="M128 78 Q138 66 148 78" />
            </g>
          ) : (
            <g className="motion-safe:animate-blink" style={{ transformOrigin: "120px 76px", transformBox: "view-box" }}>
              <ellipse cx="102" cy="76" rx="10" ry="12" fill="#fff" stroke="#1a1a1a" strokeWidth="2.5" />
              <ellipse cx="138" cy="76" rx="10" ry="12" fill="#fff" stroke="#1a1a1a" strokeWidth="2.5" />
              <g ref={pupilsRef}>
                <circle cx={thinking ? 99 : 102} cy={thinking ? 72 : 78} r="5.5" fill="#1a1a1a" />
                <circle cx={thinking ? 135 : 138} cy={thinking ? 72 : 78} r="5.5" fill="#1a1a1a" />
                <circle cx={thinking ? 101 : 104} cy={thinking ? 70 : 75} r="1.8" fill="#fff" />
                <circle cx={thinking ? 137 : 140} cy={thinking ? 70 : 75} r="1.8" fill="#fff" />
              </g>
            </g>
          )}

          {/* boca */}
          <g>
            {!speaking && (happy || mood === "idle" || mood === "pointing") ? (
              <path d={happy ? "M108 110 Q120 124 132 110" : "M112 112 Q120 118 128 112"} stroke="#1a1a1a" strokeWidth="3" strokeLinecap="round" fill={happy ? "#8f3b2f" : "none"} />
            ) : null}
            <g opacity={speaking || thinking || mood === "neutral" ? 1 : 0}>
              <ellipse ref={mouthRef} cx="120" cy="116" rx="7" ry="1.2" fill="#6e2a22" stroke="#1a1a1a" strokeWidth="2" />
              <ellipse ref={tongueRef} cx="120" cy="117" rx="4.5" ry="0" fill="#e58f7a" />
            </g>
          </g>
        </g>

        {/* braço esquerdo — aponta para a questão no estado "pointing" */}
        <g
          style={{
            transformOrigin: "68px 140px",
            transform: pointing ? "rotate(48deg)" : happy ? "rotate(95deg)" : thinking ? "rotate(-6deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <path d="M68 138 Q44 148 36 168" stroke="#E8720C" strokeWidth="14" strokeLinecap="round" fill="none" />
          {/* manga vermelha */}
          <path d="M68 138 Q56 142 50 152" stroke="#CC2222" strokeWidth="16" strokeLinecap="round" fill="none" />
          {/* pata/mão */}
          <circle cx="35" cy="170" r="10" fill="#F5921A" stroke="#C55A08" strokeWidth="2" />
          {pointing && <path d="M30 174 L16 182" stroke="#C55A08" strokeWidth="5" strokeLinecap="round" />}
        </g>

        {/* braço direito */}
        <g
          style={{
            transformOrigin: "172px 140px",
            transform: thinking ? "rotate(150deg)" : happy ? "rotate(-95deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <path d="M172 138 Q196 148 204 168" stroke="#E8720C" strokeWidth="14" strokeLinecap="round" fill="none" />
          {/* manga vermelha */}
          <path d="M172 138 Q184 142 190 152" stroke="#CC2222" strokeWidth="16" strokeLinecap="round" fill="none" />
          {/* pata/mão */}
          <circle cx="205" cy="170" r="10" fill="#F5921A" stroke="#C55A08" strokeWidth="2" />
        </g>
      </g>

      {/* balões de estado */}
      {thinking && (
        <g className="motion-safe:animate-bounce" style={{ animationDuration: "1.6s" }}>
          <circle cx="200" cy="32" r="16" fill="#fff8f0" stroke="#1a1a1a" strokeWidth="2.5" />
          <text x="200" y="40" textAnchor="middle" fontSize="22" fontWeight="800" fill="#1a1a1a">?</text>
        </g>
      )}
      {happy && (
        <g fill="#F5921A">
          <path d="M30 50 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" className="motion-safe:animate-ping" style={{ transformOrigin: "30px 64px", animationDuration: "1.4s" }} />
          <path d="M208 30 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" />
        </g>
      )}
    </svg>
  );
}
