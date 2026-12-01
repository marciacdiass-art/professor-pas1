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
        <radialGradient id="tiger-body" cx="40%" cy="25%" r="80%">
          <stop offset="0%" stopColor="#F9A83A" />
          <stop offset="50%" stopColor="#F5921A" />
          <stop offset="100%" stopColor="#D06A08" />
        </radialGradient>
        <radialGradient id="tiger-face" cx="50%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#FBBD4A" />
          <stop offset="70%" stopColor="#F5921A" />
          <stop offset="100%" stopColor="#D87010" />
        </radialGradient>
        <radialGradient id="tiger-muzzle" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fffcf6" />
          <stop offset="100%" stopColor="#f0e4d0" />
        </radialGradient>
        <radialGradient id="tiger-belly" cx="50%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fffdf8" />
          <stop offset="100%" stopColor="#f5ead6" />
        </radialGradient>
        <linearGradient id="jacket-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E63333" />
          <stop offset="100%" stopColor="#B81E1E" />
        </linearGradient>
        <linearGradient id="jacket-right" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E63333" />
          <stop offset="100%" stopColor="#B81E1E" />
        </linearGradient>
      </defs>

      {/* sombra no chão */}
      <ellipse cx="120" cy="254" rx="48" ry="6" fill="currentColor" opacity="0.13" className="motion-safe:animate-[pulse_3.2s_ease-in-out_infinite]" />

      <g className="origin-bottom motion-safe:animate-bob" style={{ transformBox: "fill-box" }}>

        {/* ===== CAUDA ===== */}
        <g style={{
          transformOrigin: "170px 185px",
          transform: happy ? "rotate(-8deg)" : thinking ? "rotate(5deg)" : "rotate(0deg)",
          transition: "transform 400ms ease",
        }}>
          <path d="M168 184 Q198 164 212 138 Q220 118 228 112 Q234 108 232 114 Q228 126 222 140" stroke="#E8720C" strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d="M168 184 Q198 164 212 138 Q220 118 228 112" stroke="#D06A08" strokeWidth="16" strokeLinecap="round" fill="none" opacity="0.3" />
          {/* listras do rabo */}
          <g stroke="#1a1a1a" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.7">
            <path d="M186 172 Q190 168 194 170" />
            <path d="M200 156 Q204 150 208 152" />
            <path d="M212 138 Q216 132 220 134" />
            <path d="M222 122 Q226 116 228 118" />
          </g>
        </g>

        {/* ===== PERNAS ===== */}
        {/* perna esquerda */}
        <g>
          {/* coxa */}
          <path d="M96 205 Q90 218 88 228 Q86 234 90 236" fill="#E8720C" stroke="#C55A08" strokeWidth="1.5" />
          <path d="M108 205 Q104 218 102 228 Q100 234 96 236" fill="#E8720C" stroke="#C55A08" strokeWidth="1.5" />
          {/* pata com dedos */}
          <path d="M86 236 Q84 242 86 246 L104 246 Q106 242 104 236 Z" fill="#D06A08" />
          <circle cx="88" cy="246" r="3.5" fill="#C55A08" />
          <circle cx="94" cy="247" r="3.5" fill="#C55A08" />
          <circle cx="100" cy="246" r="3.5" fill="#C55A08" />
        </g>
        {/* perna direita */}
        <g>
          <path d="M132 205 Q136 218 138 228 Q140 234 144 236" fill="#E8720C" stroke="#C55A08" strokeWidth="1.5" />
          <path d="M144 205 Q148 218 150 228 Q152 234 150 236" fill="#E8720C" stroke="#C55A08" strokeWidth="1.5" />
          <path d="M136 236 Q134 242 136 246 L154 246 Q156 242 154 236 Z" fill="#D06A08" />
          <circle cx="140" cy="246" r="3.5" fill="#C55A08" />
          <circle cx="146" cy="247" r="3.5" fill="#C55A08" />
          <circle cx="152" cy="246" r="3.5" fill="#C55A08" />
        </g>

        {/* ===== TORSO (inverted-triangle) ===== */}
        <path d="M120 85 C158 85 178 110 180 140 C182 170 174 196 158 210 L120 214 L82 210 C66 196 58 170 60 140 C62 110 82 85 120 85 Z" fill="url(#tiger-body)" />

        {/* pescoço — conecta cabeça ao corpo */}
        <path d="M100 80 Q120 92 140 80 L142 95 Q120 102 98 95 Z" fill="#E8720C" />
        {/* sombra sob o queixo */}
        <path d="M100 88 Q120 96 140 88" fill="#C55A08" opacity="0.25" />

        {/* barriga/peito (fur shape com tufos) */}
        <path d="M120 108 C142 108 150 124 152 148 C154 170 148 194 138 206 Q120 212 102 206 C92 194 86 170 88 148 C90 124 98 108 120 108 Z" fill="url(#tiger-belly)" />
        {/* tufo de pelo no peito */}
        <g fill="#f5ead6" opacity="0.6">
          <path d="M110 108 Q114 104 118 108 Q116 106 114 108 Z" />
          <path d="M122 108 Q126 104 130 108 Q128 106 126 108 Z" />
        </g>

        {/* ===== JAQUETA VERMELHA ===== */}
        {/* lado esquerdo */}
        <path d="M72 104 C66 124 62 148 64 174 C66 192 74 206 88 212 L102 214 L102 140 C102 122 94 110 84 100 Z" fill="url(#jacket-left)" />
        {/* lado direito */}
        <path d="M168 104 C174 124 178 148 176 174 C174 192 166 206 152 212 L138 214 L138 140 C138 122 146 110 156 100 Z" fill="url(#jacket-right)" />

        {/* gola alta */}
        <path d="M84 100 Q102 90 120 88 Q138 90 156 100 L150 112 Q136 100 120 98 Q104 100 90 112 Z" fill="#E63333" />
        {/* lapelas */}
        <path d="M90 112 L102 148 L102 118 Z" fill="#CC2222" opacity="0.5" />
        <path d="M150 112 L138 148 L138 118 Z" fill="#CC2222" opacity="0.5" />
        {/* vinco central gola */}
        <path d="M120 88 L120 98" stroke="#B81E1E" strokeWidth="1.5" opacity="0.4" />

        {/* botões dourados */}
        <g>
          <circle cx="102" cy="148" r="4" fill="#D4A843" stroke="#B8922A" strokeWidth="1" />
          <circle cx="102" cy="148" r="1.5" fill="#E8C45A" />
          <circle cx="102" cy="174" r="4" fill="#D4A843" stroke="#B8922A" strokeWidth="1" />
          <circle cx="102" cy="174" r="1.5" fill="#E8C45A" />
          <circle cx="138" cy="148" r="4" fill="#D4A843" stroke="#B8922A" strokeWidth="1" />
          <circle cx="138" cy="148" r="1.5" fill="#E8C45A" />
          <circle cx="138" cy="174" r="4" fill="#D4A843" stroke="#B8922A" strokeWidth="1" />
          <circle cx="138" cy="174" r="1.5" fill="#E8C45A" />
        </g>

        {/* borda inferior da jaqueta */}
        <path d="M82 210 Q120 218 158 210" stroke="#991A1A" strokeWidth="2" fill="none" opacity="0.5" />
        {/* vincos nos cotovelos (decorativo) */}
        <g stroke="#991A1A" strokeWidth="1" opacity="0.25" fill="none">
          <path d="M76 140 Q72 144 76 148" />
          <path d="M164 140 Q168 144 164 148" />
        </g>

        {/* ===== LISTRAS DO CORPO (sobre a jaqueta / fur) ===== */}
        <g stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.15">
          <path d="M62 128 Q58 136 62 144" />
          <path d="M178 128 Q182 136 178 144" />
        </g>

        {/* ===== ROSTO ===== */}
        <g ref={faceRef}>
          {/* cabeça (formato mais angular/tigre) */}
          <path d="M120 38 C150 38 172 52 172 78 C172 100 160 118 120 118 C80 118 68 100 68 78 C68 52 90 38 120 38 Z" fill="url(#tiger-face)" />

          {/* tufos de pelo nas bochechas */}
          <g fill="#fffcf6" opacity="0.7">
            <path d="M68 82 Q62 78 58 84 Q64 86 68 82 Z" />
            <path d="M66 90 Q60 88 56 94 Q62 94 66 90 Z" />
            <path d="M172 82 Q178 78 182 84 Q176 86 172 82 Z" />
            <path d="M174 90 Q180 88 184 94 Q178 94 174 90 Z" />
          </g>

          {/* orelhas (maiores, mais detalhadas) */}
          <g>
            {/* orelha esquerda */}
            <path d="M82 50 Q76 28 68 22 Q60 18 56 26 Q54 36 62 48 Q68 54 82 56 Z" fill="#E8720C" stroke="#C55A08" strokeWidth="1.5" />
            <path d="M78 48 Q74 32 68 26 Q62 24 60 30 Q58 38 64 48 Q68 50 78 50 Z" fill="#E8A0A0" />
            {/* detalhe interno */}
            <path d="M72 42 Q70 34 66 30" stroke="#D88888" strokeWidth="1.5" fill="none" opacity="0.5" />
          </g>
          <g>
            {/* orelha direita */}
            <path d="M158 50 Q164 28 172 22 Q180 18 184 26 Q186 36 178 48 Q172 54 158 56 Z" fill="#E8720C" stroke="#C55A08" strokeWidth="1.5" />
            <path d="M162 48 Q166 32 172 26 Q178 24 180 30 Q182 38 176 48 Q172 50 162 50 Z" fill="#E8A0A0" />
            <path d="M168 42 Q170 34 174 30" stroke="#D88888" strokeWidth="1.5" fill="none" opacity="0.5" />
          </g>

          {/* tufo de pelo entre as orelhas */}
          <g fill="#F5921A">
            <path d="M108 40 Q112 32 116 40 Q114 36 112 40 Z" />
            <path d="M118 38 Q122 28 126 38 Q124 32 122 38 Z" />
            <path d="M128 40 Q132 32 136 40 Q134 36 132 40 Z" />
          </g>

          {/* listras da testa (mais naturais, curvas) */}
          <g stroke="#1a1a1a" strokeLinecap="round" fill="none">
            <path d="M104 54 Q100 46 96 42" strokeWidth="4" opacity="0.7" />
            <path d="M120 52 Q120 42 120 36" strokeWidth="4.5" opacity="0.75" />
            <path d="M136 54 Q140 46 144 42" strokeWidth="4" opacity="0.7" />
            {/* listras laterais menores */}
            <path d="M96 58 Q90 54 86 50" strokeWidth="2.5" opacity="0.5" />
            <path d="M144 58 Q150 54 154 50" strokeWidth="2.5" opacity="0.5" />
          </g>

          {/* listras nas bochechas */}
          <g stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.4">
            <path d="M74 78 Q70 82 68 86" />
            <path d="M76 84 Q72 88 70 92" />
            <path d="M166 78 Q170 82 172 86" />
            <path d="M164 84 Q168 88 170 92" />
          </g>

          {/* focinho — mais redondo e proeminente */}
          <ellipse cx="120" cy="98" rx="30" ry="20" fill="url(#tiger-muzzle)" />
          {/* contorno suave do focinho */}
          <ellipse cx="120" cy="98" rx="30" ry="20" fill="none" stroke="#D8C8B0" strokeWidth="1" opacity="0.4" />

          {/* nariz (maior, mais detalhado) */}
          <path d="M113 90 Q120 84 127 90 Q124 94 120 95 Q116 94 113 90 Z" fill="#1a1a1a" />
          {/* brilho do nariz */}
          <ellipse cx="118" cy="88" rx="3" ry="2" fill="#444" opacity="0.4" />
          {/* philtrum — linha do nariz à boca */}
          <path d="M120 95 L120 104" stroke="#C8A890" strokeWidth="1.5" opacity="0.5" />

          {/* bochechas (blush) */}
          <ellipse cx="84" cy="96" rx="10" ry="6" fill="#E88070" opacity={happy ? 0.55 : 0.15} style={{ transition: "opacity 300ms" }} />
          <ellipse cx="156" cy="96" rx="10" ry="6" fill="#E88070" opacity={happy ? 0.55 : 0.15} style={{ transition: "opacity 300ms" }} />

          {/* bigodes (mais longos, mais naturais) */}
          <g stroke="#222" strokeLinecap="round" fill="none" opacity="0.4">
            <path d="M90 92 Q72 86 52 84" strokeWidth="1.5" />
            <path d="M90 97 Q68 94 48 96" strokeWidth="1.8" />
            <path d="M90 102 Q72 106 54 112" strokeWidth="1.5" />
            <path d="M150 92 Q168 86 188 84" strokeWidth="1.5" />
            <path d="M150 97 Q172 94 192 96" strokeWidth="1.8" />
            <path d="M150 102 Q168 106 186 112" strokeWidth="1.5" />
          </g>

          {/* sobrancelhas */}
          <g stroke="#1a1a1a" strokeWidth="3.5" strokeLinecap="round" fill="none" style={{ transition: "transform 300ms" }}>
            <path d={thinking ? "M92 62 Q102 55 112 64" : happy ? "M92 60 Q102 52 112 60" : "M94 64 Q102 60 110 64"} />
            <path d={thinking ? "M128 60 Q138 52 148 55" : happy ? "M128 60 Q138 52 148 60" : "M130 64 Q138 60 146 64"} />
          </g>

          {/* olhos */}
          {happy ? (
            <g stroke="#1a1a1a" strokeWidth="4.5" strokeLinecap="round" fill="none">
              <path d="M92 76 Q102 64 112 76" />
              <path d="M128 76 Q138 64 148 76" />
            </g>
          ) : (
            <g className="motion-safe:animate-blink" style={{ transformOrigin: "120px 74px", transformBox: "view-box" }}>
              {/* sclera */}
              <ellipse cx="102" cy="74" rx="11" ry="13" fill="#fff" stroke="#1a1a1a" strokeWidth="2.5" />
              <ellipse cx="138" cy="74" rx="11" ry="13" fill="#fff" stroke="#1a1a1a" strokeWidth="2.5" />
              {/* iris + pupila */}
              <g ref={pupilsRef}>
                <circle cx={thinking ? 99 : 102} cy={thinking ? 70 : 76} r="7" fill="#8B5E2B" />
                <circle cx={thinking ? 99 : 102} cy={thinking ? 70 : 76} r="5" fill="#1a1a1a" />
                <circle cx={thinking ? 135 : 138} cy={thinking ? 70 : 76} r="7" fill="#8B5E2B" />
                <circle cx={thinking ? 135 : 138} cy={thinking ? 70 : 76} r="5" fill="#1a1a1a" />
                {/* brilho */}
                <circle cx={thinking ? 101 : 104} cy={thinking ? 68 : 73} r="2.2" fill="#fff" />
                <circle cx={thinking ? 137 : 140} cy={thinking ? 68 : 73} r="2.2" fill="#fff" />
                <circle cx={thinking ? 97 : 100} cy={thinking ? 72 : 78} r="1.2" fill="#fff" opacity="0.6" />
                <circle cx={thinking ? 133 : 136} cy={thinking ? 72 : 78} r="1.2" fill="#fff" opacity="0.6" />
              </g>
            </g>
          )}

          {/* boca */}
          <g>
            {!speaking && (happy || mood === "idle" || mood === "pointing") ? (
              <path d={happy ? "M108 110 Q120 126 132 110" : "M112 112 Q120 118 128 112"} stroke="#1a1a1a" strokeWidth="3" strokeLinecap="round" fill={happy ? "#8f3b2f" : "none"} />
            ) : null}
            <g opacity={speaking || thinking || mood === "neutral" ? 1 : 0}>
              <ellipse ref={mouthRef} cx="120" cy="116" rx="7" ry="1.2" fill="#6e2a22" stroke="#1a1a1a" strokeWidth="2" />
              <ellipse ref={tongueRef} cx="120" cy="117" rx="4.5" ry="0" fill="#e58f7a" />
            </g>
          </g>
        </g>

        {/* ===== BRAÇO ESQUERDO ===== */}
        <g
          style={{
            transformOrigin: "72px 118px",
            transform: pointing ? "rotate(48deg)" : happy ? "rotate(95deg)" : thinking ? "rotate(-6deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          {/* manga vermelha (ombro) */}
          <path d="M72 116 Q58 124 48 140" stroke="#CC2222" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M72 116 Q58 124 48 140" stroke="#B81E1E" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.3" />
          {/* antebraço (fur) */}
          <path d="M48 140 Q38 156 34 168" stroke="#E8720C" strokeWidth="14" strokeLinecap="round" fill="none" />
          {/* vinco no cotovelo */}
          <path d="M44 138 Q40 142 44 146" stroke="#991A1A" strokeWidth="1" fill="none" opacity="0.3" />
          {/* pata/mão com dedos */}
          <circle cx="33" cy="170" r="11" fill="#F5921A" stroke="#C55A08" strokeWidth="2" />
          <g fill="#D06A08">
            <circle cx="26" cy="174" r="3.5" />
            <circle cx="30" cy="178" r="3.5" />
            <circle cx="36" cy="178" r="3.5" />
          </g>
          {pointing && <path d="M24 176 L10 186" stroke="#C55A08" strokeWidth="5" strokeLinecap="round" />}
        </g>

        {/* ===== BRAÇO DIREITO ===== */}
        <g
          style={{
            transformOrigin: "168px 118px",
            transform: thinking ? "rotate(150deg)" : happy ? "rotate(-95deg)" : "rotate(0deg)",
            transition: "transform 380ms cubic-bezier(.34,1.56,.64,1)",
          }}
        >
          {/* manga vermelha */}
          <path d="M168 116 Q182 124 192 140" stroke="#CC2222" strokeWidth="18" strokeLinecap="round" fill="none" />
          <path d="M168 116 Q182 124 192 140" stroke="#B81E1E" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.3" />
          {/* antebraço */}
          <path d="M192 140 Q202 156 206 168" stroke="#E8720C" strokeWidth="14" strokeLinecap="round" fill="none" />
          {/* vinco */}
          <path d="M196 138 Q200 142 196 146" stroke="#991A1A" strokeWidth="1" fill="none" opacity="0.3" />
          {/* pata/mão */}
          <circle cx="207" cy="170" r="11" fill="#F5921A" stroke="#C55A08" strokeWidth="2" />
          <g fill="#D06A08">
            <circle cx="214" cy="174" r="3.5" />
            <circle cx="210" cy="178" r="3.5" />
            <circle cx="204" cy="178" r="3.5" />
          </g>
        </g>
      </g>

      {/* ===== BALÕES DE ESTADO ===== */}
      {thinking && (
        <g className="motion-safe:animate-bounce" style={{ animationDuration: "1.6s" }}>
          <circle cx="198" cy="22" r="18" fill="#fff8f0" stroke="#1a1a1a" strokeWidth="2.5" />
          <text x="198" y="30" textAnchor="middle" fontSize="24" fontWeight="800" fill="#E8720C">?</text>
          {/* bolhas de pensamento */}
          <circle cx="182" cy="44" r="5" fill="#fff8f0" stroke="#1a1a1a" strokeWidth="1.5" />
          <circle cx="176" cy="54" r="3" fill="#fff8f0" stroke="#1a1a1a" strokeWidth="1" />
        </g>
      )}
      {happy && (
        <g>
          <g fill="#F5921A">
            <path d="M28 44 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" className="motion-safe:animate-ping" style={{ transformOrigin: "28px 58px", animationDuration: "1.4s" }} />
            <path d="M210 24 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" />
          </g>
          {/* estrelinhas extras */}
          <g fill="#D4A843" opacity="0.7">
            <path d="M44 28 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "44px 35px", animationDuration: "1.8s", animationDelay: "0.3s" }} />
            <path d="M196 48 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" className="motion-safe:animate-ping" style={{ transformOrigin: "196px 55px", animationDuration: "2s", animationDelay: "0.6s" }} />
          </g>
        </g>
      )}
    </svg>
  );
}
