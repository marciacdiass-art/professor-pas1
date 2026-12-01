"use client";

/**
 * Wrappers GSAP que respeitam "desligar animações" e prefers-reduced-motion.
 * Use sempre estes helpers em vez de chamar gsap direto nos componentes.
 */
import { gsap } from "gsap";
import { prefersReducedMotion } from "./settings-store";

type Target = gsap.TweenTarget;

export function enterQuestion(card: Target, items: Target) {
  if (prefersReducedMotion()) {
    gsap.set([card, items], { clearProps: "all", opacity: 1 });
    return gsap.timeline();
  }
  return gsap
    .timeline()
    .fromTo(card, { opacity: 0, y: 28, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" })
    .fromTo(items, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.32, stagger: 0.07, ease: "power2.out" }, "-=0.2");
}

export function feedbackCorrect(el: Target) {
  if (prefersReducedMotion()) return gsap.timeline();
  return gsap
    .timeline()
    .fromTo(el, { scale: 0.96 }, { scale: 1.03, duration: 0.18, ease: "power2.out" })
    .to(el, { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.5)" });
}

export function feedbackWrong(el: Target) {
  if (prefersReducedMotion()) return gsap.timeline();
  return gsap.timeline().fromTo(el, { x: 0 }, { x: 8, duration: 0.06, repeat: 5, yoyo: true, ease: "sine.inOut", clearProps: "x" });
}

export function slideInPanel(el: Target) {
  if (prefersReducedMotion()) {
    gsap.set(el, { opacity: 1, x: 0, y: 0 });
    return gsap.timeline();
  }
  const desktop = typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;
  return gsap
    .timeline()
    .fromTo(el, desktop ? { opacity: 0, x: 40 } : { opacity: 0, y: 30 }, { opacity: 1, x: 0, y: 0, duration: 0.45, ease: "power3.out" });
}

export function popIn(el: Target, delay = 0) {
  if (prefersReducedMotion()) {
    gsap.set(el, { opacity: 1, scale: 1 });
    return gsap.timeline();
  }
  return gsap.timeline().fromTo(el, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.45, delay, ease: "back.out(1.8)" });
}

export function countUp(el: HTMLElement, to: number, format: (n: number) => string) {
  if (prefersReducedMotion()) {
    el.textContent = format(to);
    return;
  }
  const obj = { v: 0 };
  gsap.to(obj, { v: to, duration: 1.2, ease: "power2.out", onUpdate: () => (el.textContent = format(obj.v)) });
}

export function staggerIn(items: Target) {
  if (prefersReducedMotion()) return gsap.timeline();
  return gsap.timeline().fromTo(items, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.06, ease: "power2.out" });
}
