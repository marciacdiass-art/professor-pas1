import Link from "next/link";
import { BookOpen, Flame, GraduationCap, Globe2, Landmark, Lightbulb, Palette, PenLine, PlayCircle, ScrollText, Sparkles, Target } from "lucide-react";
import { HomeGreeting } from "@/components/HomeGreeting";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ALL_DISCIPLINES, DISCIPLINE_LABEL, QUESTIONS, TOPICS, TRAP_LABEL, WORKS, type Discipline } from "@/lib/pas-content";

const DISC_META: Record<Discipline, { icon: typeof BookOpen; border: string }> = {
  filosofia: { icon: GraduationCap, border: "border-l-sky-600" },
  sociologia: { icon: BookOpen, border: "border-l-emerald-600" },
  literatura: { icon: ScrollText, border: "border-l-rose-500" },
  "conceitos-de-texto": { icon: PenLine, border: "border-l-violet-500" },
  artes: { icon: Palette, border: "border-l-amber-500" },
  geografia: { icon: Globe2, border: "border-l-teal-500" },
  historia: { icon: Landmark, border: "border-l-orange-500" },
};

export default function HomePage() {
  return (
    <div className="bg-grain">
      <HomeGreeting />
      <section className="container space-y-6 py-12 lg:py-20">
        <div className="space-y-4">
          <Badge variant="accent" className="text-sm">
            <Sparkles className="size-3.5" aria-hidden /> PAS 1 · UnB · Todas as matérias
          </Badge>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Professor PAS 1
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Treine com itens no estilo Cebraspe em {ALL_DISCIPLINES.length} matérias, entenda cada pegadinha e tire dúvidas com o Spike.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li><strong className="text-foreground">{QUESTIONS.length}</strong> itens comentados</li>
            <li><strong className="text-foreground">{WORKS.length}</strong> obras resumidas</li>
            <li><strong className="text-foreground">{ALL_DISCIPLINES.length}</strong> matérias</li>
          </ul>
        </div>

        {/* Simulado destaque */}
        <Card className="border-2 border-primary bg-primary/5 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2"><Target className="size-5 text-primary" aria-hidden /> Simulado PAS</h2>
              <p className="mt-1 text-muted-foreground">30 questões de todas as matérias misturadas, no formato real da prova.</p>
            </div>
            <Button asChild size="lg">
              <Link href="/quiz?modo=simulado">
                <PlayCircle className="!size-5" /> Iniciar simulado
              </Link>
            </Button>
          </div>
        </Card>

        {/* Grid de matérias */}
        <h2 className="text-2xl font-bold pt-4">Treinar por matéria</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {ALL_DISCIPLINES.map((d) => {
            const meta = DISC_META[d];
            const Icon = meta.icon;
            const topics = TOPICS.filter((t) => t.discipline === d);
            const qCount = QUESTIONS.filter((q) => q.discipline === d).length;
            return (
              <Card key={d} className={`border-l-4 ${meta.border} p-5`}>
                <div className="flex items-center gap-3 mb-3">
                  <Icon className="size-6 shrink-0 text-primary" aria-hidden />
                  <h3 className="text-lg font-bold">{DISCIPLINE_LABEL[d]}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {qCount} questões · {topics.length} tópicos
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {topics.map((t) => (
                    <Link
                      key={t.id}
                      href={t.content ? `/conteudo#${t.id}` : `/quiz?topico=${t.id}`}
                      className="inline-flex items-center rounded-full border bg-card px-2.5 py-0.5 text-xs font-medium transition-colors hover:border-primary hover:bg-secondary"
                    >
                      {t.label}
                    </Link>
                  ))}
                </div>
                <Button asChild size="sm" className="w-full">
                  <Link href={`/quiz?disciplina=${d}`}>
                    <PlayCircle className="size-4" /> Treinar {DISCIPLINE_LABEL[d]}
                  </Link>
                </Button>
              </Card>
            );
          })}
        </div>

        {/* Ações gerais */}
        <div className="flex flex-wrap gap-3 pt-4">
          <Button asChild size="lg" variant="accent">
            <Link href="/conteudo">
              <Lightbulb className="!size-5" /> Estudar conteúdo
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/revisao">
              <BookOpen className="!size-5" /> Revisar obras
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/quiz?modo=maratona">
              <Flame className="!size-5" /> Modo maratona
            </Link>
          </Button>
        </div>
      </section>

      <section className="container pb-16" aria-labelledby="armadilhas">
        <h2 id="armadilhas" className="mb-4 text-2xl font-bold">As 5 armadilhas que o Cebraspe adora</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {Object.entries(TRAP_LABEL).map(([k, v]) => (
            <Card key={k} className="p-4">
              <p className="font-bold">{v.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{v.tip}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
