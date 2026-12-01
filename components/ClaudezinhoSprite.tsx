"use client";

/**
 * Mascote Tigre em SVG — estilo cartoon 3D chibi baseado na referência visual.
 *
 * Tigre antropomórfico com cabeça grande, olhos turquesa, jaqueta vermelha com
 * zíper, shorts vermelhos com bolsos cargo e patas brancas.
 *  - respiração/bobbing e piscadas (CSS, desligáveis)
 *  - olhos e rosto seguem o cursor (pointermove → transform via ref, sem re-render)
 *  - LIP-SYNC: lê o lipSyncBus a cada frame e altera a abertura da boca
 *  - estados: idle, neutral (explicando), happy, thinking, pointing (braço aponta)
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

  // ---- Lip-sync: abertura da boca 0–1 → raio vertical da elipse ----
  useMouthValue((v) => {
    const m = mouthRef.current;
    const t = tongueRef.current;
    if (!m || !t) return;
    const open = 1.2 + v * 10;
    m.setAttribute("ry", open.toFixed(2));
    m.setAttribute("rx", (6.5 + v * 3).toFixed(2));
    t.setAttribute("ry", Math.max(0, open * 0.45 - 1).toFixed(2));
    t.setAttribute("cy", (128 + open * 0.45).toFixed(2));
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
      viewBox="0 0 240 280"
      width={size}
      height={(size * 280) / 240}
      className={cn("select-none overflow-visible", onClick && "cursor-pointer", className)}
      onClick={onClick}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="tg-fur" cx="45%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FCBF49" />
          <stop offset="50%" stopColor="#F5921A" />
          <stop offset="100%" stopColor="#D87010" />
        </radialGradient>
        <radialGradient id="tg-face" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#FCC95C" />
          <stop offset="60%" stopColor="#F5A030" />
          <stop offset="100%" stopColor="#E08018" />
        </radialGradient>
        <radialGradient id="tg-muzzle" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#fffef8" />
          <stop offset="100%" stopColor="#f5e8d4" />
        </radialGradient>
        <radialGradient id="tg-eye-iris" cx="45%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#5EE0D0" />
          <stop offset="60%" stopColor="#2CB8A8" />
          <stop offset="100%" stopColor="#1A9088" />
        </radialGradient>
        <linearGradient id="tg-jacket" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E83838" />
          <stop offset="100%" stopColor="#C02020" />
        </linearGradient>
        <linearGradient id="tg-shorts" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D52828" />
          <stop offset="100%" stopColor="#B01818" />
        </linearGradient>
      </defs>

      {/* sombra no chão */}
      <ellipse cx="120" cy="274" rx="50" ry="6" fill="currentColor" opacity="0.12" className="motion-safe:animate-[pulse_3.2s_ease-in-out_infinite]" />

      <g className="origin-bottom motion-safe:animate-bob" style={{ transformBox: "fill-box" }}>

        {/* ===== CAUDA ===== */}
        <g style={{
          transformOrigin: "165px 190px",
          transform: happy ? "rotate(-10deg)" : thinking ? "rotate(6deg)" : "rotate(0deg)",
          transition: "transform 400ms ease",
        }}>
          <path d="M162 188 Q190 168 206 142 Q214 124 222 118 Q228 114 226 120 Q222 132 216 148" stroke="#F5921A" strokeWidth="13" strokeLinecap="round" fill="none" />
          <path d="M162 188 Q190 168 206 142 Q214 124 222 118" stroke="#D87010" strokeWidth="15" strokeLinecap="round" fill="none" opacity="0.25" />
          {/* listras */}
          <g stroke="#5A2800" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6">
            <path d="M182 174 Q186 170 190 172" />
            <path d="M196 158 Q200 152 204 154" />
            <path d="M210 140 Q214 134 218 136" />
          </g>
        </g>

        {/* ===== PERNAS ===== */}
        {/* perna esquerda */}
        <g>
          <rect x="90" y="220" width="22" height="28" rx="8" fill="url(#tg-shorts)" />
          {/* bolso cargo */}
          <rect x="93" y="230" width="10" height="8" rx="2" fill="#A01818" stroke="#801414" strokeWidth="0.8" />
          <line x1="93" y1="234" x2="103" y2="234" stroke="#801414" strokeWidth="0.6" />
          {/* pata branca */}
          <path d="M88 248 Q86 256 90 260 L112 260 Q116 256 114 248 Z" fill="#FFF8F0" stroke="#E8D8C8" strokeWidth="1.2" />
          {/* dedos */}
          <circle cx="93" cy="260" r="4" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          <circle cx="101" cy="262" r="4" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          <circle cx="109" cy="260" r="4" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          {/* almofada da pata */}
          <ellipse cx="101" cy="256" rx="6" ry="3" fill="#E8B8A0" opacity="0.5" />
        </g>
        {/* perna direita */}
        <g>
          <rect x="128" y="220" width="22" height="28" rx="8" fill="url(#tg-shorts)" />
          <rect x="137" y="230" width="10" height="8" rx="2" fill="#A01818" stroke="#801414" strokeWidth="0.8" />
          <line x1="137" y1="234" x2="147" y2="234" stroke="#801414" strokeWidth="0.6" />
          <path d="M126 248 Q124 256 128 260 L150 260 Q154 256 152 248 Z" fill="#FFF8F0" stroke="#E8D8C8" strokeWidth="1.2" />
          <circle cx="131" cy="260" r="4" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          <circle cx="139" cy="262" r="4" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          <circle cx="147" cy="260" r="4" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          <ellipse cx="139" cy="256" rx="6" ry="3" fill="#E8B8A0" opacity="0.5" />
        </g>

        {/* ===== CORPO / JAQUETA VERMELHA ===== */}
        <path d="M120 130 C156 130 174 150 176 178 C178 200 170 218 155 224 L85 224 C70 218 62 200 64 178 C66 150 84 130 120 130 Z" fill="url(#tg-jacket)" />

        {/* listras de ombro — branco/prata */}
        <path d="M78 148 Q72 142 68 136" stroke="#E8E0D8" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M78 148 Q72 142 68 136" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
        <path d="M162 148 Q168 142 172 136" stroke="#E8E0D8" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M162 148 Q168 142 172 136" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.4" />

        {/* gola — V-neck */}
        <path d="M100 134 L120 158 L140 134" fill="#C02020" stroke="#901818" strokeWidth="1.5" />
        {/* vinco central gola */}
        <line x1="120" y1="134" x2="120" y2="158" stroke="#A01818" strokeWidth="1.2" opacity="0.5" />

        {/* zíper central */}
        <line x1="120" y1="158" x2="120" y2="218" stroke="#B8B0A0" strokeWidth="2.5" />
        <line x1="120" y1="158" x2="120" y2="218" stroke="#D8D0C0" strokeWidth="1" />
        {/* dentes do zíper */}
        <g stroke="#A0988C" strokeWidth="0.8" opacity="0.6">
          <line x1="118" y1="164" x2="122" y2="164" />
          <line x1="118" y1="172" x2="122" y2="172" />
          <line x1="118" y1="180" x2="122" y2="180" />
          <line x1="118" y1="188" x2="122" y2="188" />
          <line x1="118" y1="196" x2="122" y2="196" />
          <line x1="118" y1="204" x2="122" y2="204" />
          <line x1="118" y1="212" x2="122" y2="212" />
        </g>
        {/* puxador do zíper */}
        <rect x="117" y="155" width="6" height="8" rx="2" fill="#C8C0B4" stroke="#A09888" strokeWidth="1" />
        <circle cx="120" cy="161" r="1.2" fill="#888" />

        {/* cinto preto */}
        <rect x="68" y="216" width="104" height="6" rx="2" fill="#2A2420" />
        <rect x="114" y="214" width="12" height="10" rx="2" fill="#C8C0B4" stroke="#A09888" strokeWidth="1" />

        {/* pescoço — conecta cabeça ao corpo */}
        <path d="M104 100 Q120 108 136 100 L138 118 Q120 124 102 118 Z" fill="#F5921A" />
        <path d="M106 108 Q120 114 134 108" fill="#D87010" opacity="0.2" />

        {/* ===== ROSTO ===== */}
        <g ref={faceRef}>
          {/* cabeça — grande e redonda (chibi) */}
          <ellipse cx="120" cy="62" rx="58" ry="52" fill="url(#tg-face)" />

          {/* orelhas */}
          <g>
            {/* esquerda */}
            <ellipse cx="74" cy="24" rx="18" ry="22" fill="#F5921A" stroke="#D87010" strokeWidth="1.5" transform="rotate(-15 74 24)" />
            <ellipse cx="74" cy="24" rx="12" ry="15" fill="#F0A8A0" transform="rotate(-15 74 24)" />
            <ellipse cx="74" cy="24" rx="7" ry="9" fill="#E89090" opacity="0.5" transform="rotate(-15 74 24)" />
            {/* direita */}
            <ellipse cx="166" cy="24" rx="18" ry="22" fill="#F5921A" stroke="#D87010" strokeWidth="1.5" transform="rotate(15 166 24)" />
            <ellipse cx="166" cy="24" rx="12" ry="15" fill="#F0A8A0" transform="rotate(15 166 24)" />
            <ellipse cx="166" cy="24" rx="7" ry="9" fill="#E89090" opacity="0.5" transform="rotate(15 166 24)" />
          </g>

          {/* listras da testa */}
          <g stroke="#5A2800" strokeLinecap="round" fill="none">
            <path d="M104 32 Q98 22 92 18" strokeWidth="5" opacity="0.65" />
            <path d="M120 28 L120 16" strokeWidth="6" opacity="0.7" />
            <path d="M136 32 Q142 22 148 18" strokeWidth="5" opacity="0.65" />
            <path d="M94 38 Q88 32 82 30" strokeWidth="3.5" opacity="0.45" />
            <path d="M146 38 Q152 32 158 30" strokeWidth="3.5" opacity="0.45" />
          </g>

          {/* manchas marrons nas bochechas (como na ref) */}
          <ellipse cx="76" cy="72" rx="10" ry="8" fill="#A05818" opacity="0.35" />
          <ellipse cx="164" cy="72" rx="10" ry="8" fill="#A05818" opacity="0.35" />

          {/* focinho — grande e arredondado */}
          <ellipse cx="120" cy="88" rx="32" ry="22" fill="url(#tg-muzzle)" />
          <ellipse cx="120" cy="88" rx="32" ry="22" fill="none" stroke="#E8D8C0" strokeWidth="0.8" opacity="0.5" />

          {/* nariz (marrom, arredondado como na ref) */}
          <ellipse cx="120" cy="80" rx="8" ry="5.5" fill="#6B3822" />
          <ellipse cx="118" cy="78.5" rx="3" ry="2" fill="#8B5030" opacity="0.5" />
          {/* pontinhos do nariz */}
          <g fill="#4A2818" opacity="0.6">
            <circle cx="114" cy="83" r="1.3" />
            <circle cx="117" cy="84.5" r="1.3" />
            <circle cx="120" cy="85.2" r="1.3" />
            <circle cx="123" cy="84.5" r="1.3" />
            <circle cx="126" cy="83" r="1.3" />
          </g>

          {/* philtrum */}
          <path d="M120 85.5 L120 94" stroke="#D0B8A0" strokeWidth="1.5" opacity="0.4" />

          {/* bochechas (blush) */}
          <ellipse cx="82" cy="88" rx="11" ry="7" fill="#F08870" opacity={happy ? 0.5 : 0.15} style={{ transition: "opacity 300ms" }} />
          <ellipse cx="158" cy="88" rx="11" ry="7" fill="#F08870" opacity={happy ? 0.5 : 0.15} style={{ transition: "opacity 300ms" }} />

          {/* bigodes */}
          <g stroke="#444" strokeLinecap="round" fill="none" opacity="0.35">
            <path d="M88 84 Q68 78 48 76" strokeWidth="1.5" />
            <path d="M88 90 Q64 88 44 90" strokeWidth="1.8" />
            <path d="M88 96 Q68 100 50 106" strokeWidth="1.5" />
            <path d="M152 84 Q172 78 192 76" strokeWidth="1.5" />
            <path d="M152 90 Q176 88 196 90" strokeWidth="1.8" />
            <path d="M152 96 Q172 100 190 106" strokeWidth="1.5" />
          </g>

          {/* sobrancelhas */}
          <g stroke="#3A1800" strokeWidth="3.5" strokeLinecap="round" fill="none" style={{ transition: "transform 300ms" }}>
            <path d={thinking ? "M90 48 Q100 42 110 50" : happy ? "M90 46 Q100 38 110 46" : "M92 50 Q100 46 108 50"} />
            <path d={thinking ? "M130 46 Q140 38 150 42" : happy ? "M130 46 Q140 38 150 46" : "M132 50 Q140 46 148 50"} />
          </g>

          {/* olhos */}
          {happy ? (
            <g stroke="#1a1a1a" strokeWidth="4.5" strokeLinecap="round" fill="none">
              <path d="M90 64 Q100 52 110 64" />
              <path d="M130 64 Q140 52 150 64" />
            </g>
          ) : (
            <g className="motion-safe:animate-blink" style={{ transformOrigin: "120px 62px", transformBox: "view-box" }}>
              {/* sclera — grandes e redondos */}
              <ellipse cx="100" cy="62" rx="14" ry="16" fill="#fff" stroke="#1a1a1a" strokeWidth="2.5" />
              <ellipse cx="140" cy="62" rx="14" ry="16" fill="#fff" stroke="#1a1a1a" strokeWidth="2.5" />
              {/* iris turquesa */}
              <g ref={pupilsRef}>
                <circle cx={thinking ? 97 : 100} cy={thinking ? 60 : 64} r="9" fill="url(#tg-eye-iris)" />
                <circle cx={thinking ? 137 : 140} cy={thinking ? 60 : 64} r="9" fill="url(#tg-eye-iris)" />
                {/* pupila */}
                <circle cx={thinking ? 97 : 100} cy={thinking ? 60 : 64} r="5" fill="#1a1a1a" />
                <circle cx={thinking ? 137 : 140} cy={thinking ? 60 : 64} r="5" fill="#1a1a1a" />
                {/* brilho grande */}
                <circle cx={thinking ? 102 : 105} cy={thinking ? 57 : 60} r="3.5" fill="#fff" />
                <circle cx={thinking ? 142 : 145} cy={thinking ? 57 : 60} r="3.5" fill="#fff" />
                {/* brilho pequeno */}
                <circle cx={thinking ? 95 : 98} cy={thinking ? 63 : 67} r="1.8" fill="#fff" opacity="0.7" />
                <circle cx={thinking ? 135 : 138} cy={thinking ? 63 : 67} r="1.8" fill="#fff" opacity="0.7" />
              </g>
            </g>
          )}

          {/* boca */}
          <g>
            {!speaking && (happy || mood === "idle" || mood === "pointing") ? (
              <path d={happy ? "M108 100 Q120 116 132 100" : "M112 102 Q120 108 128 102"} stroke="#1a1a1a" strokeWidth="3" strokeLinecap="round" fill={happy ? "#8B3028" : "none"} />
            ) : null}
            <g opacity={speaking || thinking || mood === "neutral" ? 1 : 0}>
              <ellipse ref={mouthRef} cx="120" cy="106" rx="6.5" ry="1.2" fill="#6e2a22" stroke="#1a1a1a" strokeWidth="2" />
              <ellipse ref={tongueRef} cx="120" cy="107" rx="4.5" ry="0" fill="#e58f7a" />
            </g>
          </g>
        </g>

        {/* ===== BRAÇO ESQUERDO ===== */}
        <g
          style={{
            transformOrigin: "72px 142px",
            transform: pointing ? "rotate(48deg)" : happy ? "rotate(85deg)" : thinking ? "rotate(-6deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          {/* manga vermelha */}
          <path d="M72 140 Q56 150 44 168" stroke="#D02828" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M72 140 Q56 150 44 168" stroke="#A01818" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.2" />
          {/* listra do ombro na manga */}
          <path d="M68 142 Q62 138 58 134" stroke="#E8E0D8" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          {/* antebraço fur */}
          <path d="M44 168 Q36 180 32 190" stroke="#F5921A" strokeWidth="13" strokeLinecap="round" fill="none" />
          {/* pata branca */}
          <circle cx="31" cy="192" r="12" fill="#FFF8F0" stroke="#E8D8C8" strokeWidth="1.5" />
          <g fill="#F0E4D8">
            <circle cx="24" cy="196" r="4" />
            <circle cx="28" cy="200" r="4" />
            <circle cx="34" cy="200" r="4" />
          </g>
          {/* almofada */}
          <ellipse cx="31" cy="194" rx="5" ry="3.5" fill="#E8B8A0" opacity="0.4" />
          {pointing && <path d="M22 198 L8 208" stroke="#E8D8C8" strokeWidth="5" strokeLinecap="round" />}
        </g>

        {/* ===== BRAÇO DIREITO ===== */}
        <g
          style={{
            transformOrigin: "168px 142px",
            transform: thinking ? "rotate(150deg)" : happy ? "rotate(-85deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <path d="M168 140 Q184 150 196 168" stroke="#D02828" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M168 140 Q184 150 196 168" stroke="#A01818" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.2" />
          <path d="M172 142 Q178 138 182 134" stroke="#E8E0D8" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <path d="M196 168 Q204 180 208 190" stroke="#F5921A" strokeWidth="13" strokeLinecap="round" fill="none" />
          <circle cx="209" cy="192" r="12" fill="#FFF8F0" stroke="#E8D8C8" strokeWidth="1.5" />
          <g fill="#F0E4D8">
            <circle cx="216" cy="196" r="4" />
            <circle cx="212" cy="200" r="4" />
            <circle cx="206" cy="200" r="4" />
          </g>
          <ellipse cx="209" cy="194" rx="5" ry="3.5" fill="#E8B8A0" opacity="0.4" />
        </g>
      </g>

      {/* ===== BALÕES DE ESTADO ===== */}
      {thinking && (
        <g className="motion-safe:animate-bounce" style={{ animationDuration: "1.6s" }}>
          <circle cx="200" cy="14" r="18" fill="#fff8f0" stroke="#1a1a1a" strokeWidth="2.5" />
          <text x="200" y="22" textAnchor="middle" fontSize="24" fontWeight="800" fill="#E8720C">?</text>
          <circle cx="184" cy="36" r="5" fill="#fff8f0" stroke="#1a1a1a" strokeWidth="1.5" />
          <circle cx="178" cy="46" r="3" fill="#fff8f0" stroke="#1a1a1a" strokeWidth="1" />
        </g>
      )}
      {happy && (
        <g>
          <g fill="#F5921A">
            <path d="M28 36 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" className="motion-safe:animate-ping" style={{ transformOrigin: "28px 50px", animationDuration: "1.4s" }} />
            <path d="M212 16 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" />
          </g>
          <g fill="#D4A843" opacity="0.7">
            <path d="M44 20 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "44px 27px", animationDuration: "1.8s", animationDelay: "0.3s" }} />
            <path d="M198 40 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "198px 47px", animationDuration: "2s", animationDelay: "0.6s" }} />
          </g>
        </g>
      )}
    </svg>
  );
}
