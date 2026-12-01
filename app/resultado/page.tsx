import type { Metadata } from "next";
import { Suspense } from "react";
import { ResultView } from "@/components/ResultView";

export const metadata: Metadata = { title: "Resultado" };

export default function ResultadoPage() {
  return (
    <Suspense fallback={null}>
      <ResultView />
    </Suspense>
  );
}
