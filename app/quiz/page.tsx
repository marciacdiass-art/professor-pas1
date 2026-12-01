import type { Metadata } from "next";
import { Suspense } from "react";
import { QuizRunner } from "@/components/QuizRunner";

export const metadata: Metadata = { title: "Quiz" };

export default function QuizPage() {
  return (
    <Suspense fallback={null}>
      <QuizRunner />
    </Suspense>
  );
}
