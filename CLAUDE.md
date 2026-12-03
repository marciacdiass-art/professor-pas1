# CLAUDE.md — Manual do Funcionário · Professor PAS 1

> **Fonte de verdade do projeto.** Toda sessão do Claude Code deve ler este arquivo antes de
> alterar qualquer coisa. Se uma decisão aqui mudar, atualize este arquivo no mesmo commit.

---

## 1. Visão do produto

**Professor PAS 1 — Filosofia & Sociologia** é um professor particular interativo para a
1ª etapa do PAS/UnB (Humanidades). O aluno estuda com o **Claudezinho**, um avatar animado que:

- aparece fixo no canto inferior direito (desktop) ou no rodapé (mobile);
- **fala** (TTS) com **lip-sync** real (amplitude do áudio → `ParamMouthOpenY`);
- **reage** a acertos (feliz), erros (pensativo), explicações (neutro) e aponta para a questão;
- conduz quizzes no **formato CEBRASPE** (Tipo A — Certo/Errado; Tipo C — múltipla escolha A–D),
  com **pontuação oficial do PAS** e **armadilhas típicas da banca** explicadas item a item;
- pode pedir ao Claude (API Anthropic) explicações personalizadas e novas questões.

Público: estudantes do 1º ano do ensino médio (15–16 anos). Tom: acolhedor, direto, cirúrgico.
**Todo texto de interface é em português do Brasil.**

---

## 2. Stack (decisões já tomadas — não trocar sem motivo forte)

| Camada | Escolha | Por quê |
|---|---|---|
| Framework | Next.js 16 (App Router) + TypeScript estrito | Requisito ≥14; versão atual estável |
| Estilo | Tailwind CSS 3.4 + componentes no padrão shadcn/ui (`components/ui`) | `tailwind.config.ts` explícito, tokens CSS |
| Animação de UI | GSAP 3 (`@/lib/motion.ts` centraliza e respeita "reduzir animações") | Entrada de questões, feedback, transições |
| Avatar | **Live2D** via `easy-live2d` + `pixi.js@8` (WebGL2) | Lip-sync nativo por parâmetro |
| Avatar (fallback) | SVG "Claudezinho" animado (`components/ClaudezinhoSprite.tsx`) | Funciona sem modelo/Core; **também tem lip-sync e estados** |
| Estado | Zustand (`persist` em localStorage para progresso/preferências) | |
| LLM | `@anthropic-ai/sdk`, modelo `claude-opus-5-5`, Route Handlers | Ver §7 |
| Voz | Web Speech API (`speechSynthesis`, pt-BR) + `/api/tts` opcional (ElevenLabs) | Ver §6 |
| Fonte | Geist (pacote `geist`, local — build não depende do Google Fonts) | |
| Deploy | Vercel (`vercel.json`) | |

---

## 3. Arquitetura de pastas

```
app/
  layout.tsx              # shell: tema, fonte, <AvatarStage/> global, <SiteHeader/>
  page.tsx                # Home (hero + CTA: Estudar conteúdo / Revisar obras / Modo maratona)
  conteudo/page.tsx       # Conteúdo conceitual por tópico (conceitos, exemplos, dicas PAS)
  quiz/page.tsx           # Quiz (?modo=padrao|maratona|erradas|gerado & ?topico=<TopicId>)
  revisao/page.tsx        # Revisão de obras (accordion) + link para questões da obra
  resultado/page.tsx      # Pontuação PAS, desempenho por tópico, sugestões, "refazer erradas"
  api/explain/route.ts    # POST → streaming de texto (explicação personalizada do Claude)
  api/generate-quiz/route.ts # POST → JSON validado (zod) com novas questões no formato PAS
  api/tts/route.ts        # GET → {enabled}; POST → audio/mpeg (ElevenLabs) ou 204 = "use Web Speech no cliente"
components/
  AvatarStage.tsx         # Palco fixo do avatar: Live2D → fallback SVG; balão de fala; controles
  Live2DAvatar.tsx        # Integração easy-live2d (carrega Core, modelo, lip-sync, estados)
  ClaudezinhoSprite.tsx   # Avatar SVG de fallback (respira, pisca, segue cursor, boca por RMS)
  QuizCard.tsx            # Questão: texto-base, enunciado, alternativas, teclado, GSAP
  FeedbackOverlay.tsx     # Painel lateral: correto/errado, conceito, armadilha, "Pergunte ao professor"
  QuizRunner.tsx          # Configuração da sessão + execução do quiz (lê parâmetros de URL)
  ResultView.tsx          # Conteúdo da página de resultado
  ProgressBar.tsx  ScoreBoard.tsx  Timer.tsx  SiteHeader.tsx  SettingsMenu.tsx
  ThemeController.tsx     # Tema claro/escuro, "reduzir animações", data-avatar no <html>
  HomeGreeting.tsx  RevisaoSpeakButton.tsx
  ui/                     # button, card, badge, progress, switch, accordion (padrão shadcn)
hooks/
  useAvatarLipSync.ts     # speak()/stop(); conecta TTS ao barramento de boca
  useQuiz.ts              # orquestra engine + store + reações do avatar
  useProgress.ts          # estatísticas persistidas por tópico, erradas, histórico
lib/
  pas-content.ts          # Tópicos, obras e o BANCO DE 80 QUESTÕES (7 matérias)
  quiz-engine.ts          # seleção, embaralhamento, correção, pontuação PAS (funções puras)
  anthropic.ts            # cliente Anthropic + prompts de sistema (server-only)
  storage.ts              # leitura/escrita segura de localStorage (try/catch)
  speech.ts               # motor de fala: /api/tts+AnalyserNode (RMS) ou Web Speech (envelope)
  lip-sync-bus.ts         # valor de boca 0–1 compartilhado a 60fps (fora do React)
  avatar-config.ts        # caminho do modelo, Core, mapa estado→motion/parâmetros, áudios
  avatar-store.ts         # Zustand: estado emocional do avatar + fala atual
  quiz-store.ts           # Zustand: sessão de quiz
  settings-store.ts       # Zustand(persist): tema, reduzir animações, voz, cronômetro
  motion.ts               # wrappers GSAP que respeitam "reduzir animações"
  utils.ts                # cn()
public/models/hiyori/     # modelo Live2D (baixado por `npm run setup:live2d`, não versionado)
public/audio/             # áudios pré-gravados opcionais (ver public/audio/README.md)
scripts/setup-live2d.mjs  # baixa o modelo Hiyori oficial de amostra
scripts/validate-content.ts # valida o banco de questões (contagens, gabaritos, armadilhas)
```

---

## 4. Convenções de código

- **TypeScript estrito**; sem `any` em código de domínio. Tipos de domínio vivem em `lib/pas-content.ts`
  (`Question`, `TopicId`, `TrapType`, `Work`, `TopicContent`) e `lib/quiz-engine.ts` (`AnswerRecord`, `SessionScore`).
- `lib/quiz-engine.ts` é **puro** (sem React, sem `window`): fácil de testar e reutilizar no servidor.
- Componentes client começam com `"use client"`. Live2D/pixi **só** com `next/dynamic({ ssr:false })`.
- Estado de alta frequência (boca a 60 fps) **nunca** vai para Zustand/React state → `lib/lip-sync-bus.ts`.
- Animações GSAP sempre via `lib/motion.ts` (respeita `reduceMotion` e `prefers-reduced-motion`).
- `localStorage` sempre via `lib/storage.ts` (try/catch; app funciona sem ele).
- Estilo: tokens em `app/globals.css` (`--primary` azul‑petróleo, `--accent` areia). **Não usar roxo.**
- Acessibilidade obrigatória: foco visível, alvos ≥ 44px, `aria-live` para feedback, atalhos de teclado
  no quiz (`1–4`/`A–D`, `C`/`E`, `Enter`, `N` = próxima, `P` = pedir ao professor), contraste AA.
- Textos de UI em pt‑BR; nomes de código em inglês; comentários podem ser em português.
- Nada de `TODO` em código crítico. Dependências externas (modelo Live2D, chaves) são documentadas aqui.

### Conteúdo (banco de questões)

- Cada `Question` tem: `id`, `discipline`, `topic`, `type` (`"A"` | `"C"`), `baseText` (2–4 linhas),
  `statement`, `options` (só tipo C), `answer`, `explanation` (conceito correto), `traps[]`
  (≥1, de `TrapType`) e `trapExplanation` (como a armadilha funciona naquele item).
- Armadilhas obrigatórias do banco: `absoluta`, `causa-efeito`, `troca-sujeito`, `conceito-invertido`,
  `etnocentrismo-relativismo`. Rode `npm run validate:content` após editar o banco.
- Ao adicionar obra: atualizar `WORKS` e `TOPICS` em `lib/pas-content.ts` e `systemPrompt` em `lib/anthropic.ts`.
- **Conferir sempre a lista de obras com a Matriz de Referência/edital vigente do PAS (Cebraspe/UnB).**

### Pontuação PAS (lib/quiz-engine.ts)

| Tipo | Acerto | Erro | Em branco |
|---|---|---|---|
| A (Certo/Errado) | +0,8850 | −0,8850 | 0 |
| C (Múltipla escolha) | +1,7700 | −0,5900 | 0 |

O aluno pode deixar **em branco** ("Não sei") — estratégia real do PAS. O placar nunca é arredondado
internamente; formatação com 4 casas via `formatScore()`.

---

## 5. Avatar Claudezinho

Fluxo do `AvatarStage`:
1. Lê `avatarConfig` (`lib/avatar-config.ts`). Se `NEXT_PUBLIC_LIVE2D_ENABLED !== "false"`, faz `HEAD`
   no `model3.json`. Se existir, injeta o **Cubism Core** (`NEXT_PUBLIC_CUBISM_CORE_URL`, padrão CDN
   oficial da Live2D) e monta `Live2DAvatar` (dinâmico, sem SSR).
2. Qualquer falha (sem WebGL2, Core bloqueado, modelo ausente, erro de textura) → `ClaudezinhoSprite`
   (SVG), **mantendo lip-sync, estados e seguimento do cursor**.

Estados (`lib/avatar-store.ts`): `neutral` (explicando), `happy` (acerto), `thinking` (erro),
`pointing` (chama atenção para a questão), `idle`. Cada estado mapeia para:
- **Live2D:** motion opcional (`stateMotions`) + **ajuste procedural de parâmetros** aplicado em
  `sprite.onBeforePhysics` (ângulo da cabeça, sorriso, sobrancelha, olhos). Isso funciona em qualquer
  modelo com IDs padrão Cubism, mesmo sem expressões.
- **SVG:** classes de expressão (olhos, sobrancelhas, braço apontando, bochechas).

Lip-sync: `lib/lip-sync-bus.ts` guarda `mouth ∈ [0,1]` suavizado.
- Áudio real (`/api/tts` ou `public/audio`) → `AudioContext` + `AnalyserNode` → **RMS** → bus.
- Web Speech (não expõe o áudio) → envelope sintético de sílabas (~7 Hz) acentuado pelos eventos
  `boundary`, fechando a boca em pontuação/pausas.
- Live2D lê o bus a cada frame e escreve `ParamMouthOpenY` (configurável em `mouthParam`).

### Trocar o modelo Live2D
1. Coloque a pasta em `public/models/<nome>/` (com `.model3.json`, `.moc3`, texturas, motions).
2. Ajuste `NEXT_PUBLIC_LIVE2D_MODEL` (ex.: `/models/meu/meu.model3.json`) ou `modelPath` em `avatar-config.ts`.
3. Ajuste `idleGroup`, `tapGroup` e `stateMotions` conforme os grupos do seu `model3.json`.
4. Se o modelo usa outros IDs de parâmetro, edite `params` em `avatar-config.ts`.
O modelo padrão é a amostra oficial **Hiyori** (Live2D Free Material License) — `npm run setup:live2d`.
Ele **não é versionado** (`.gitignore`) para respeitar a licença; cada ambiente baixa o seu.

---

## 6. Voz (TTS)

`lib/speech.ts` → `speak(text)`:
1. Se houver áudio pré-gravado mapeado em `avatarConfig.audioClips` para a chave → toca com RMS.
2. Senão, `POST /api/tts`. Com `ELEVENLABS_API_KEY` configurada retorna `audio/mpeg` → toca com RMS.
   Sem chave retorna **204** (e o cliente memoriza para não insistir).
3. Fallback: Web Speech API (`pt-BR`, prefere vozes "Google"/"Luciana"/"Francisca"), envelope sintético.
Se a Web Speech não conseguir falar (ex.: navegador sem vozes instaladas), cai no modo silencioso.
Usuário pode desligar a voz (o avatar continua mexendo a boca durante o balão de texto, em silêncio).

---

## 7. LLM (Anthropic)

- `lib/anthropic.ts` é **server-only** (`import "server-only"`). A chave **nunca** vai ao cliente.
- Modelo: `claude-opus-5-5` (constante `CLAUDE_MODEL`). Thinking adaptativo é o padrão do modelo;
  usamos `output_config.effort: "low"` para explicações (latência de chat) e `"medium"` para gerar questões.
- **Fallback de recusa no servidor** ativado: `betas: ["server-side-fallback-2026-07-01"]`, `fallbacks: "default"`.
  Sempre checar `stop_reason === "refusal"` antes de usar o conteúdo.
- `/api/explain`: `client.beta.messages.stream(...)` → `ReadableStream` de texto puro (UTF‑8).
- `/api/generate-quiz`: `client.beta.messages.parse(...)` + `betaZodOutputFormat(schema)`; resposta
  validada de novo pelo zod e normalizada por `normalizeGeneratedQuestion()`.
- Sem `ANTHROPIC_API_KEY` as rotas retornam **503** com mensagem amigável; a UI esconde/avisa e o app
  continua 100% utilizável com o banco estático.
- Limites: entrada da explicação ≤ 4 000 caracteres; geração ≤ 10 questões por chamada.

---

## 8. Rodar localmente

```bash
npm install
cp .env.example .env.local      # preencha ANTHROPIC_API_KEY
npm run setup:live2d            # (opcional) baixa o modelo Hiyori
npm run dev                     # http://localhost:3000
```
Checagens: `npm run typecheck`, `npm run validate:content`, `npm run build`.

## 9. Deploy (Vercel)

1. Suba o repositório no GitHub. 2. Vercel → *Add New Project* → importe. 3. Em *Environment Variables*
defina `ANTHROPIC_API_KEY` (e, opcionalmente, `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`,
`NEXT_PUBLIC_LIVE2D_MODEL`, `NEXT_PUBLIC_CUBISM_CORE_URL`). 4. O `vercel.json` roda
`npm run setup:live2d` antes do build (falha de download não quebra o build — cai no SVG).

---

## 10. Instruções para futuras sessões do Claude Code

- Leia este arquivo, depois `lib/pas-content.ts` (domínio) e `lib/quiz-engine.ts` (regras).
- Antes de concluir qualquer tarefa: `npm run typecheck && npm run validate:content && npm run build`.
- Não mova lógica de pontuação para componentes; não acesse `window` fora de `"use client"`/efeitos.
- Novas rotas de API: validar entrada com zod, tratar ausência de chave (503) e `stop_reason`.
- Mudou pastas, envs, modelo ou fluxo? **Atualize este CLAUDE.md e o README no mesmo commit.**
- Commits pequenos e descritivos em português (`feat:`, `fix:`, `content:`, `docs:`, `chore:`).
