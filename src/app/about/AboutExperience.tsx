"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

function resetCard(card: HTMLElement | null) {
  if (!card) return;
  card.removeAttribute("data-pointer-active");
  card.style.removeProperty("--tilt-x");
  card.style.removeProperty("--tilt-y");
  card.style.removeProperty("--spot-x");
  card.style.removeProperty("--spot-y");
}

function resetHero(hero: HTMLElement | null) {
  if (!hero) return;
  hero.removeAttribute("data-pointer-active");
  hero.style.removeProperty("--spot-x");
  hero.style.removeProperty("--spot-y");
}

export default function AboutExperience({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const activeCard = useRef<HTMLElement | null>(null);
  const activeHero = useRef<HTMLElement | null>(null);

  function clearEffects() {
    resetCard(activeCard.current);
    resetHero(activeHero.current);
    activeCard.current = null;
    activeHero.current = null;
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType === "touch" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      clearEffects();
      return;
    }

    const target = event.target instanceof Element ? event.target : null;
    const card = target?.closest<HTMLElement>("[data-tilt-card]") ?? null;
    const hero = target?.closest<HTMLElement>("[data-interactive-hero]") ?? null;

    if (activeCard.current !== card) {
      resetCard(activeCard.current);
      activeCard.current = card;
    }
    if (activeHero.current !== hero) {
      resetHero(activeHero.current);
      activeHero.current = hero;
    }

    if (card) {
      const bounds = card.getBoundingClientRect();
      if (bounds.width && bounds.height) {
        const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
        const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
        card.style.setProperty("--spot-x", `${x * 100}%`);
        card.style.setProperty("--spot-y", `${y * 100}%`);
        card.style.setProperty("--tilt-x", `${(0.5 - y) * 9}deg`);
        card.style.setProperty("--tilt-y", `${(x - 0.5) * 9}deg`);
        card.setAttribute("data-pointer-active", "true");
      }
    }

    if (hero) {
      const bounds = hero.getBoundingClientRect();
      if (bounds.width && bounds.height) {
        const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
        const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
        hero.style.setProperty("--spot-x", `${x * 100}%`);
        hero.style.setProperty("--spot-y", `${y * 100}%`);
        hero.setAttribute("data-pointer-active", "true");
      }
    }
  }

  return (
    <div
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={clearEffects}
      onPointerCancel={clearEffects}
    >
      {children}
    </div>
  );
}
