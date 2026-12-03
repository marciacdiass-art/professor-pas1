import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, BookOpen, Lightbulb, ListChecks, PlayCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ALL_DISCIPLINES,
  DISCIPLINE_LABEL,
  questionsForTopic,
  topicsByDiscipline,
  worksForTopic,
  type Discipline,
} from "@/lib/pas-content";

export const metadata: Metadata = {
  title: "Conteudo — Professor PAS 1",
  description: "Estude os conceitos essenciais de cada materia do PAS 1 antes de treinar com questoes.",
};

const DISC_COLOR: Record<Discipline, string> = {
  filosofia: "border-l-sky-600",
  sociologia: "border-l-emerald-600",
  literatura: "border-l-rose-500",
  "conceitos-de-texto": "border-l-violet-500",
  artes: "border-l-amber-500",
  geografia: "border-l-teal-500",
  historia: "border-l-orange-500",
};

export default function ConteudoPage() {
  return (
    <div className="container max-w-4xl py-8 lg:py-12">
      <h1 className="text-3xl font-extrabold tracking-tight">Conteudo por topico</h1>
      <p className="mt-1 text-muted-foreground">
        Estude os conceitos essenciais de cada materia antes de treinar com questoes. Cada topico traz conceitos-chave, exemplos e dicas especificas para o PAS.
      </p>

      {ALL_DISCIPLINES.map((d) => {
        const topics = topicsByDiscipline(d).filter((t) => t.content);
        if (topics.length === 0) return null;
        return (
          <section key={d} className="mt-10">
            <h2 className="mb-4 text-xl font-bold">{DISCIPLINE_LABEL[d]}</h2>
            <Card className={`border-l-4 ${DISC_COLOR[d]} px-5`}>
              <Accordion type="multiple">
                {topics.map((t) => {
                  const c = t.content!;
                  const qCount = questionsForTopic(t.id).length;
                  const works = worksForTopic(t.id);
                  return (
                    <AccordionItem key={t.id} value={t.id} className="last:border-b-0">
                      <AccordionTrigger>
                        <span className="flex flex-col gap-1 text-left">
                          <span className="text-lg">{t.label}</span>
                          <span className="text-sm font-normal text-muted-foreground">{t.description}</span>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="space-y-5 text-[15px] leading-relaxed">
                        {/* Conceitos-chave */}
                        <div>
                          <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-primary">
                            <ListChecks className="size-4" aria-hidden /> Conceitos-chave
                          </h3>
                          <ul className="list-disc space-y-2 pl-5">
                            {c.concepts.map((p, i) => (
                              <li key={i}>{p}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Exemplos */}
                        <div>
                          <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-accent">
                            <Lightbulb className="size-4" aria-hidden /> Exemplos
                          </h3>
                          <ul className="list-disc space-y-2 pl-5">
                            {c.examples.map((p, i) => (
                              <li key={i}>{p}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Dicas PAS */}
                        <div className="rounded-xl border border-warning/40 bg-warning/10 p-4">
                          <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
                            <AlertTriangle className="size-4 text-warning" aria-hidden /> Dicas para o PAS
                          </h3>
                          <ul className="list-disc space-y-2 pl-5">
                            {c.pasTips.map((p, i) => (
                              <li key={i}>{p}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Obras relacionadas */}
                        {works.length > 0 && (
                          <div>
                            <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-muted-foreground">
                              <BookOpen className="size-4" aria-hidden /> Obras relacionadas
                            </h3>
                            <ul className="flex flex-wrap gap-1.5">
                              {works.map((w) => (
                                <Badge key={w.id} variant="secondary" className="text-xs font-normal">
                                  {w.title} — {w.author}
                                </Badge>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Ações */}
                        <div className="flex flex-wrap gap-2 pt-1">
                          {qCount > 0 && (
                            <Button asChild size="sm">
                              <Link href={`/quiz?topico=${t.id}`}>
                                <PlayCircle className="size-4" /> Treinar questoes ({qCount})
                              </Link>
                            </Button>
                          )}
                          {works.length > 0 && (
                            <Button asChild size="sm" variant="outline">
                              <Link href="/revisao">
                                <BookOpen className="size-4" /> Ver obras
                              </Link>
                            </Button>
                          )}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </Card>
          </section>
        );
      })}
    </div>
  );
}
