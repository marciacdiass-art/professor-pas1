"use client";

import { useEffect } from "react";
import { useAvatarStore } from "@/lib/avatar-store";

/** Na home, o avatar acena (estado "happy") e mostra o balão de boas-vindas — sem voz automática (autoplay). */
export function HomeGreeting() {
  useEffect(() => {
    const s = useAvatarStore.getState();
    s.setMood("happy", 2500);
    s.setCaption("Oi! Eu sou o Claudezinho. Clique em mim para ouvir uma dica ou comece um quiz!");
    const t = setTimeout(() => useAvatarStore.getState().setCaption(null), 9000);
    return () => clearTimeout(t);
  }, []);
  return null;
}
