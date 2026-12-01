"use client";

/**
 * Mascote Spike — fantasminha simpático em SVG.
 *
 * Fantasma cartoon com espinhos no topo da cabeça, olhos grandes expressivos,
 * corpo flutuante com cauda ondulada.
 *  - respiração/bobbing e piscadas (CSS)
 *  - olhos seguem o cursor (pointermove → transform via ref)
 *  - LIP-SYNC: lê o lipSyncBus a cada frame e altera a abertura da boca
 *  - estados: idle, neutral, happy, thinking, pointing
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
    const open = 1.2 + v * 10;
    m.setAttribute("ry", open.toFixed(2));
    m.setAttribute("rx", (7 + v * 3).toFixed(2));
    t.setAttribute("ry", Math.max(0, open * 0.45 - 1).toFixed(2));
    t.setAttribute("cy", (158 + open * 0.45).toFixed(2));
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
      viewBox="0 0 240 300"
      width={size}
      height={(size * 300) / 240}
      className={cn("select-none overflow-visible", onClick && "cursor-pointer", className)}
      onClick={onClick}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="sp-body" cx="40%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#E8DFF8" />
          <stop offset="50%" stopColor="#C9B8F0" />
          <stop offset="100%" stopColor="#A48DD8" />
        </radialGradient>
        <radialGradient id="sp-face-glow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#F0EAFF" />
          <stop offset="100%" stopColor="#D8CCF0" opacity="0" />
        </radialGradient>
        <radialGradient id="sp-eye-iris" cx="45%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#9B6EF0" />
          <stop offset="60%" stopColor="#7B4ED8" />
          <stop offset="100%" stopColor="#5C30B8" />
        </radialGradient>
        <linearGradient id="sp-spike" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#A48DD8" />
          <stop offset="100%" stopColor="#7B5EC8" />
        </linearGradient>
      </defs>

      {/* sombra flutuante */}
      <ellipse cx="120" cy="288" rx="40" ry="8" fill="currentColor" opacity="0.1" className="motion-safe:animate-[pulse_3.2s_ease-in-out_infinite]" />

      <g className="origin-bottom motion-safe:animate-bob" style={{ transformBox: "fill-box" }}>

        {/* ===== CORPO DO FANTASMA ===== */}
        {/* corpo principal — forma de fantasma com cauda ondulada */}
        <path
          d="M120 55
             C170 55 195 90 195 135
             L195 210
             Q195 230 185 240
             Q175 250 170 242
             Q165 234 155 244
             Q145 254 138 244
             Q130 234 120 246
             Q110 234 102 244
             Q95 254 85 244
             Q75 234 70 242
             Q65 250 55 240
             Q45 230 45 210
             L45 135
             C45 90 70 55 120 55 Z"
          fill="url(#sp-body)"
          stroke="#9878C8"
          strokeWidth="1.5"
          opacity="0.95"
        />

        {/* brilho do corpo (efeito translúcido) */}
        <ellipse cx="100" cy="130" rx="35" ry="50" fill="url(#sp-face-glow)" opacity="0.5" />

        {/* barriguinha mais clara */}
        <ellipse cx="120" cy="170" rx="38" ry="45" fill="#EDE5FA" opacity="0.4" />

        {/* ===== ESPINHOS (Spike!) ===== */}
        <g fill="url(#sp-spike)" stroke="#7050B0" strokeWidth="1.2">
          <path d="M90 60 Q88 32 82 20 Q86 28 92 38 Q94 42 96 55 Z" />
          <path d="M108 52 Q104 18 100 4 Q106 16 110 30 Q112 38 114 48 Z" />
          <path d="M126 48 Q128 12 132 0 Q130 14 128 30 Q126 38 126 46 Z" />
          <path d="M142 52 Q146 22 150 10 Q148 24 144 38 Q142 44 140 50 Z" />
          <path d="M154 60 Q158 38 162 28 Q158 36 154 46 Q152 52 150 58 Z" />
        </g>

        {/* ===== BRAÇO ESQUERDO ===== */}
        <g
          style={{
            transformOrigin: "60px 150px",
            transform: pointing ? "rotate(48deg)" : happy ? "rotate(75deg)" : thinking ? "rotate(-8deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <path d="M58 148 Q38 158 24 174" stroke="#C0AAE8" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M58 148 Q38 158 24 174" stroke="#A890D8" strokeWidth="16" strokeLinecap="round" fill="none" opacity="0.3" />
          {/* mãozinha */}
          <circle cx="22" cy="178" r="12" fill="#E0D4F4" stroke="#B8A0D8" strokeWidth="1.5" />
          {pointing && <path d="M14 184 L2 194" stroke="#C0AAE8" strokeWidth="5" strokeLinecap="round" />}
        </g>

        {/* ===== BRAÇO DIREITO ===== */}
        <g
          style={{
            transformOrigin: "180px 150px",
            transform: thinking ? "rotate(140deg)" : happy ? "rotate(-75deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <path d="M182 148 Q202 158 216 174" stroke="#C0AAE8" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M182 148 Q202 158 216 174" stroke="#A890D8" strokeWidth="16" strokeLinecap="round" fill="none" opacity="0.3" />
          <circle cx="218" cy="178" r="12" fill="#E0D4F4" stroke="#B8A0D8" strokeWidth="1.5" />
        </g>

        {/* ===== ROSTO ===== */}
        <g ref={faceRef}>
          {/* bochechas (blush) */}
          <ellipse cx="78" cy="140" rx="14" ry="8" fill="#D8A0D0" opacity={happy ? 0.55 : 0.2} style={{ transition: "opacity 300ms" }} />
          <ellipse cx="162" cy="140" rx="14" ry="8" fill="#D8A0D0" opacity={happy ? 0.55 : 0.2} style={{ transition: "opacity 300ms" }} />

          {/* sobrancelhas */}
          <g stroke="#6040A0" strokeWidth="3.5" strokeLinecap="round" fill="none" style={{ transition: "transform 300ms" }}>
            <path d={thinking ? "M82 102 Q96 94 110 104" : happy ? "M84 98 Q96 88 108 98" : "M86 104 Q96 98 106 104"} />
            <path d={thinking ? "M130 100 Q144 88 158 94" : happy ? "M132 98 Q144 88 156 98" : "M134 104 Q144 98 154 104"} />
          </g>

          {/* olhos */}
          {happy ? (
            <g stroke="#4A2888" strokeWidth="5" strokeLinecap="round" fill="none">
              <path d="M84 120 Q97 106 110 120" />
              <path d="M130 120 Q143 106 156 120" />
            </g>
          ) : (
            <g className="motion-safe:animate-blink" style={{ transformOrigin: "120px 118px", transformBox: "view-box" }}>
              {/* sclera */}
              <ellipse cx="97" cy="118" rx="16" ry="18" fill="#fff" stroke="#4A2888" strokeWidth="2.5" />
              <ellipse cx="143" cy="118" rx="16" ry="18" fill="#fff" stroke="#4A2888" strokeWidth="2.5" />
              {/* iris */}
              <g ref={pupilsRef}>
                <circle cx={thinking ? 94 : 97} cy={thinking ? 116 : 120} r="10" fill="url(#sp-eye-iris)" />
                <circle cx={thinking ? 140 : 143} cy={thinking ? 116 : 120} r="10" fill="url(#sp-eye-iris)" />
                {/* pupila */}
                <circle cx={thinking ? 94 : 97} cy={thinking ? 116 : 120} r="5.5" fill="#1a1a1a" />
                <circle cx={thinking ? 140 : 143} cy={thinking ? 116 : 120} r="5.5" fill="#1a1a1a" />
                {/* brilho */}
                <circle cx={thinking ? 100 : 103} cy={thinking ? 112 : 115} r="4" fill="#fff" />
                <circle cx={thinking ? 146 : 149} cy={thinking ? 112 : 115} r="4" fill="#fff" />
                <circle cx={thinking ? 91 : 94} cy={thinking ? 120 : 124} r="2" fill="#fff" opacity="0.6" />
                <circle cx={thinking ? 137 : 140} cy={thinking ? 120 : 124} r="2" fill="#fff" opacity="0.6" />
              </g>
            </g>
          )}

          {/* boca */}
          <g>
            {!speaking && (happy || mood === "idle" || mood === "pointing") ? (
              <path d={happy ? "M104 150 Q120 168 136 150" : "M110 152 Q120 160 130 152"} stroke="#4A2888" strokeWidth="3" strokeLinecap="round" fill={happy ? "#6040A0" : "none"} />
            ) : null}
            <g opacity={speaking || thinking || mood === "neutral" ? 1 : 0}>
              <ellipse ref={mouthRef} cx="120" cy="156" rx="7" ry="1.2" fill="#5030A0" stroke="#4A2888" strokeWidth="2" />
              <ellipse ref={tongueRef} cx="120" cy="157" rx="4.5" ry="0" fill="#C090E0" />
            </g>
          </g>
        </g>
      </g>

      {/* ===== BALÕES DE ESTADO ===== */}
      {thinking && (
        <g className="motion-safe:animate-bounce" style={{ animationDuration: "1.6s" }}>
          <circle cx="200" cy="50" r="18" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="2.5" />
          <text x="200" y="58" textAnchor="middle" fontSize="24" fontWeight="800" fill="#7B5EC8">?</text>
          <circle cx="184" cy="72" r="5" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="1.5" />
          <circle cx="178" cy="82" r="3" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="1" />
        </g>
      )}
      {happy && (
        <g>
          <g fill="#9B6EF0">
            <path d="M28 56 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" className="motion-safe:animate-ping" style={{ transformOrigin: "28px 70px", animationDuration: "1.4s" }} />
            <path d="M212 36 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" />
          </g>
          <g fill="#C9A0F0" opacity="0.7">
            <path d="M44 40 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "44px 47px", animationDuration: "1.8s", animationDelay: "0.3s" }} />
            <path d="M198 60 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "198px 67px", animationDuration: "2s", animationDelay: "0.6s" }} />
          </g>
        </g>
      )}
    </svg>
  );
}
