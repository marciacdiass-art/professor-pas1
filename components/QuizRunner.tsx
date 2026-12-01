"use client";

/**
 * Tela do quiz: configuração da sessão (quando não há parâmetros) e execução.
 * Parâmetros de URL:
 *   ?modo=maratona            todas as questões (banco + geradas), cronômetro ligado
 *   ?modo=erradas             refazer as que errou/deixou em branco
 *   ?topico=<TopicId>         treino focado em um tópico
 *   ?obra=<WorkId>            questões relacionadas a uma obra
 *   ?ids=fil-01,soc-03        lista explícita
 */
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Flame, Loader2, LogOut, PlayCircle, RotateCcw, Sparkles, Wand2 } from "lucide-react";
import { FeedbackOverlay } from "./FeedbackOverlay";
import { ProgressBar } from "./ProgressBar";
import { QuizCard } from "./QuizCard";
import { ScoreBoard } from "./ScoreBoard";
import { Timer } from "./Timer";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { teacherSay } from "@/hooks/useAvatarLipSync";
import { useProgress, useProgressHydrated, useWrongIds } from "@/hooks/useProgress";
import { useQuestionPool, useQuiz } from "@/hooks/useQuiz";
import { ALL_DISCIPLINES, DISCIPLINE_LABEL, TOPICS, isTopicId, questionsForWork, type Discipline, type Question, type TopicId, type WorkId } from "@/lib/pas-content";
import { selectQuestions } from "@/lib/quiz-engine";
import { useQuizStore, type QuizMode } from "@/lib/quiz-store";
import { useSettings } from "@/lib/settings-store";
import { cn } from "@/lib/utils";

export function QuizRunner() {
  const params = useSearchParams();
  const router = useRouter();
  const quiz = useQuiz();
  const pool = useQuestionPool();
  const wrongIds = useWrongIds();
  const hydrated = useProgressHydrated();
  const timerEnabled = useSettings((s) => s.timerEnabled);
  const [autoStarted, setAutoStarted] = useState<string | null>(null);

  const modo = params.get("modo");
  const topico = params.get("topico");
  const obra = params.get("obra");
  const ids = params.get("ids");
  const disciplina = params.get("disciplina");
  const paramKey = `${modo}|${topico}|${obra}|${ids}|${disciplina}`;
  const hasParams = Boolean(modo || topico || obra || ids || disciplina);

  // Início automático a partir da URL (após hidratar o progresso, p/ "erradas").
  useEffect(() => {
    if (!hydrated || !hasParams || autoStarted === paramKey) return;
    let qs: Question[] = [];
    let mode: QuizMode = "padrao";
    if (modo === "simulado") {
      qs = selectQuestions({ pool, count: 30 });
      mode = "simulado";
    } else if (modo === "maratona") {
      qs = selectQuestions({ pool });
      mode = "maratona";
    } else if (modo === "erradas") {
      qs = selectQuestions({ pool, ids: wrongIds });
      mode = "erradas";
    } else if (ids) {
      qs = selectQuestions({ pool, ids: ids.split(",").slice(0, 60), shuffle: false });
    } else if (obra) {
      qs = selectQuestions({ pool: questionsForWork(obra as WorkId) });
      mode = "obra";
    } else if (disciplina) {
      qs = selectQuestions({ pool, disciplines: [disciplina as Discipline], count: 10 });
    } else if (topico && isTopicId(topico)) {
      qs = selectQuestions({ pool, topics: [topico] });
    }
    setAutoStarted(paramKey);
    if (qs.length) {
      quiz.start(qs, mode);
      void teacherSay(
        mode === "maratona"
          ? `Modo maratona! São ${qs.length} itens. Respira e vai com calma.`
          : `Vamos lá! São ${qs.length} itens. Leia o texto-base com atenção.`,
        { mood: "pointing" },
      );
    } else {
      quiz.reset();
    }
  }, [hydrated, hasParams, paramKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Limpa sessão ao sair da página
  useEffect(() => () => resetUnfinishedQuiz(), []);

  const running = quiz.questions.length > 0 && quiz.finishedAt === null && quiz.question;

  if (!running) {
    if (hasParams && hydrated && autoStarted === paramKey) {
      return (
        <EmptyState
          title={modo === "erradas" ? "Nenhuma questão para refazer" : "Nenhuma questão encontrada"}
          desc={modo === "erradas" ? "Você ainda não errou nenhuma questão (ou ainda não fez nenhum quiz). Que tal começar um?" : "Verifique o link ou escolha outra configuração."}
        />
      );
    }
    if (hasParams) {
      return (
        <div className="container grid min-h-[50vh] place-items-center" aria-busy="true">
          <Loader2 className="size-8 animate-spin text-primary" aria-label="Carregando" />
        </div>
      );
    }
    return <QuizSetup pool={pool} wrongCount={wrongIds.length} onStart={(qs, mode) => quiz.start(qs, mode)} />;
  }

  const q = quiz.question!;
  const isLast = quiz.index + 1 >= quiz.total;

  return (
    <div className="container py-6 lg:py-10">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <h1 className="text-xl font-bold">
          {quiz.mode === "simulado" ? "Simulado PAS" : quiz.mode === "maratona" ? "Modo maratona" : quiz.mode === "erradas" ? "Refazendo erradas" : quiz.mode === "gerado" ? "Questões inéditas" : "Quiz"}
        </h1>
        <Badge variant="secondary">{quiz.total} itens</Badge>
        <Button
          variant="ghost"
          size="sm"
          className="ml-auto"
          onClick={() => {
            if (quiz.records.length === 0 || window.confirm("Encerrar agora e ver o resultado parcial?")) {
              if (quiz.records.length) quiz.finishSession();
              else {
                quiz.reset();
                router.push("/quiz");
              }
            }
          }}
        >
          <LogOut /> Encerrar
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <div className="space-y-6">
          <QuizCard question={q} index={quiz.index} total={quiz.total} answered={quiz.current} onAnswer={quiz.answer} onRead={quiz.readQuestion} />
          {/* Mobile: feedback logo abaixo do cartão */}
          {quiz.lastRecord && (
            <div className="lg:hidden">
              <FeedbackOverlay
                question={q}
                record={quiz.lastRecord}
                isLast={isLast}
                onNext={quiz.next}
                onAskTeacher={quiz.askTeacher}
                teacherText={quiz.teacherText}
                explainStatus={quiz.explainStatus}
                explainError={quiz.explainError}
              />
            </div>
          )}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20" aria-label="Painel da sessão">
          {quiz.lastRecord ? (
            <div className="hidden lg:block">
              <FeedbackOverlay
                question={q}
                record={quiz.lastRecord}
                isLast={isLast}
                onNext={quiz.next}
                onAskTeacher={quiz.askTeacher}
                teacherText={quiz.teacherText}
                explainStatus={quiz.explainStatus}
                explainError={quiz.explainError}
              />
            </div>
          ) : (
            <>
              <ScoreBoard records={quiz.records} compact />
              <Card className="p-4">
                <ProgressBar index={quiz.index} total={quiz.total} records={quiz.records} />
              </Card>
              {(timerEnabled || quiz.mode === "maratona") && <Timer startedAt={quiz.startedAt} questionStartedAt={quiz.questionStartedAt} />}
              <p className="hidden text-xs text-muted-foreground lg:block">
                Atalhos: <kbd>C</kbd>/<kbd>E</kbd> ou <kbd>A</kbd>–<kbd>D</kbd> para responder · <kbd>0</kbd> em branco · <kbd>N</kbd> próxima ·{" "}
                <kbd>P</kbd> pedir ao professor
              </p>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

/** Sessão não terminada é descartada ao sair (o resultado só é salvo ao concluir/encerrar). */
function resetUnfinishedQuiz() {
  const st = useQuizStore.getState();
  if (st.finishedAt === null) st.reset();
}

function EmptyState({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="container py-16">
      <Card className="mx-auto max-w-lg text-center">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{desc}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/quiz">Configurar um quiz</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

/* ------------------------------- Configuração ------------------------------ */

function QuizSetup({ pool, wrongCount, onStart }: { pool: Question[]; wrongCount: number; onStart: (qs: Question[], mode: QuizMode) => void }) {
  const [disciplines, setDisciplines] = useState<Discipline[]>(["filosofia", "sociologia"]);
  const [topics, setTopics] = useState<TopicId[]>([]);
  const [count, setCount] = useState(10);
  const [type, setType] = useState<"todos" | "A" | "C">("todos");
  const [genState, setGenState] = useState<"idle" | "loading" | "error">("idle");
  const [genError, setGenError] = useState("");
  const addGenerated = useProgress((s) => s.addGenerated);
  const generatedCount = useProgress((s) => s.generated.length);

  const visibleTopics = TOPICS.filter((t) => disciplines.includes(t.discipline));
  const available = useMemo(
    () =>
      selectQuestions({
        pool,
        disciplines,
        topics: topics.filter((t) => visibleTopics.some((v) => v.id === t)),
        types: type === "todos" ? undefined : [type],
        shuffle: false,
      }).length,
    [pool, disciplines, topics, type, visibleTopics],
  );

  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const start = () => {
    const qs = selectQuestions({
      pool,
      disciplines,
      topics: topics.filter((t) => visibleTopics.some((v) => v.id === t)),
      types: type === "todos" ? undefined : [type],
      count,
    });
    if (!qs.length) return;
    onStart(qs, "padrao");
    void teacherSay(`Vamos lá! ${qs.length} itens. Olho nas palavras absolutas!`, { mood: "pointing" });
  };

  const generate = async () => {
    setGenState("loading");
    setGenError("");
    void teacherSay("Deixa comigo! Estou preparando questões inéditas para você.", { mood: "thinking", after: "thinking" });
    try {
      const res = await fetch("/api/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topics: topics.length ? topics : visibleTopics.map((t) => t.id),
          count: 5,
          type: type === "todos" ? "misto" : type,
        }),
      });
      const data = (await res.json()) as { questions?: Question[]; error?: string };
      if (!res.ok || !data.questions) throw new Error(data.error ?? "Falha ao gerar questões.");
      addGenerated(data.questions);
      setGenState("idle");
      onStart(data.questions, "gerado");
      void teacherSay("Prontinho! Questões novinhas, feitas agora para você.", { mood: "happy" });
    } catch (e) {
      setGenState("error");
      setGenError((e as Error).message);
      void teacherSay("Ops, não consegui gerar agora. Mas o banco de questões está aqui!", { mood: "thinking" });
    }
  };

  return (
    <div className="container max-w-4xl py-8 lg:py-12">
      <h1 className="text-3xl font-extrabold tracking-tight">Monte seu quiz</h1>
      <p className="mt-1 text-muted-foreground">Escolha o que treinar. O Claudezinho corrige na hora e explica cada armadilha.</p>

      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_280px]">
        <Card>
          <CardContent className="space-y-6 pt-6">
            <fieldset>
              <legend className="mb-2 text-sm font-bold">Disciplinas</legend>
              <div className="flex flex-wrap gap-2">
                {ALL_DISCIPLINES.map((d) => (
                  <Chip key={d} active={disciplines.includes(d)} onClick={() => setDisciplines((x) => (x.length === 1 && x[0] === d ? x : toggle(x, d)))}>
                    {DISCIPLINE_LABEL[d]}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-2 text-sm font-bold">
                Tópicos <span className="font-normal text-muted-foreground">(nenhum selecionado = todos)</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {visibleTopics.map((t) => (
                  <Chip key={t.id} active={topics.includes(t.id)} onClick={() => setTopics((x) => toggle(x, t.id))}>
                    {t.label}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-6 sm:grid-cols-2">
              <fieldset>
                <legend className="mb-2 text-sm font-bold">Tipo de item</legend>
                <div className="flex flex-wrap gap-2">
                  {([
                    ["todos", "Todos"],
                    ["A", "Tipo A (C/E)"],
                    ["C", "Tipo C (A–D)"],
                  ] as const).map(([v, l]) => (
                    <Chip key={v} active={type === v} onClick={() => setType(v)} role="radio">
                      {l}
                    </Chip>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-2 text-sm font-bold">Quantidade</legend>
                <div className="flex flex-wrap gap-2">
                  {[5, 10, 15, 30].map((n) => (
                    <Chip key={n} active={count === n} onClick={() => setCount(n)} role="radio">
                      {n}
                    </Chip>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center">
              <Button size="lg" onClick={start} disabled={!available}>
                <PlayCircle className="!size-5" /> Começar ({Math.min(count, available)} itens)
              </Button>
              <p className="text-sm text-muted-foreground" aria-live="polite">
                {available} questões disponíveis com esses filtros.
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <p className="flex items-center gap-2 font-bold"><Flame className="size-4 text-warning" aria-hidden /> Maratona</p>
            <p className="mt-1 text-sm text-muted-foreground">Todas as {pool.length} questões, com cronômetro.</p>
            <Button asChild variant="outline" className="mt-3 w-full">
              <Link href="/quiz?modo=maratona">Encarar maratona</Link>
            </Button>
          </Card>
          <Card className="p-5">
            <p className="flex items-center gap-2 font-bold"><RotateCcw className="size-4 text-destructive" aria-hidden /> Refazer erradas</p>
            <p className="mt-1 text-sm text-muted-foreground">{wrongCount ? `${wrongCount} itens para revisar.` : "Nada pendente por enquanto."}</p>
            <Button asChild variant="outline" className="mt-3 w-full" disabled={!wrongCount}>
              <Link href="/quiz?modo=erradas" aria-disabled={!wrongCount} className={cn(!wrongCount && "pointer-events-none opacity-50")}>
                Refazer
              </Link>
            </Button>
          </Card>
          <Card className="p-5">
            <p className="flex items-center gap-2 font-bold"><Sparkles className="size-4 text-primary" aria-hidden /> Questões inéditas (IA)</p>
            <p className="mt-1 text-sm text-muted-foreground">
              O Claude cria 5 itens novos no padrão PAS com os filtros escolhidos.{generatedCount ? ` Já geradas: ${generatedCount}.` : ""}
            </p>
            <Button variant="accent" className="mt-3 w-full" onClick={generate} disabled={genState === "loading"}>
              {genState === "loading" ? <Loader2 className="animate-spin" /> : <Wand2 />}
              {genState === "loading" ? "Gerando… (até 1 min)" : "Gerar com o Claude"}
            </Button>
            {genState === "error" && (
              <p role="alert" className="mt-2 text-sm text-destructive">
                {genError}
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

function Chip({ active, onClick, children, role }: { active: boolean; onClick: () => void; children: React.ReactNode; role?: "radio" }) {
  return (
    <button
      type="button"
      role={role}
      aria-checked={role ? active : undefined}
      aria-pressed={role ? undefined : active}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full border-2 px-4 text-sm font-semibold transition-colors",
        active ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary",
      )}
    >
      {children}
    </button>
  );
}
