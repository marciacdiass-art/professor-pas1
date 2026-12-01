"use client";

/**
 * Resultado da sessão: nota PAS, acertos/erros por tópico, armadilhas em que caiu,
 * sugestões de estudo e "refazer erradas".
 */
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import { AlertTriangle, BookOpen, Clock, PlayCircle, RotateCcw, Trophy } from "lucide-react";
import { ScoreBoard } from "./ScoreBoard";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { teacherSay } from "@/hooks/useAvatarLipSync";
import { useProgress, useProgressHydrated } from "@/hooks/useProgress";
import { staggerIn } from "@/lib/motion";
import { DISCIPLINE_LABEL, TRAP_LABEL, WORKS, topicById, type TrapType } from "@/lib/pas-content";
import { computeScore, formatScore, weakestTopics, wrongQuestionIds } from "@/lib/quiz-engine";
import { cn } from "@/lib/utils";

const MODE_LABEL: Record<string, string> = { padrao: "Quiz", maratona: "Maratona", erradas: "Refazer erradas", gerado: "Questões inéditas", obra: "Treino por obra", simulado: "Simulado PAS" };

export function ResultView() {
  const params = useSearchParams();
  const hydrated = useProgressHydrated();
  const sessions = useProgress((s) => s.sessions);
  const id = params.get("sessao");
  const session = id ? sessions.find((s) => s.id === id) : sessions[0];
  const score = useMemo(() => (session ? computeScore(session.records) : null), [session]);
  const listRef = useRef<HTMLDivElement>(null);
  const spokenFor = useRef<string | null>(null);

  useEffect(() => {
    if (!session || !score || spokenFor.current === session.id) return;
    spokenFor.current = session.id;
    if (listRef.current) staggerIn(listRef.current.querySelectorAll("[data-row]"));
    const pct = score.maxPoints ? score.points / score.maxPoints : 0;
    const msg =
      pct >= 0.7
        ? `Excelente! Você fez ${score.correct} acertos. Esse desempenho é de quem está pronto para o PAS.`
        : pct >= 0.4
          ? `Bom trabalho! ${score.correct} acertos. Vamos revisar os pontos fracos e subir essa nota.`
          : `Tudo bem, é treinando que se aprende. Veja abaixo onde focar e refaça as erradas comigo.`;
    void teacherSay(msg, { mood: pct >= 0.4 ? "happy" : "thinking" });
  }, [session, score]);

  if (!hydrated) return null;

  if (!session || !score) {
    return (
      <div className="container py-16">
        <Card className="mx-auto max-w-lg text-center">
          <CardHeader>
            <CardTitle>Nenhum resultado ainda</CardTitle>
            <CardDescription>Faça um quiz para ver sua nota PAS, o desempenho por tópico e sugestões de estudo.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/quiz"><PlayCircle /> Começar quiz</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const weak = weakestTopics(score);
  const wrongIds = wrongQuestionIds(session.records);
  const traps = Object.entries(score.trapsFallen).sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0)) as [TrapType, number][];
  const minutes = Math.max(1, Math.round(session.durationMs / 60000));

  return (
    <div className="container max-w-5xl py-8 lg:py-12">
      <div className="flex flex-wrap items-center gap-3">
        <Trophy className="size-8 text-warning" aria-hidden />
        <h1 className="text-3xl font-extrabold tracking-tight">Resultado</h1>
        <Badge variant="secondary">{MODE_LABEL[session.mode]}</Badge>
        <span className="flex items-center gap-1 text-sm text-muted-foreground">
          <Clock className="size-4" aria-hidden /> ~{minutes} min ·{" "}
          {new Date(session.finishedAt).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[340px_1fr]">
        <div className="space-y-4">
          <ScoreBoard records={session.records} />
          <Card className="p-4 text-sm">
            <p className="font-semibold">Aproveitamento nas respondidas</p>
            <p className="text-3xl font-bold tabular-nums">{Math.round(score.accuracy * 100)}%</p>
            <div className="mt-3 space-y-1">
              {Object.entries(score.byDiscipline).map(([d, x]) => {
                if (!x || !x.maxPoints) return null;
                return (
                  <p key={d} className="flex justify-between">
                    <span>{DISCIPLINE_LABEL[d as keyof typeof DISCIPLINE_LABEL] ?? d}</span>
                    <span className="font-mono tabular-nums">{formatScore(x.points, 2)} / {formatScore(x.maxPoints, 2)}</span>
                  </p>
                );
              })}
            </div>
          </Card>
          <div className="flex flex-col gap-2">
            <Button asChild size="lg" disabled={!wrongIds.length}>
              <Link href={wrongIds.length ? `/quiz?ids=${wrongIds.join(",")}` : "#"} aria-disabled={!wrongIds.length} className={cn(!wrongIds.length && "pointer-events-none opacity-50")}>
                <RotateCcw /> Refazer erradas ({wrongIds.length})
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/quiz"><PlayCircle /> Novo quiz</Link>
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Desempenho por tópico</CardTitle>
              <CardDescription>Nota líquida por tópico com os pesos do PAS.</CardDescription>
            </CardHeader>
            <CardContent>
              <div ref={listRef} className="space-y-3">
                {score.byTopic.map((t) => {
                  const pct = t.maxPoints ? Math.max(0, t.points / t.maxPoints) : 0;
                  return (
                    <div key={t.topic} data-row className="space-y-1">
                      <div className="flex items-baseline justify-between gap-2 text-sm">
                        <Link href={`/quiz?topico=${t.topic}`} className="font-semibold hover:underline">
                          {topicById(t.topic).label}
                        </Link>
                        <span className="shrink-0 text-xs text-muted-foreground">
                          <span className="text-success">{t.correct}✓</span> · <span className="text-destructive">{t.wrong}✗</span> · {t.blank} em branco ·{" "}
                          <span className="font-mono">{formatScore(t.points, 2)}</span>
                        </span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-secondary" role="img" aria-label={`${Math.round(pct * 100)}% da nota máxima no tópico`}>
                        <div
                          className={cn("h-full rounded-full", pct >= 0.7 ? "bg-success" : pct >= 0.4 ? "bg-warning" : "bg-destructive")}
                          style={{ width: `${Math.round(pct * 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sugestão de estudo</CardTitle>
              <CardDescription>O Claudezinho priorizou o que mais vai render na sua nota.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {weak.length === 0 ? (
                <p>Você gabaritou esta sessão! Experimente o modo maratona ou gere questões inéditas com a IA.</p>
              ) : (
                <ol className="space-y-3">
                  {weak.map((t, i) => {
                    const topic = topicById(t.topic);
                    const work = WORKS.find((w) => w.topics[0] === t.topic) ?? WORKS.find((w) => w.topics.includes(t.topic));
                    return (
                      <li key={t.topic} className="flex flex-wrap items-center gap-3 rounded-xl border p-3">
                        <span className="grid size-8 place-items-center rounded-full bg-primary font-bold text-primary-foreground">{i + 1}</span>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold">{topic.label}</p>
                          <p className="text-sm text-muted-foreground">{topic.description}</p>
                        </div>
                        <div className="flex gap-2">
                          {work && (
                            <Button asChild size="sm" variant="outline">
                              <Link href="/revisao"><BookOpen /> Revisar</Link>
                            </Button>
                          )}
                          <Button asChild size="sm">
                            <Link href={`/quiz?topico=${t.topic}`}>Treinar</Link>
                          </Button>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
              {traps.length > 0 && (
                <div className="rounded-xl border border-warning/40 bg-warning/10 p-4">
                  <p className="mb-2 flex items-center gap-2 font-semibold">
                    <AlertTriangle className="size-4 text-warning" aria-hidden /> Armadilhas em que você caiu
                  </p>
                  <ul className="space-y-1 text-sm">
                    {traps.map(([trap, n]) => (
                      <li key={trap}>
                        <strong>{TRAP_LABEL[trap].label}</strong> ({n}×) — {TRAP_LABEL[trap].tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {score.blank > 0 && (
                <p className="text-sm text-muted-foreground">
                  Você deixou {score.blank} item(ns) em branco. No Tipo A, só vale arriscar com mais de 50% de certeza; no Tipo C, com mais de 25%.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
