"use client";

/**
 * Mascote Tigre em SVG — estilo cartoon 3D baseado na referência visual.
 *
 * Tigre antropomórfico com jaqueta vermelha com zíper, shorts vermelhos
 * com bolsos cargo, patas brancas e olhos turquesa.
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
    m.setAttribute("rx", (6.5 + v * 3).toFixed(2));
    t.setAttribute("ry", Math.max(0, open * 0.45 - 1).toFixed(2));
    t.setAttribute("cy", (133 + open * 0.45).toFixed(2));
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
      viewBox="0 0 240 320"
      width={size}
      height={(size * 320) / 240}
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
      <ellipse cx="120" cy="314" rx="52" ry="6" fill="currentColor" opacity="0.12" className="motion-safe:animate-[pulse_3.2s_ease-in-out_infinite]" />

      <g className="origin-bottom motion-safe:animate-bob" style={{ transformBox: "fill-box" }}>

        {/* ===== CAUDA ===== */}
        <g style={{
          transformOrigin: "168px 210px",
          transform: happy ? "rotate(-10deg)" : thinking ? "rotate(6deg)" : "rotate(0deg)",
          transition: "transform 400ms ease",
        }}>
          <path d="M166 208 Q194 186 210 158 Q218 140 226 134 Q232 130 230 136 Q226 148 220 164" stroke="#F5921A" strokeWidth="13" strokeLinecap="round" fill="none" />
          <path d="M166 208 Q194 186 210 158 Q218 140 226 134" stroke="#D87010" strokeWidth="15" strokeLinecap="round" fill="none" opacity="0.25" />
          <g stroke="#5A2800" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6">
            <path d="M186 192 Q190 188 194 190" />
            <path d="M200 174 Q204 168 208 170" />
            <path d="M214 156 Q218 150 222 152" />
          </g>
        </g>

        {/* ===== PERNAS (mais longas e proporcionais) ===== */}
        {/* perna esquerda */}
        <g>
          {/* coxa fur */}
          <path d="M92 252 L88 278 Q86 284 90 286 L108 286 Q112 284 110 278 L106 252 Z" fill="#F5921A" />
          {/* shorts */}
          <rect x="88" y="248" width="26" height="20" rx="4" fill="url(#tg-shorts)" />
          {/* bolso cargo */}
          <rect x="91" y="254" width="12" height="9" rx="2" fill="#A01818" stroke="#801414" strokeWidth="0.8" />
          <line x1="91" y1="259" x2="103" y2="259" stroke="#801414" strokeWidth="0.6" />
          {/* pata branca */}
          <path d="M86 286 Q84 294 88 298 L110 298 Q114 294 112 286 Z" fill="#FFF8F0" stroke="#E8D8C8" strokeWidth="1.2" />
          <circle cx="91" cy="298" r="4.5" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          <circle cx="99" cy="300" r="4.5" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          <circle cx="107" cy="298" r="4.5" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          <ellipse cx="99" cy="293" rx="7" ry="3.5" fill="#E8B8A0" opacity="0.4" />
        </g>
        {/* perna direita */}
        <g>
          <path d="M134 252 L130 278 Q128 284 132 286 L150 286 Q154 284 152 278 L148 252 Z" fill="#F5921A" />
          <rect x="130" y="248" width="26" height="20" rx="4" fill="url(#tg-shorts)" />
          <rect x="141" y="254" width="12" height="9" rx="2" fill="#A01818" stroke="#801414" strokeWidth="0.8" />
          <line x1="141" y1="259" x2="153" y2="259" stroke="#801414" strokeWidth="0.6" />
          <path d="M128 286 Q126 294 130 298 L152 298 Q156 294 154 286 Z" fill="#FFF8F0" stroke="#E8D8C8" strokeWidth="1.2" />
          <circle cx="133" cy="298" r="4.5" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          <circle cx="141" cy="300" r="4.5" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          <circle cx="149" cy="298" r="4.5" fill="#F0E4D8" stroke="#D8C8B8" strokeWidth="0.8" />
          <ellipse cx="141" cy="293" rx="7" ry="3.5" fill="#E8B8A0" opacity="0.4" />
        </g>

        {/* ===== CORPO / JAQUETA (retangular/trapézio, não balão) ===== */}
        <path d="M120 134 C150 134 168 142 172 158 L176 230 C178 244 168 254 148 256 L92 256 C72 254 62 244 64 230 L68 158 C72 142 90 134 120 134 Z" fill="url(#tg-jacket)" />

        {/* listras de ombro — branco/prata */}
        <path d="M80 148 L68 138" stroke="#E8E0D8" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M80 148 L68 138" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
        <path d="M160 148 L172 138" stroke="#E8E0D8" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        <path d="M160 148 L172 138" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />

        {/* gola V */}
        <path d="M100 138 L120 164 L140 138" fill="#C82828" stroke="#A01818" strokeWidth="1.5" />
        <line x1="120" y1="138" x2="120" y2="164" stroke="#A01818" strokeWidth="1" opacity="0.4" />

        {/* zíper central */}
        <line x1="120" y1="164" x2="120" y2="246" stroke="#B8B0A0" strokeWidth="2.5" />
        <line x1="120" y1="164" x2="120" y2="246" stroke="#D8D0C0" strokeWidth="1" />
        <g stroke="#A0988C" strokeWidth="0.8" opacity="0.5">
          <line x1="118" y1="172" x2="122" y2="172" />
          <line x1="118" y1="182" x2="122" y2="182" />
          <line x1="118" y1="192" x2="122" y2="192" />
          <line x1="118" y1="202" x2="122" y2="202" />
          <line x1="118" y1="212" x2="122" y2="212" />
          <line x1="118" y1="222" x2="122" y2="222" />
          <line x1="118" y1="232" x2="122" y2="232" />
          <line x1="118" y1="242" x2="122" y2="242" />
        </g>
        {/* puxador do zíper */}
        <rect x="117" y="161" width="6" height="8" rx="2" fill="#C8C0B4" stroke="#A09888" strokeWidth="1" />
        <circle cx="120" cy="167" r="1.2" fill="#888" />

        {/* vincos laterais da jaqueta (dão volume 3D) */}
        <g stroke="#A01818" strokeWidth="1.2" fill="none" opacity="0.2">
          <path d="M76 160 Q72 190 74 230" />
          <path d="M164 160 Q168 190 166 230" />
        </g>

        {/* cinto preto */}
        <rect x="66" y="244" width="108" height="7" rx="2.5" fill="#2A2420" />
        <rect x="113" y="242" width="14" height="11" rx="2.5" fill="#C8C0B4" stroke="#A09888" strokeWidth="1" />

        {/* pescoço */}
        <path d="M104 108 Q120 116 136 108 L138 128 Q120 134 102 128 Z" fill="#F5921A" />
        <path d="M106 116 Q120 122 134 116" fill="#D87010" opacity="0.2" />

        {/* ===== BRAÇO ESQUERDO (conectado ao corpo) ===== */}
        <g
          style={{
            transformOrigin: "74px 148px",
            transform: pointing ? "rotate(48deg)" : happy ? "rotate(85deg)" : thinking ? "rotate(-6deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          {/* ombro+manga vermelha */}
          <path d="M74 146 Q60 154 48 172" stroke="#D02828" strokeWidth="20" strokeLinecap="round" fill="none" />
          <path d="M74 146 Q60 154 48 172" stroke="#A01818" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.15" />
          {/* listra ombro */}
          <path d="M70 146 L60 138" stroke="#E8E0D8" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
          {/* antebraço fur */}
          <path d="M48 172 Q38 188 34 200" stroke="#F5921A" strokeWidth="15" strokeLinecap="round" fill="none" />
          {/* listras do antebraço */}
          <g stroke="#5A2800" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4">
            <path d="M44 178 Q40 180 38 184" />
            <path d="M40 190 Q36 192 34 196" />
          </g>
          {/* pata branca */}
          <ellipse cx="33" cy="204" rx="13" ry="12" fill="#FFF8F0" stroke="#E8D8C8" strokeWidth="1.5" />
          <g fill="#F0E4D8">
            <circle cx="25" cy="208" r="4.5" />
            <circle cx="31" cy="213" r="4.5" />
            <circle cx="38" cy="213" r="4.5" />
          </g>
          <ellipse cx="33" cy="206" rx="6" ry="4" fill="#E8B8A0" opacity="0.35" />
          {pointing && <path d="M22 212 L8 222" stroke="#E8D8C8" strokeWidth="5" strokeLinecap="round" />}
        </g>

        {/* ===== BRAÇO DIREITO ===== */}
        <g
          style={{
            transformOrigin: "166px 148px",
            transform: thinking ? "rotate(150deg)" : happy ? "rotate(-85deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          <path d="M166 146 Q180 154 192 172" stroke="#D02828" strokeWidth="20" strokeLinecap="round" fill="none" />
          <path d="M166 146 Q180 154 192 172" stroke="#A01818" strokeWidth="20" strokeLinecap="round" fill="none" opacity="0.15" />
          <path d="M170 146 L180 138" stroke="#E8E0D8" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
          <path d="M192 172 Q202 188 206 200" stroke="#F5921A" strokeWidth="15" strokeLinecap="round" fill="none" />
          <g stroke="#5A2800" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4">
            <path d="M196 178 Q200 180 202 184" />
            <path d="M200 190 Q204 192 206 196" />
          </g>
          <ellipse cx="207" cy="204" rx="13" ry="12" fill="#FFF8F0" stroke="#E8D8C8" strokeWidth="1.5" />
          <g fill="#F0E4D8">
            <circle cx="215" cy="208" r="4.5" />
            <circle cx="209" cy="213" r="4.5" />
            <circle cx="202" cy="213" r="4.5" />
          </g>
          <ellipse cx="207" cy="206" rx="6" ry="4" fill="#E8B8A0" opacity="0.35" />
        </g>

        {/* ===== ROSTO ===== */}
        <g ref={faceRef}>
          {/* cabeça (um pouco menor, mais proporcional) */}
          <ellipse cx="120" cy="68" rx="52" ry="46" fill="url(#tg-face)" />

          {/* orelhas */}
          <g>
            <ellipse cx="78" cy="32" rx="16" ry="20" fill="#F5921A" stroke="#D87010" strokeWidth="1.5" transform="rotate(-12 78 32)" />
            <ellipse cx="78" cy="32" rx="11" ry="14" fill="#F0A8A0" transform="rotate(-12 78 32)" />
            <ellipse cx="78" cy="32" rx="6" ry="8" fill="#E89090" opacity="0.5" transform="rotate(-12 78 32)" />
            <ellipse cx="162" cy="32" rx="16" ry="20" fill="#F5921A" stroke="#D87010" strokeWidth="1.5" transform="rotate(12 162 32)" />
            <ellipse cx="162" cy="32" rx="11" ry="14" fill="#F0A8A0" transform="rotate(12 162 32)" />
            <ellipse cx="162" cy="32" rx="6" ry="8" fill="#E89090" opacity="0.5" transform="rotate(12 162 32)" />
          </g>

          {/* listras da testa */}
          <g stroke="#5A2800" strokeLinecap="round" fill="none">
            <path d="M106 40 Q100 30 94 26" strokeWidth="4.5" opacity="0.65" />
            <path d="M120 36 L120 24" strokeWidth="5" opacity="0.7" />
            <path d="M134 40 Q140 30 146 26" strokeWidth="4.5" opacity="0.65" />
            <path d="M96 46 Q90 40 84 38" strokeWidth="3" opacity="0.45" />
            <path d="M144 46 Q150 40 156 38" strokeWidth="3" opacity="0.45" />
          </g>

          {/* manchas marrons nas bochechas */}
          <ellipse cx="80" cy="78" rx="9" ry="7" fill="#A05818" opacity="0.3" />
          <ellipse cx="160" cy="78" rx="9" ry="7" fill="#A05818" opacity="0.3" />

          {/* focinho */}
          <ellipse cx="120" cy="94" rx="30" ry="20" fill="url(#tg-muzzle)" />
          <ellipse cx="120" cy="94" rx="30" ry="20" fill="none" stroke="#E8D8C0" strokeWidth="0.8" opacity="0.4" />

          {/* nariz marrom */}
          <ellipse cx="120" cy="86" rx="7.5" ry="5" fill="#6B3822" />
          <ellipse cx="118" cy="84.5" rx="3" ry="2" fill="#8B5030" opacity="0.5" />
          <g fill="#4A2818" opacity="0.5">
            <circle cx="115" cy="89" r="1.2" />
            <circle cx="118" cy="90.5" r="1.2" />
            <circle cx="121" cy="91" r="1.2" />
            <circle cx="124" cy="90.5" r="1.2" />
            <circle cx="127" cy="89" r="1.2" />
          </g>

          {/* philtrum */}
          <path d="M120 91 L120 100" stroke="#D0B8A0" strokeWidth="1.5" opacity="0.4" />

          {/* bochechas (blush) */}
          <ellipse cx="84" cy="94" rx="10" ry="6" fill="#F08870" opacity={happy ? 0.5 : 0.12} style={{ transition: "opacity 300ms" }} />
          <ellipse cx="156" cy="94" rx="10" ry="6" fill="#F08870" opacity={happy ? 0.5 : 0.12} style={{ transition: "opacity 300ms" }} />

          {/* bigodes */}
          <g stroke="#444" strokeLinecap="round" fill="none" opacity="0.35">
            <path d="M90 90 Q70 84 50 82" strokeWidth="1.5" />
            <path d="M90 96 Q66 94 46 96" strokeWidth="1.8" />
            <path d="M90 102 Q70 106 52 112" strokeWidth="1.5" />
            <path d="M150 90 Q170 84 190 82" strokeWidth="1.5" />
            <path d="M150 96 Q174 94 194 96" strokeWidth="1.8" />
            <path d="M150 102 Q170 106 188 112" strokeWidth="1.5" />
          </g>

          {/* sobrancelhas */}
          <g stroke="#3A1800" strokeWidth="3.5" strokeLinecap="round" fill="none" style={{ transition: "transform 300ms" }}>
            <path d={thinking ? "M92 54 Q102 48 112 56" : happy ? "M92 52 Q102 44 112 52" : "M94 56 Q102 52 110 56"} />
            <path d={thinking ? "M128 52 Q138 44 148 48" : happy ? "M128 52 Q138 44 148 52" : "M130 56 Q138 52 146 56"} />
          </g>

          {/* olhos */}
          {happy ? (
            <g stroke="#1a1a1a" strokeWidth="4.5" strokeLinecap="round" fill="none">
              <path d="M92 70 Q102 58 112 70" />
              <path d="M128 70 Q138 58 148 70" />
            </g>
          ) : (
            <g className="motion-safe:animate-blink" style={{ transformOrigin: "120px 68px", transformBox: "view-box" }}>
              <ellipse cx="102" cy="68" rx="13" ry="15" fill="#fff" stroke="#1a1a1a" strokeWidth="2.5" />
              <ellipse cx="138" cy="68" rx="13" ry="15" fill="#fff" stroke="#1a1a1a" strokeWidth="2.5" />
              <g ref={pupilsRef}>
                <circle cx={thinking ? 99 : 102} cy={thinking ? 66 : 70} r="8.5" fill="url(#tg-eye-iris)" />
                <circle cx={thinking ? 135 : 138} cy={thinking ? 66 : 70} r="8.5" fill="url(#tg-eye-iris)" />
                <circle cx={thinking ? 99 : 102} cy={thinking ? 66 : 70} r="4.5" fill="#1a1a1a" />
                <circle cx={thinking ? 135 : 138} cy={thinking ? 66 : 70} r="4.5" fill="#1a1a1a" />
                <circle cx={thinking ? 104 : 107} cy={thinking ? 63 : 66} r="3.2" fill="#fff" />
                <circle cx={thinking ? 140 : 143} cy={thinking ? 63 : 66} r="3.2" fill="#fff" />
                <circle cx={thinking ? 97 : 100} cy={thinking ? 69 : 73} r="1.6" fill="#fff" opacity="0.7" />
                <circle cx={thinking ? 133 : 136} cy={thinking ? 69 : 73} r="1.6" fill="#fff" opacity="0.7" />
              </g>
            </g>
          )}

          {/* boca */}
          <g>
            {!speaking && (happy || mood === "idle" || mood === "pointing") ? (
              <path d={happy ? "M108 106 Q120 122 132 106" : "M112 108 Q120 114 128 108"} stroke="#1a1a1a" strokeWidth="3" strokeLinecap="round" fill={happy ? "#8B3028" : "none"} />
            ) : null}
            <g opacity={speaking || thinking || mood === "neutral" ? 1 : 0}>
              <ellipse ref={mouthRef} cx="120" cy="112" rx="6.5" ry="1.2" fill="#6e2a22" stroke="#1a1a1a" strokeWidth="2" />
              <ellipse ref={tongueRef} cx="120" cy="113" rx="4.5" ry="0" fill="#e58f7a" />
            </g>
          </g>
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
