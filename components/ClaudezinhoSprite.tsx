"use client";

/**
 * Mascote Spike — fantasma clássico de lençol estilo cartoon.
 *
 * Corpo fluido que afina embaixo com bordas onduladas, braços drapeados,
 * olhos ovais escuros e boca oval grande com lip-sync.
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
    const open = 2 + v * 18;
    m.setAttribute("ry", open.toFixed(2));
    m.setAttribute("rx", (10 + v * 5).toFixed(2));
    t.setAttribute("ry", Math.max(0, open * 0.35 - 1).toFixed(2));
    t.setAttribute("cy", (172 + open * 0.3).toFixed(2));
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
      const dy = e.clientY - (r.top + r.height * 0.3);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 500);
      tx = (dx / d) * k;
      ty = (dy / d) * k;
    };
    const loop = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      faceRef.current?.setAttribute("transform", `translate(${(cx * 5).toFixed(2)} ${(cy * 4).toFixed(2)})`);
      pupilsRef.current?.setAttribute("transform", `translate(${(cx * 3.5).toFixed(2)} ${(cy * 3).toFixed(2)})`);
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
      viewBox="0 0 260 340"
      width={size}
      height={(size * 340) / 260}
      className={cn("select-none overflow-visible", onClick && "cursor-pointer", className)}
      onClick={onClick}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="sp-body" cx="40%" cy="22%" r="80%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#F0ECF6" />
          <stop offset="100%" stopColor="#D8D0E4" />
        </radialGradient>
        <radialGradient id="sp-glow" cx="32%" cy="20%" r="40%">
          <stop offset="0%" stopColor="#fff" opacity="0.9" />
          <stop offset="100%" stopColor="#fff" opacity="0" />
        </radialGradient>
        <linearGradient id="sp-shade-l" x1="0" y1="0" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#C0B8D0" opacity="0.5" />
          <stop offset="100%" stopColor="#C0B8D0" opacity="0" />
        </linearGradient>
        <linearGradient id="sp-shade-r" x1="1" y1="0" x2="0" y2="0.5">
          <stop offset="0%" stopColor="#C0B8D0" opacity="0.4" />
          <stop offset="100%" stopColor="#C0B8D0" opacity="0" />
        </linearGradient>
      </defs>

      {/* sombra no chão */}
      <ellipse cx="130" cy="330" rx="38" ry="6" fill="currentColor" opacity="0.1" className="motion-safe:animate-[pulse_3.2s_ease-in-out_infinite]" />

      <g className="origin-bottom motion-safe:animate-bob" style={{ transformBox: "fill-box" }}>

        {/* ===== BRAÇO ESQUERDO (drapeado de tecido) ===== */}
        <g
          style={{
            transformOrigin: "68px 130px",
            transform: pointing ? "rotate(30deg)" : happy ? "rotate(50deg)" : thinking ? "rotate(-10deg)" : "rotate(0deg)",
            transition: "transform 400ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <path
            d="M68 128
               Q42 140 24 170
               Q18 182 26 190
               Q34 198 28 210
               Q22 222 30 228
               Q38 234 34 244"
            fill="url(#sp-body)"
            stroke="#B8B0C8"
            strokeWidth="1.2"
          />
          {/* sombra no braço */}
          <path d="M56 140 Q38 160 28 185" stroke="#C8C0D8" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.3" />
          {pointing && <path d="M24 190 L8 206" stroke="#D0C8E0" strokeWidth="4" strokeLinecap="round" />}
        </g>

        {/* ===== BRAÇO DIREITO (drapeado) ===== */}
        <g
          style={{
            transformOrigin: "192px 130px",
            transform: thinking ? "rotate(120deg)" : happy ? "rotate(-50deg)" : "rotate(0deg)",
            transition: "transform 400ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <path
            d="M192 128
               Q218 140 236 170
               Q242 182 234 190
               Q226 198 232 210
               Q238 222 230 228
               Q222 234 226 244"
            fill="url(#sp-body)"
            stroke="#B8B0C8"
            strokeWidth="1.2"
          />
          <path d="M204 140 Q222 160 232 185" stroke="#C8C0D8" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.3" />
        </g>

        {/* ===== CORPO — fantasma de lençol ===== */}
        <path
          d="M130 18
             C185 18 218 65 218 120
             L218 200
             Q218 230 208 252
             Q198 274 188 268
             Q178 262 170 278
             Q162 294 152 284
             Q142 274 134 292
             Q126 274 118 284
             Q108 294 100 278
             Q92 262 82 268
             Q72 274 62 252
             Q52 230 52 200
             L52 120
             C52 65 85 18 130 18 Z"
          fill="url(#sp-body)"
          stroke="#B8B0C8"
          strokeWidth="1.5"
        />

        {/* brilho — efeito 3D */}
        <ellipse cx="108" cy="90" rx="38" ry="60" fill="url(#sp-glow)" />

        {/* sombras laterais (dão volume de tecido) */}
        <path d="M56 120 Q52 160 54 200 Q56 230 65 255" fill="url(#sp-shade-l)" />
        <path d="M204 120 Q208 160 206 200 Q204 230 195 255" fill="url(#sp-shade-r)" />

        {/* dobras do tecido */}
        <g stroke="#C0B8D0" strokeWidth="1.2" fill="none" opacity="0.35">
          <path d="M90 180 Q88 210 92 240" />
          <path d="M170 180 Q172 210 168 240" />
          <path d="M130 200 Q128 230 132 260" />
        </g>

        {/* ===== ROSTO ===== */}
        <g ref={faceRef}>
          {/* sobrancelhas (sutis, como vincos no lençol) */}
          <g stroke="#6050A0" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" style={{ transition: "transform 300ms" }}>
            <path d={thinking ? "M88 88 Q102 78 116 90" : happy ? "M90 84 Q102 74 114 84" : "M92 90 Q102 84 112 90"} />
            <path d={thinking ? "M144 86 Q158 74 172 78" : happy ? "M146 84 Q158 74 170 84" : "M148 90 Q158 84 168 90"} />
          </g>

          {/* olhos — ovais escuros estilo fantasma clássico */}
          {happy ? (
            <g stroke="#2A1860" strokeWidth="5" strokeLinecap="round" fill="none">
              <path d="M88 108 Q102 92 116 108" />
              <path d="M144 108 Q158 92 172 108" />
            </g>
          ) : (
            <g className="motion-safe:animate-blink" style={{ transformOrigin: "130px 108px", transformBox: "view-box" }}>
              {/* forma oval escura dos olhos */}
              <ellipse cx="102" cy="108" rx="15" ry="20" fill="#1A1030" />
              <ellipse cx="158" cy="108" rx="15" ry="20" fill="#1A1030" />
              {/* brilho nos olhos */}
              <g ref={pupilsRef}>
                <circle cx={thinking ? 107 : 108} cy={thinking ? 102 : 104} r="5" fill="#fff" opacity="0.85" />
                <circle cx={thinking ? 163 : 164} cy={thinking ? 102 : 104} r="5" fill="#fff" opacity="0.85" />
                <circle cx={thinking ? 99 : 100} cy={thinking ? 112 : 114} r="2.5" fill="#fff" opacity="0.45" />
                <circle cx={thinking ? 155 : 156} cy={thinking ? 112 : 114} r="2.5" fill="#fff" opacity="0.45" />
              </g>
            </g>
          )}

          {/* boca — oval escura grande */}
          <g>
            {!speaking && (happy || mood === "idle" || mood === "pointing") ? (
              <ellipse cx="130" cy="158" rx={happy ? 16 : 10} ry={happy ? 20 : 8} fill="#1A1030" />
            ) : null}
            {!speaking && (happy || mood === "idle" || mood === "pointing") ? (
              <>
                <circle cx={happy ? 136 : 134} cy={happy ? 150 : 153} r="3" fill="#fff" opacity="0.3" />
              </>
            ) : null}
            <g opacity={speaking || thinking || mood === "neutral" ? 1 : 0}>
              <ellipse ref={mouthRef} cx="130" cy="162" rx="10" ry="2" fill="#1A1030" />
              <ellipse ref={tongueRef} cx="130" cy="164" rx="5" ry="0" fill="#8060C0" opacity="0.5" />
            </g>
          </g>
        </g>
      </g>

      {/* ===== BALÕES DE ESTADO ===== */}
      {thinking && (
        <g className="motion-safe:animate-bounce" style={{ animationDuration: "1.6s" }}>
          <circle cx="210" cy="30" r="18" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="2.5" />
          <text x="210" y="38" textAnchor="middle" fontSize="24" fontWeight="800" fill="#7B5EC8">?</text>
          <circle cx="196" cy="52" r="5" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="1.5" />
          <circle cx="190" cy="62" r="3" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="1" />
        </g>
      )}
      {happy && (
        <g>
          <g fill="#9B6EF0">
            <path d="M28 50 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" className="motion-safe:animate-ping" style={{ transformOrigin: "28px 64px", animationDuration: "1.4s" }} />
            <path d="M232 30 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" />
          </g>
          <g fill="#C9A0F0" opacity="0.7">
            <path d="M44 34 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "44px 41px", animationDuration: "1.8s", animationDelay: "0.3s" }} />
            <path d="M218 56 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "218px 63px", animationDuration: "2s", animationDelay: "0.6s" }} />
          </g>
        </g>
      )}
    </svg>
  );
}
