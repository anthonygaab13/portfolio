"use client";

// Card com um brilho radial que segue o mouse (padrão "Card Spotlight" da Aceternity UI,
// reimplementado aqui só com CSS + uma variável, sem dependência extra).
// O estilo do brilho fica em .spotlight-card no globals.css.

import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  function handleMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      onMouseMove={handleMove}
      className={cn(
        "spotlight-card rounded-2xl border border-border/70 bg-card/60 p-6 transition-colors hover:border-primary/40",
        className,
      )}
    >
      {children}
    </div>
  );
}
