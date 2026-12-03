"use client";

/**
 * Mascote Spike — fantasma clássico de lençol.
 * Corpo único em forma de gota: topo arredondado, alarga no meio, ondula embaixo.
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
    t.setAttribute("cy", (175 + open * 0.3).toFixed(2));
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

  return (
    <svg
      ref={rootRef}
      viewBox="0 0 240 320"
      width={size}
      height={(size * 320) / 240}
      className={cn("select-none overflow-visible", onClick && "cursor-pointer", className)}
      onClick={onClick}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="sp-body" cx="40%" cy="18%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F4F0FA" />
          <stop offset="100%" stopColor="#DDD6E8" />
        </radialGradient>
        <radialGradient id="sp-glow" cx="35%" cy="20%" r="35%">
          <stop offset="0%" stopColor="#fff" opacity="0.9" />
          <stop offset="100%" stopColor="#fff" opacity="0" />
        </radialGradient>
      </defs>

      {/* sombra no chão */}
      <ellipse cx="120" cy="310" rx="34" ry="6" fill="currentColor" opacity="0.1" className="motion-safe:animate-[pulse_3.2s_ease-in-out_infinite]" />

      <g className="origin-bottom motion-safe:animate-bob" style={{ transformBox: "fill-box" }}>

        {/* ===== CORPO — fantasma de lençol: gota arredondada + borda ondulada ===== */}
        <path
          d={`
            M120 20
            C68 20  32 72  32 120
            C32 168 48 210 52 240
            Q54 258 62 268
            Q70 278 72 268
            Q76 254 84 268
            Q90 282 96 270
            Q100 258 108 272
            Q114 286 120 274
            Q126 286 132 272
            Q140 258 144 270
            Q150 282 156 268
            Q164 254 168 268
            Q170 278 178 268
            Q186 258 188 240
            C192 210 208 168 208 120
            C208 72  172 20  120 20
            Z
          `}
          fill="url(#sp-body)"
          stroke="#C0B8D0"
          strokeWidth="1.5"
        />

        {/* brilho — volume 3D */}
        <ellipse cx="100" cy="85" rx="34" ry="50" fill="url(#sp-glow)" />

        {/* sombras laterais */}
        <path d="M42 120 Q36 160 44 200 Q48 220 52 238" stroke="#C0B8D0" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.2" />
        <path d="M198 120 Q204 160 196 200 Q192 220 188 238" stroke="#C0B8D0" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.15" />

        {/* dobras do tecido */}
        <g stroke="#C0B8D0" strokeWidth="1" fill="none" opacity="0.25">
          <path d="M82 180 Q80 210 84 250" />
          <path d="M158 180 Q160 210 156 250" />
          <path d="M120 195 Q118 225 122 260" />
        </g>

        {/* ===== ROSTO ===== */}
        <g ref={faceRef}>
          {/* sobrancelhas */}
          <g stroke="#6050A0" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.5" style={{ transition: "transform 300ms" }}>
            <path d={thinking ? "M82 92 Q96 82 110 92" : happy ? "M84 88 Q96 78 108 88" : "M86 93 Q96 88 106 93"} />
            <path d={thinking ? "M130 90 Q144 78 158 82" : happy ? "M132 88 Q144 78 156 88" : "M134 93 Q144 88 154 93"} />
          </g>

          {/* olhos */}
          {happy ? (
            <g stroke="#2A1860" strokeWidth="4.5" strokeLinecap="round" fill="none">
              <path d="M82 110 Q96 95 110 110" />
              <path d="M130 110 Q144 95 158 110" />
            </g>
          ) : (
            <g className="motion-safe:animate-blink" style={{ transformOrigin: "120px 110px", transformBox: "view-box" }}>
              <ellipse cx="96" cy="110" rx="14" ry="19" fill="#1A1030" />
              <ellipse cx="144" cy="110" rx="14" ry="19" fill="#1A1030" />
              <g ref={pupilsRef}>
                <circle cx={thinking ? 101 : 102} cy={thinking ? 104 : 106} r="4.5" fill="#fff" opacity="0.85" />
                <circle cx={thinking ? 149 : 150} cy={thinking ? 104 : 106} r="4.5" fill="#fff" opacity="0.85" />
                <circle cx={thinking ? 93 : 94} cy={thinking ? 114 : 116} r="2.2" fill="#fff" opacity="0.4" />
                <circle cx={thinking ? 141 : 142} cy={thinking ? 114 : 116} r="2.2" fill="#fff" opacity="0.4" />
              </g>
            </g>
          )}

          {/* boca */}
          <g>
            {!speaking && (happy || mood === "idle" || mood === "pointing") ? (
              <>
                <ellipse cx="120" cy="160" rx={happy ? 15 : 10} ry={happy ? 18 : 8} fill="#1A1030" />
                <circle cx={happy ? 126 : 124} cy={happy ? 153 : 155} r="2.5" fill="#fff" opacity="0.3" />
              </>
            ) : null}
            <g opacity={speaking || thinking || mood === "neutral" ? 1 : 0}>
              <ellipse ref={mouthRef} cx="120" cy="165" rx="10" ry="2" fill="#1A1030" />
              <ellipse ref={tongueRef} cx="120" cy="167" rx="5" ry="0" fill="#8060C0" opacity="0.5" />
            </g>
          </g>
        </g>
      </g>

      {/* ===== BALÕES DE ESTADO ===== */}
      {thinking && (
        <g className="motion-safe:animate-bounce" style={{ animationDuration: "1.6s" }}>
          <circle cx="195" cy="30" r="18" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="2.5" />
          <text x="195" y="38" textAnchor="middle" fontSize="24" fontWeight="800" fill="#7B5EC8">?</text>
          <circle cx="181" cy="52" r="5" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="1.5" />
          <circle cx="175" cy="62" r="3" fill="#F0EAFF" stroke="#7B5EC8" strokeWidth="1" />
        </g>
      )}
      {happy && (
        <g>
          <g fill="#9B6EF0">
            <path d="M24 50 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" className="motion-safe:animate-ping" style={{ transformOrigin: "24px 64px", animationDuration: "1.4s" }} />
            <path d="M216 30 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" />
          </g>
          <g fill="#C9A0F0" opacity="0.7">
            <path d="M38 34 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "38px 41px", animationDuration: "1.8s", animationDelay: "0.3s" }} />
            <path d="M202 56 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "202px 63px", animationDuration: "2s", animationDelay: "0.6s" }} />
          </g>
        </g>
      )}
    </svg>
  );
}
