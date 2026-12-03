import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { AvatarStage } from "@/components/AvatarStage";
import { SiteHeader } from "@/components/SiteHeader";
import { ThemeController, themeInitScript } from "@/components/ThemeController";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Professor PAS 1 — Todas as matérias", template: "%s · Professor PAS 1" },
  description:
    "Professor particular interativo para o PAS 1 da UnB: quizzes no estilo Cebraspe de Filosofia, Sociologia, Literatura, Conceitos de Texto, Artes, Geografia e História, com o avatar Spike que fala, explica e reage.",
  applicationName: "Professor PAS 1",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f6f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1a1f" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <body className="min-h-dvh font-sans">
        <Script id="theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeController />
        <SiteHeader />
        <main id="conteudo" className="pb-avatar">
          {children}
        </main>
        <AvatarStage />
      </body>
    </html>
  );
}
