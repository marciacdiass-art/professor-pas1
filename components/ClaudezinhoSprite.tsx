"use client";

/**
 * Claudezinho em SVG — avatar de fallback quando o Live2D não está disponível.
 *
 * Não é "apenas uma imagem": mantém todos os requisitos do avatar.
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
    const open = 1.2 + v * 13; // px
    m.setAttribute("ry", open.toFixed(2));
    m.setAttribute("rx", (9 + v * 3).toFixed(2));
    t.setAttribute("ry", Math.max(0, open * 0.45 - 1).toFixed(2));
    t.setAttribute("cy", (153 + open * 0.45).toFixed(2));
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
      const dy = e.clientY - (r.top + r.height * 0.4);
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
        <radialGradient id="cz-body" cx="40%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#3f94a2" />
          <stop offset="60%" stopColor="#1a5f6c" />
          <stop offset="100%" stopColor="#123e47" />
        </radialGradient>
        <radialGradient id="cz-face" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#fbf8f2" />
          <stop offset="100%" stopColor="#ebdcc1" />
        </radialGradient>
      </defs>

      {/* sombra no chão */}
      <ellipse cx="120" cy="248" rx="62" ry="8" fill="currentColor" opacity="0.12" className="motion-safe:animate-[pulse_3.2s_ease-in-out_infinite]" />

      <g className="origin-bottom motion-safe:animate-bob" style={{ transformBox: "fill-box" }}>
        {/* corpo */}
        <path d="M120 40 C178 40 206 84 206 146 C206 206 170 236 120 236 C70 236 34 206 34 146 C34 84 62 40 120 40 Z" fill="url(#cz-body)" />
        {/* cachecol areia */}
        <path d="M58 196 Q120 222 182 196 L184 210 Q120 238 56 210 Z" fill="#cfa874" />
        <path d="M150 210 l10 26 l-14 -2 z" fill="#c39258" />

        {/* rosto */}
        <g ref={faceRef}>
          <ellipse cx="120" cy="130" rx="66" ry="58" fill="url(#cz-face)" />

          {/* bochechas */}
          <ellipse cx="78" cy="148" rx="11" ry="6" fill="#e58f7a" opacity={happy ? 0.6 : 0.25} style={{ transition: "opacity 300ms" }} />
          <ellipse cx="162" cy="148" rx="11" ry="6" fill="#e58f7a" opacity={happy ? 0.6 : 0.25} style={{ transition: "opacity 300ms" }} />

          {/* sobrancelhas */}
          <g stroke="#123e47" strokeWidth="4" strokeLinecap="round" fill="none" style={{ transition: "transform 300ms" }}>
            <path d={thinking ? "M84 98 Q96 92 108 100" : happy ? "M84 96 Q96 88 108 96" : "M86 100 Q96 95 106 100"} />
            <path d={thinking ? "M132 96 Q144 88 156 92" : happy ? "M132 96 Q144 88 156 96" : "M134 100 Q144 95 154 100"} />
          </g>

          {/* olhos (com piscar) */}
          {happy ? (
            <g stroke="#123e47" strokeWidth="5" strokeLinecap="round" fill="none">
              <path d="M84 124 Q96 110 108 124" />
              <path d="M132 124 Q144 110 156 124" />
            </g>
          ) : (
            <g className="motion-safe:animate-blink" style={{ transformOrigin: "120px 122px", transformBox: "view-box" }}>
              <ellipse cx="96" cy="122" rx="12" ry="14" fill="#fff" stroke="#123e47" strokeWidth="2.5" />
              <ellipse cx="144" cy="122" rx="12" ry="14" fill="#fff" stroke="#123e47" strokeWidth="2.5" />
              <g ref={pupilsRef}>
                <circle cx={thinking ? 92 : 96} cy={thinking ? 117 : 124} r="6.5" fill="#0d2c33" />
                <circle cx={thinking ? 140 : 144} cy={thinking ? 117 : 124} r="6.5" fill="#0d2c33" />
                <circle cx={thinking ? 94 : 98} cy={thinking ? 115 : 121} r="2" fill="#fff" />
                <circle cx={thinking ? 142 : 146} cy={thinking ? 115 : 121} r="2" fill="#fff" />
              </g>
            </g>
          )}

          {/* boca: elipse animada pelo lip-sync + sorriso quando parado/feliz */}
          <g>
            {!speaking && (happy || mood === "idle" || mood === "pointing") ? (
              <path d={happy ? "M100 148 Q120 170 140 148" : "M106 150 Q120 160 134 150"} stroke="#123e47" strokeWidth="4" strokeLinecap="round" fill={happy ? "#8f3b2f" : "none"} />
            ) : null}
            <g opacity={speaking || thinking || mood === "neutral" ? 1 : 0}>
              <ellipse ref={mouthRef} cx="120" cy="153" rx="9" ry="1.2" fill="#6e2a22" stroke="#123e47" strokeWidth="2.5" />
              <ellipse ref={tongueRef} cx="120" cy="154" rx="5" ry="0" fill="#e58f7a" />
            </g>
          </g>
        </g>

        {/* braço esquerdo (do observador) — aponta para a questão no estado "pointing" */}
        <g
          style={{
            transformOrigin: "62px 170px",
            transform: pointing ? "rotate(48deg)" : happy ? "rotate(95deg)" : thinking ? "rotate(-6deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <path d="M64 168 Q36 176 28 200" stroke="#123e47" strokeWidth="16" strokeLinecap="round" fill="none" />
          <circle cx="27" cy="202" r="11" fill="#ebdcc1" stroke="#123e47" strokeWidth="3" />
          {pointing && <path d="M22 206 L8 214" stroke="#123e47" strokeWidth="6" strokeLinecap="round" />}
        </g>

        {/* braço direito — mão no queixo quando pensativo */}
        <g
          style={{
            transformOrigin: "178px 170px",
            transform: thinking ? "rotate(150deg)" : happy ? "rotate(-95deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <path d="M176 168 Q204 176 212 200" stroke="#123e47" strokeWidth="16" strokeLinecap="round" fill="none" />
          <circle cx="213" cy="202" r="11" fill="#ebdcc1" stroke="#123e47" strokeWidth="3" />
        </g>

        {/* capelo (chapéu de formatura) */}
        <g transform="rotate(-8 120 44)">
          <path d="M120 22 L176 40 L120 58 L64 40 Z" fill="#0d2c33" />
          <path d="M92 50 L92 62 Q120 74 148 62 L148 50 L120 58 Z" fill="#123e47" />
          <path d="M170 42 L172 70" stroke="#cfa874" strokeWidth="3" />
          <circle cx="172" cy="72" r="5" fill="#cfa874" />
        </g>
      </g>

      {/* balões de estado */}
      {thinking && (
        <g className="motion-safe:animate-bounce" style={{ animationDuration: "1.6s" }}>
          <circle cx="206" cy="58" r="16" fill="#fbf8f2" stroke="#123e47" strokeWidth="2.5" />
          <text x="206" y="66" textAnchor="middle" fontSize="22" fontWeight="800" fill="#123e47">?</text>
        </g>
      )}
      {happy && (
        <g fill="#cfa874">
          <path d="M30 60 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" className="motion-safe:animate-ping" style={{ transformOrigin: "30px 74px", animationDuration: "1.4s" }} />
          <path d="M208 40 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" />
        </g>
      )}
    </svg>
  );
}
