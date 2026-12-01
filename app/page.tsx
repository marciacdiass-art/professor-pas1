import Link from "next/link";
import { BookOpen, Flame, PlayCircle, Sparkles, Target } from "lucide-react";
import { HomeGreeting } from "@/components/HomeGreeting";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { QUESTIONS, TOPICS, TRAP_LABEL, WORKS } from "@/lib/pas-content";

export default function HomePage() {
  const fil = TOPICS.filter((t) => t.discipline === "filosofia");
  const soc = TOPICS.filter((t) => t.discipline === "sociologia");
  return (
    <div className="bg-grain">
      <HomeGreeting />
      <section className="container grid gap-10 py-12 lg:grid-cols-[1.2fr_1fr] lg:py-20">
        <div className="space-y-6">
          <Badge variant="accent" className="text-sm">
            <Sparkles className="size-3.5" aria-hidden /> PAS 1 · UnB · Humanidades
          </Badge>
          <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Professor PAS 1 — <span className="text-primary">Filosofia</span> &amp;{" "}
            <span className="text-areia-700 dark:text-accent">Sociologia</span>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Treine com itens no estilo Cebraspe, entenda cada pegadinha e tire dúvidas com o Claudezinho, o professor que fala,
            explica e comemora seus acertos.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/quiz">
                <PlayCircle className="!size-5" /> Começar quiz
              </Link>
            </Button>
            <Button asChild size="lg" variant="accent">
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
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <li><strong className="text-foreground">{QUESTIONS.length}</strong> itens comentados</li>
            <li><strong className="text-foreground">{WORKS.length}</strong> obras resumidas</li>
            <li>Pontuação oficial: Tipo A ±0,885 · Tipo C +1,77/−0,59</li>
          </ul>
        </div>

        <Card className="self-start">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Target className="size-5 text-primary" aria-hidden /> Treine por tópico</CardTitle>
            <CardDescription>Escolha um eixo da Matriz de Referência.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[{ label: "Filosofia", items: fil }, { label: "Sociologia", items: soc }].map((g) => (
              <div key={g.label}>
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted-foreground">{g.label}</p>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <Link
                      key={t.id}
                      href={`/quiz?topico=${t.id}`}
                      className="inline-flex min-h-10 items-center rounded-full border-2 bg-card px-3 text-sm font-medium transition-colors hover:border-primary hover:bg-secondary"
                    >
                      {t.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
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
