"use client";

import { Ticket } from "lucide-react";
import { cn } from "@/lib/utils";

/** Cem bolinhas: as `n` primeiras num tom, as demais em outro. */
export function Grade100({ n, on = "bg-teal", off = "bg-amber", label, className }: { n: number; on?: string; off?: string; label: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className={cn("grid grid-cols-10 gap-1", className)}>
      {Array.from({ length: 100 }).map((_, i) => (
        <span key={i} className={cn("aspect-square rounded-full", i < n ? on : off)} />
      ))}
    </div>
  );
}

/** `n` bilhetes premiados em sequência. */
export function BilhetesMega({ n, label, className }: { n: number; label: string; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className="inline-flex items-center gap-1 rounded-lg border border-teal/40 bg-teal-soft px-2 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-wider text-teal">
          <Ticket className="h-3.5 w-3.5" aria-hidden />
          {i + 1}ª
        </span>
      ))}
      <span className="text-[0.82rem] leading-snug text-fg-2">{label}</span>
    </div>
  );
}

export function Legenda({ itens, className }: { itens: { cor: string; texto: string }[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-1 text-[0.82rem] leading-snug text-fg-2", className)}>
      {itens.map((it) => (
        <li key={it.texto} className="flex items-start gap-2">
          <span className={cn("mt-1 h-2.5 w-2.5 shrink-0 rounded-full", it.cor)} aria-hidden />
          {it.texto}
        </li>
      ))}
    </ul>
  );
}
