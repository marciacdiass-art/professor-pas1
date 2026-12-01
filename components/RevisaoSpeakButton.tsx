"use client";

import { Headphones } from "lucide-react";
import { Button } from "./ui/button";
import { teacherSay } from "@/hooks/useAvatarLipSync";

/** O Claudezinho lê o resumo da obra em voz alta (com lip-sync). */
export function RevisaoSpeakButton({ text }: { text: string }) {
  return (
    <Button variant="outline" onClick={() => void teacherSay(text, { mood: "neutral", holdCaptionMs: 1200 })}>
      <Headphones /> Ouvir resumo
    </Button>
  );
}
