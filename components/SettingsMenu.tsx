"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Monitor, Moon, Settings2, Sun } from "lucide-react";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { useSettings, type ThemePref } from "@/lib/settings-store";
import { cn } from "@/lib/utils";

function Row({ idPrefix, label, desc, checked, onChange }: { idPrefix: string; label: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  const rid = `${idPrefix}-${label.replace(/\s+/g, "-")}`;
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <label htmlFor={rid} className="text-sm">
        <span className="font-semibold">{label}</span>
        <span className="block text-xs text-muted-foreground">{desc}</span>
      </label>
      <Switch id={rid} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

/** Menu de preferências: tema, animações, voz, velocidade da fala, cronômetro. */
export function SettingsMenu() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  const s = useSettings();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!panelRef.current?.contains(e.target as Node) && !btnRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    panelRef.current?.querySelector<HTMLElement>("button, input")?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const themes: { v: ThemePref; label: string; Icon: typeof Sun }[] = [
    { v: "light", label: "Claro", Icon: Sun },
    { v: "dark", label: "Escuro", Icon: Moon },
    { v: "system", label: "Sistema", Icon: Monitor },
  ];

  return (
    <div className="relative">
      <Button
        ref={btnRef}
        variant="ghost"
        size="icon"
        aria-label="Preferências"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => setOpen((o) => !o)}
      >
        <Settings2 className="size-5" />
      </Button>
      {open && (
        <div
          ref={panelRef}
          id={`${id}-panel`}
          role="dialog"
          aria-label="Preferências"
          className="absolute right-0 top-12 z-50 w-[min(92vw,340px)] rounded-2xl border bg-card p-4 shadow-xl"
        >
          <p className="mb-2 text-sm font-bold">Tema</p>
          <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-secondary p-1" role="radiogroup" aria-label="Tema">
            {themes.map(({ v, label, Icon }) => (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={s.theme === v}
                onClick={() => s.setTheme(v)}
                className={cn(
                  "flex min-h-10 items-center justify-center gap-1.5 rounded-lg text-xs font-semibold",
                  s.theme === v ? "bg-card shadow" : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Icon className="size-4" aria-hidden /> {label}
              </button>
            ))}
          </div>
          <div className="divide-y">
            <Row idPrefix={id} label="Desligar animações" desc="Remove transições e movimentos da interface." checked={s.reduceMotion} onChange={s.setReduceMotion} />
            <Row idPrefix={id} label="Voz do professor" desc="Narração por síntese de voz (pt-BR)." checked={s.voiceEnabled} onChange={s.setVoiceEnabled} />
            <Row idPrefix={id} label="Cronômetro" desc="Mostra o tempo durante o quiz." checked={s.timerEnabled} onChange={s.setTimerEnabled} />
            <Row idPrefix={id} label="Mostrar avatar" desc="Exibe o Claudezinho na tela." checked={s.avatarVisible} onChange={s.setAvatarVisible} />
          </div>
          <div className="pt-3">
            <label htmlFor={`${id}-rate`} className="flex justify-between text-sm font-semibold">
              Velocidade da fala <span className="tabular-nums text-muted-foreground">{s.speechRate.toFixed(2)}×</span>
            </label>
            <input
              id={`${id}-rate`}
              type="range"
              min={0.7}
              max={1.6}
              step={0.05}
              value={s.speechRate}
              onChange={(e) => s.setSpeechRate(Number(e.target.value))}
              className="mt-2 w-full accent-[hsl(var(--primary))]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
