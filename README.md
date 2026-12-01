# Professor PAS 1 — Filosofia & Sociologia

Professor particular interativo para a 1ª etapa do **PAS/UnB** (Humanidades), com o avatar
**Claudezinho**: ele fala com **lip-sync**, reage a acertos e erros e conduz quizzes no estilo
**Cebraspe** (Tipo A Certo/Errado e Tipo C múltipla escolha) com a **pontuação oficial do PAS**.

- Next.js 16 (App Router) + TypeScript · Tailwind + componentes shadcn/ui · GSAP · Zustand
- Avatar Live2D (easy-live2d + pixi.js) com fallback SVG animado (também com lip-sync)
- Claude (API Anthropic) para explicações personalizadas em streaming e geração de questões inéditas
- Voz: Web Speech API (pt-BR) ou ElevenLabs opcional (lip-sync por RMS do áudio real)
- 30 questões comentadas (15 Filosofia + 15 Sociologia), cada uma com sua armadilha explicada

> Arquitetura, convenções e decisões técnicas: veja **[CLAUDE.md](./CLAUDE.md)**.

## Rodando localmente

Requisitos: Node.js 18.18+ (recomendado 20+).

```bash
npm install
```

```bash
cp .env.example .env.local
```

Edite `.env.local` e preencha `ANTHROPIC_API_KEY` (crie em https://console.anthropic.com/).
Sem a chave o app funciona com o banco estático; só os botões de IA mostram um aviso.

```bash
npm run setup:live2d
```

(Opcional) Baixa o modelo de amostra oficial **Hiyori** para `public/models/hiyori/`.
Sem ele, o Claudezinho aparece como avatar SVG animado.

```bash
npm run dev
```

Abra http://localhost:3000.

### Checagens

```bash
npm run typecheck
```

```bash
npm run validate:content
```

```bash
npm run build
```

## Variáveis de ambiente

| Variável | Obrigatória | Uso |
|---|---|---|
| `ANTHROPIC_API_KEY` | para IA | `/api/explain` e `/api/generate-quiz` (modelo `claude-opus-5-5`) |
| `ELEVENLABS_API_KEY` | não | Voz neural; sem ela, o navegador fala via Web Speech API |
| `ELEVENLABS_VOICE_ID` | não | Voz da ElevenLabs (padrão: voz multilíngue pública) |
| `NEXT_PUBLIC_LIVE2D_ENABLED` | não | `false` força o avatar SVG |
| `NEXT_PUBLIC_LIVE2D_MODEL` | não | Caminho do `.model3.json` (padrão Hiyori) |
| `NEXT_PUBLIC_CUBISM_CORE_URL` | não | URL do Cubism Core (padrão: CDN oficial da Live2D) |

## Avatar Live2D

O Live2D precisa de dois itens que **não** vão no bundle por questões de licença:

1. **Cubism Core** (`live2dcubismcore.min.js`, proprietário da Live2D Inc.): carregado em tempo de
   execução da CDN oficial `https://cubism.live2d.com/sdk-web/cubismcore/live2dcubismcore.min.js`.
   Para hospedar você mesmo, baixe o *Cubism SDK for Web* (R5) em https://www.live2d.com/sdk/download/web/,
   copie `Core/live2dcubismcore.min.js` para `public/live2d/` e defina
   `NEXT_PUBLIC_CUBISM_CORE_URL=/live2d/live2dcubismcore.min.js`.
2. **Modelo**: `npm run setup:live2d` baixa a Hiyori (Live2D Free Material License) do repositório
   oficial `Live2D/CubismWebSamples`.

**Trocar o modelo:** coloque a pasta em `public/models/<nome>/`, aponte `NEXT_PUBLIC_LIVE2D_MODEL`
para o `.model3.json` e ajuste `idleGroup`, `tapGroup` e `stateMotions` em `lib/avatar-config.ts`
conforme os grupos de motion do seu modelo.

Se algo falhar (sem WebGL2, CDN bloqueada, modelo ausente), o app cai automaticamente para o
avatar SVG, sem perder voz, lip-sync, estados e o seguimento do cursor.

## Deploy na Vercel

1. Suba o projeto para o GitHub (veja abaixo).
2. Na Vercel: **Add New → Project** e importe o repositório (framework detectado: Next.js).
3. Em **Settings → Environment Variables**, adicione `ANTHROPIC_API_KEY` (e as opcionais).
4. Faça o deploy. O `vercel.json` executa `npm run setup:live2d && npm run build`; se o download do
   modelo falhar, o build continua e o app usa o avatar SVG.

Via CLI, como alternativa:

```bash
npx vercel
```

```bash
npx vercel --prod
```

## Enviando para o GitHub

O repositório local já tem commits organizados na branch `main`. Crie um repositório vazio no
GitHub e então:

```bash
git remote add origin https://github.com/<seu-usuario>/professor-pas1.git
```

```bash
git push -u origin main
```

## Atalhos de teclado no quiz

| Tecla | Ação |
|---|---|
| `C` / `E` | Certo / Errado (Tipo A) |
| `A`–`D` ou `1`–`4` | Alternativa (Tipo C) |
| `0` | Deixar em branco |
| `N` | Próxima questão |
| `P` | Pedir explicação ao professor |

## Conteúdo

Os itens ficam em `lib/pas-content.ts`. Antes de cada ciclo, confira a lista de obras e a Matriz
de Referência no edital vigente do PAS (Cebraspe/UnB). Depois de editar, rode `npm run validate:content`.
