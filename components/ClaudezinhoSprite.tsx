"use client";

/**
 * Mascote Spike — fantasminha estilo emoji WhatsApp com espinhos.
 *
 * Corpo arredondado e liso com base ondulada suave, mãos com dedos,
 * olhos grandes e expressivos, espinhos no topo.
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
  size?: number;
}

export function ClaudezinhoSprite({ mood, speaking, className, onClick, size = 220 }: Props) {
  const rootRef = useRef<SVGSVGElement>(null);
  const faceRef = useRef<SVGGElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const mouthRef = useRef<SVGEllipseElement>(null);
  const tongueRef = useRef<SVGEllipseElement>(null);

  useMouthValue((v) => {
    const m = mouthRef.current;
    const t = tongueRef.current;
    if (!m || !t) return;
    const open = 1.5 + v * 11;
    m.setAttribute("ry", open.toFixed(2));
    m.setAttribute("rx", (8 + v * 4).toFixed(2));
    t.setAttribute("ry", Math.max(0, open * 0.4 - 1).toFixed(2));
    t.setAttribute("cy", (176 + open * 0.4).toFixed(2));
  });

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
      viewBox="0 0 240 280"
      width={size}
      height={(size * 280) / 240}
      className={cn("select-none overflow-visible", onClick && "cursor-pointer", className)}
      onClick={onClick}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="sp-body" cx="38%" cy="28%" r="78%">
          <stop offset="0%" stopColor="#F0EAFF" />
          <stop offset="40%" stopColor="#D8CCF4" />
          <stop offset="100%" stopColor="#B8A4E0" />
        </radialGradient>
        <radialGradient id="sp-glow" cx="35%" cy="25%" r="45%">
          <stop offset="0%" stopColor="#fff" opacity="0.6" />
          <stop offset="100%" stopColor="#fff" opacity="0" />
        </radialGradient>
        <radialGradient id="sp-eye-iris" cx="45%" cy="38%" r="55%">
          <stop offset="0%" stopColor="#9B6EF0" />
          <stop offset="60%" stopColor="#7B4ED8" />
          <stop offset="100%" stopColor="#5C30B8" />
        </radialGradient>
        <linearGradient id="sp-spike" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#C0AAE8" />
          <stop offset="100%" stopColor="#8B6CD8" />
        </linearGradient>
      </defs>

      {/* sombra */}
      <ellipse cx="120" cy="268" rx="44" ry="8" fill="currentColor" opacity="0.1" className="motion-safe:animate-[pulse_3.2s_ease-in-out_infinite]" />

      <g className="origin-bottom motion-safe:animate-bob" style={{ transformBox: "fill-box" }}>

        {/* ===== CORPO — arredondado com cauda ondulada ===== */}
        <path
          d="M120 50
             C175 50 200 95 200 145
             L200 210
             Q200 228 190 236
             Q182 244 176 234
             Q170 224 162 236
             Q154 248 146 236
             Q138 224 130 238
             Q122 252 114 238
             Q106 224 98 236
             Q90 248 82 236
             Q74 224 68 234
             Q62 244 54 236
             Q44 228 44 210
             L44 145
             C44 95 69 50 120 50 Z"
          fill="url(#sp-body)"
          stroke="#A490D0"
          strokeWidth="1.5"
        />

        {/* brilho — efeito 3D/glossy como o emoji */}
        <ellipse cx="98" cy="110" rx="40" ry="55" fill="url(#sp-glow)" />

        {/* ===== ESPINHOS ===== */}
        <g fill="url(#sp-spike)" stroke="#7858C0" strokeWidth="1">
          <path d="M88 56 Q84 30 78 16 Q84 26 90 40 Q92 46 94 52 Z" />
          <path d="M106 48 Q102 16 98 2 Q104 14 108 32 Q110 40 112 46 Z" />
          <path d="M124 46 Q126 10 130 -2 Q128 12 126 32 Q124 40 124 44 Z" />
          <path d="M140 48 Q144 20 148 8 Q146 22 142 38 Q140 44 138 48 Z" />
          <path d="M154 56 Q158 34 164 22 Q160 32 156 44 Q154 50 152 54 Z" />
        </g>

        {/* ===== BRAÇO ESQUERDO com mão detalhada ===== */}
        <g
          style={{
            transformOrigin: "54px 155px",
            transform: pointing ? "rotate(45deg)" : happy ? "rotate(70deg)" : thinking ? "rotate(-10deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          {/* braço */}
          <path d="M54 152 Q34 162 18 178" stroke="#D0BEF0" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M54 152 Q34 162 18 178" stroke="#B8A4E0" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.25" />
          {/* palma */}
          <ellipse cx="16" cy="182" rx="12" ry="10" fill="#E8DEF8" stroke="#B8A4E0" strokeWidth="1.2" />
          {/* dedos — 4 dedos + polegar */}
          <g fill="#E8DEF8" stroke="#B8A4E0" strokeWidth="1">
            {/* polegar */}
            <ellipse cx="6" cy="174" rx="5" ry="4" transform="rotate(-30 6 174)" />
            {/* indicador */}
            <rect x="4" y="184" width="6" height="14" rx="3" transform="rotate(10 7 191)" />
            {/* médio */}
            <rect x="10" y="186" width="6" height="15" rx="3" transform="rotate(0 13 193)" />
            {/* anelar */}
            <rect x="16" y="186" width="6" height="13" rx="3" transform="rotate(-8 19 192)" />
            {/* mínimo */}
            <rect x="22" y="185" width="5" height="11" rx="2.5" transform="rotate(-15 24 190)" />
          </g>
          {pointing && (
            <g>
              <rect x="-2" y="182" width="6" height="20" rx="3" fill="#E8DEF8" stroke="#B8A4E0" strokeWidth="1" transform="rotate(25 1 192)" />
            </g>
          )}
        </g>

        {/* ===== BRAÇO DIREITO com mão detalhada ===== */}
        <g
          style={{
            transformOrigin: "186px 155px",
            transform: thinking ? "rotate(140deg)" : happy ? "rotate(-70deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <path d="M186 152 Q206 162 222 178" stroke="#D0BEF0" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M186 152 Q206 162 222 178" stroke="#B8A4E0" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.25" />
          <ellipse cx="224" cy="182" rx="12" ry="10" fill="#E8DEF8" stroke="#B8A4E0" strokeWidth="1.2" />
          <g fill="#E8DEF8" stroke="#B8A4E0" strokeWidth="1">
            <ellipse cx="234" cy="174" rx="5" ry="4" transform="rotate(30 234 174)" />
            <rect x="230" y="184" width="6" height="14" rx="3" transform="rotate(-10 233 191)" />
            <rect x="224" y="186" width="6" height="15" rx="3" transform="rotate(0 227 193)" />
            <rect x="218" y="186" width="6" height="13" rx="3" transform="rotate(8 221 192)" />
            <rect x="213" y="185" width="5" height="11" rx="2.5" transform="rotate(15 215 190)" />
          </g>
        </g>

        {/* ===== ROSTO ===== */}
        <g ref={faceRef}>
          {/* bochechas (blush) */}
          <ellipse cx="76" cy="152" rx="16" ry="9" fill="#D898D0" opacity={happy ? 0.5 : 0.18} style={{ transition: "opacity 300ms" }} />
          <ellipse cx="164" cy="152" rx="16" ry="9" fill="#D898D0" opacity={happy ? 0.5 : 0.18} style={{ transition: "opacity 300ms" }} />

          {/* sobrancelhas */}
          <g stroke="#5838A0" strokeWidth="3.5" strokeLinecap="round" fill="none" style={{ transition: "transform 300ms" }}>
            <path d={thinking ? "M80 110 Q96 100 112 112" : happy ? "M82 106 Q96 96 110 106" : "M84 112 Q96 106 108 112"} />
            <path d={thinking ? "M128 108 Q144 96 160 100" : happy ? "M130 106 Q144 96 158 106" : "M132 112 Q144 106 156 112"} />
          </g>

          {/* olhos — grandes e redondos como o emoji */}
          {happy ? (
            <g stroke="#3A2080" strokeWidth="5" strokeLinecap="round" fill="none">
              <path d="M82 130 Q97 114 112 130" />
              <path d="M128 130 Q143 114 158 130" />
            </g>
          ) : (
            <g className="motion-safe:animate-blink" style={{ transformOrigin: "120px 128px", transformBox: "view-box" }}>
              {/* sclera — bem grandes */}
              <ellipse cx="97" cy="128" rx="18" ry="20" fill="#fff" stroke="#3A2080" strokeWidth="2.5" />
              <ellipse cx="143" cy="128" rx="18" ry="20" fill="#fff" stroke="#3A2080" strokeWidth="2.5" />
              <g ref={pupilsRef}>
                {/* iris roxa */}
                <circle cx={thinking ? 93 : 97} cy={thinking ? 126 : 130} r="11" fill="url(#sp-eye-iris)" />
                <circle cx={thinking ? 139 : 143} cy={thinking ? 126 : 130} r="11" fill="url(#sp-eye-iris)" />
                {/* pupila */}
                <circle cx={thinking ? 93 : 97} cy={thinking ? 126 : 130} r="6" fill="#1a1a1a" />
                <circle cx={thinking ? 139 : 143} cy={thinking ? 126 : 130} r="6" fill="#1a1a1a" />
                {/* brilho grande */}
                <circle cx={thinking ? 100 : 104} cy={thinking ? 122 : 125} r="4.5" fill="#fff" />
                <circle cx={thinking ? 146 : 150} cy={thinking ? 122 : 125} r="4.5" fill="#fff" />
                {/* brilho pequeno */}
                <circle cx={thinking ? 90 : 94} cy={thinking ? 131 : 135} r="2.2" fill="#fff" opacity="0.6" />
                <circle cx={thinking ? 136 : 140} cy={thinking ? 131 : 135} r="2.2" fill="#fff" opacity="0.6" />
              </g>
            </g>
          )}

          {/* boca */}
          <g>
            {!speaking && (happy || mood === "idle" || mood === "pointing") ? (
              <path d={happy ? "M102 168 Q120 188 138 168" : "M108 170 Q120 178 132 170"} stroke="#3A2080" strokeWidth="3" strokeLinecap="round" fill={happy ? "#5838A0" : "none"} />
            ) : null}
            <g opacity={speaking || thinking || mood === "neutral" ? 1 : 0}>
              <ellipse ref={mouthRef} cx="120" cy="174" rx="8" ry="1.5" fill="#4828A0" stroke="#3A2080" strokeWidth="2" />
              <ellipse ref={tongueRef} cx="120" cy="175" rx="5" ry="0" fill="#C090E0" />
            </g>
          </g>
        </g>
      </g>

      {/* ===== BALÕES DE ESTADO ===== */}
      {thinking && (
        <g className="motion-safe:animate-bounce" style={{ animationDuration: "1.6s" }}>
          <circle cx="202" cy="44" r="18" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="2.5" />
          <text x="202" y="52" textAnchor="middle" fontSize="24" fontWeight="800" fill="#7B5EC8">?</text>
          <circle cx="186" cy="66" r="5" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="1.5" />
          <circle cx="180" cy="76" r="3" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="1" />
        </g>
      )}
      {happy && (
        <g>
          <g fill="#9B6EF0">
            <path d="M28 50 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" className="motion-safe:animate-ping" style={{ transformOrigin: "28px 64px", animationDuration: "1.4s" }} />
            <path d="M214 30 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" />
          </g>
          <g fill="#C9A0F0" opacity="0.7">
            <path d="M44 34 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "44px 41px", animationDuration: "1.8s", animationDelay: "0.3s" }} />
            <path d="M200 56 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "200px 63px", animationDuration: "2s", animationDelay: "0.6s" }} />
          </g>
        </g>
      )}
    </svg>
  );
}
