import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ListChecks, PlayCircle } from "lucide-react";
import { RevisaoSpeakButton } from "@/components/RevisaoSpeakButton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ALL_DISCIPLINES, DISCIPLINE_LABEL, TOPICS, WORKS, questionsForWork } from "@/lib/pas-content";

export const metadata: Metadata = { title: "Revisar obras" };

export default function RevisaoPage() {
  return (
    <div className="container max-w-4xl py-8 lg:py-12">
      <h1 className="text-3xl font-extrabold tracking-tight">Revisão das obras</h1>
      <p className="mt-1 text-muted-foreground">
        Resumos objetivos, ideias-chave e as pegadinhas mais prováveis. Confira sempre a lista oficial de obras no edital vigente do PAS.
      </p>

      {ALL_DISCIPLINES.filter((d) => WORKS.some((w) => w.discipline === d)).map((d) => (
        <div key={d} className="mt-8">
          <h2 className="mb-3 text-xl font-bold">{DISCIPLINE_LABEL[d]}</h2>
        <Card className="px-5">
        <Accordion type="multiple">
          {WORKS.filter((w) => w.discipline === d).map((w) => {
            const n = questionsForWork(w.id).length;
            return (
              <AccordionItem key={w.id} value={w.id} className="last:border-b-0">
                <AccordionTrigger>
                  <span className="flex flex-col gap-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <Badge variant={w.discipline === "filosofia" ? "default" : "accent"}>{DISCIPLINE_LABEL[w.discipline]}</Badge>
                      <span className="text-xs font-normal text-muted-foreground">{w.genre} · {w.year}</span>
                    </span>
                    <span className="text-lg">{w.title}</span>
                    <span className="text-sm font-normal text-muted-foreground">{w.author}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="space-y-5 text-[15px] leading-relaxed">
                  <div className="space-y-3">
                    {w.summary.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  <div>
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-primary">
                      <ListChecks className="size-4" aria-hidden /> Ideias-chave
                    </h3>
                    <ul className="list-disc space-y-1 pl-5">
                      {w.keyIdeas.map((k) => (
                        <li key={k}>{k}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-warning/40 bg-warning/10 p-4">
                    <h3 className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wide">
                      <AlertTriangle className="size-4 text-warning" aria-hidden /> Cuidado na prova
                    </h3>
                    <ul className="list-disc space-y-1 pl-5">
                      {w.watchOut.map((k) => (
                        <li key={k}>{k}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Button asChild>
                      <Link href={`/quiz?obra=${w.id}`}>
                        <PlayCircle /> Treinar questões desta obra ({n})
                      </Link>
                    </Button>
                    <RevisaoSpeakButton text={`${w.title}, de ${w.author}. ${w.summary.join(" ")}`} />
                    <span className="text-xs text-muted-foreground">
                      Tópicos: {w.topics.map((t) => TOPICS.find((x) => x.id === t)?.label).join(" · ")}
                    </span>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </Card>
        </div>
      ))}
    </div>
  );
}
