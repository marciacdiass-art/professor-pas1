"use client";

import { useEffect } from "react";
import { useSettings } from "@/lib/settings-store";

/** Aplica tema (claro/escuro/sistema) e "reduzir animações" na tag <html>. */
export function ThemeController() {
  const theme = useSettings((s) => s.theme);
  const reduceMotion = useSettings((s) => s.reduceMotion);
  const avatarVisible = useSettings((s) => s.avatarVisible);

  useEffect(() => {
    const root = document.documentElement;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && mq.matches);
      root.classList.toggle("dark", dark);
      root.style.colorScheme = dark ? "dark" : "light";
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reduceMotion);
  }, [reduceMotion]);

  useEffect(() => {
    document.documentElement.dataset.avatar = avatarVisible ? "on" : "off";
  }, [avatarVisible]);

  return null;
}

/** Script inline para evitar "flash" de tema errado antes da hidratação. */
export const themeInitScript = `(function(){try{var s=JSON.parse(localStorage.getItem('pas1:settings:v1')||'{}').state||{};var t=s.theme||'system';var d=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;if(d)r.classList.add('dark');r.style.colorScheme=d?'dark':'light';if(s.reduceMotion)r.classList.add('reduce-motion');r.dataset.avatar=s.avatarVisible===false?'off':'on';}catch(e){}})();`;
