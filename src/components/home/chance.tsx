"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Section, Eyebrow, Heading } from "@/components/ui/section";
import { SourceTag } from "@/components/ui/source-tag";
import { Reveal, Stagger, staggerItem } from "@/components/ui/reveal";
import { BilhetesMega, Grade100, Legenda } from "@/components/shared/chance-visuals";
import { useLang } from "@/i18n/context";
import { href } from "@/i18n/routes";
import { chance } from "@/data/chance";
import { cn } from "@/lib/utils";

function Cartao({ title, body, children }: { title: string; body: string; children: React.ReactNode }) {
  return (
    <motion.article variants={staggerItem} className="flex h-full flex-col rounded-3xl border border-line bg-bg-elev p-5 sm:p-6">
      <h3 className="display-md text-xl font-semibold leading-snug text-fg">{title}</h3>
      <div className="mt-5">{children}</div>
      <p className="mt-5 text-[0.95rem] leading-relaxed text-fg-2">{body}</p>
    </motion.article>
  );
}

/** A conta em três desenhos: quantos podem estar vivos, quantos têm digital e quem subiu no 2º turno. */
export function Chance() {
  const { lang, dict } = useLang();
  const c = dict.home.chance;
  const loc = lang === "pt" ? "pt-BR" : "en-US";
  const pct = (v: number, casas: number) => `+${v.toLocaleString(loc, { minimumFractionDigits: casas, maximumFractionDigits: casas })}%`;
  const turnos = [
    { label: c.turno.resto, v: chance.turnos.resto, casas: 1, bar: "bg-slate", text: "text-fg-2" },
    { label: c.turno.idosos, v: chance.turnos.idosos70, casas: 1, bar: "bg-amber", text: "text-amber" },
    { label: c.turno.centenarios, v: chance.turnos.centenarios, casas: 0, bar: "bg-rose", text: "text-rose" },
  ];
  const max = Math.max(...turnos.map((r) => r.v));

  return (
    <Section id="conta" className="border-t border-line pt-10 sm:pt-14 lg:pt-16">
      <Reveal>
        <Eyebrow tone="amber">{c.eyebrow}</Eyebrow>
        <Heading className="mt-3 max-w-3xl">{c.title}</Heading>
      </Reveal>
      <Stagger className="mt-8 grid gap-4 lg:grid-cols-3" gap={0.08}>
        <Cartao title={c.vivos.title} body={c.vivos.body}>
          <Grade100 n={chance.vivosEm100} on="bg-teal" off="bg-amber" label={c.vivos.title} className="max-w-[15rem]" />
          <Legenda className="mt-4" itens={[{ cor: "bg-teal", texto: c.vivos.on }, { cor: "bg-amber", texto: c.vivos.off }]} />
          <BilhetesMega n={chance.megaSeguidas} label={c.vivos.mega} className="mt-4" />
        </Cartao>
        <Cartao title={c.digital.title} body={c.digital.body}>
          <Grade100 n={chance.comDigitalEm100} on="bg-teal" off="bg-amber" label={c.digital.title} className="max-w-[15rem]" />
          <Legenda className="mt-4" itens={[{ cor: "bg-teal", texto: c.digital.on }, { cor: "bg-amber", texto: c.digital.off }]} />
        </Cartao>
        <Cartao title={c.turno.title} body={c.turno.body}>
          <div className="flex flex-col gap-3.5">
            {turnos.map((r) => (
              <div key={r.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm text-fg-2">{r.label}</span>
                  <span className={cn("display tabular text-2xl font-semibold", r.text)}>{pct(r.v, r.casas)}</span>
                </div>
                <span className="mt-1.5 block h-2.5 overflow-hidden rounded-full bg-bg-sunk">
                  <motion.span
                    className={cn("block h-full rounded-full", r.bar)}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.max(2, (r.v / max) * 100)}%` }}
                    viewport={{ once: true, margin: "0px 0px 10% 0px" }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                </span>
              </div>
            ))}
          </div>
        </Cartao>
      </Stagger>
      <Reveal delay={0.05}>
        <p className="mt-6 max-w-4xl text-xs leading-relaxed text-fg-3">{c.nota}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <SourceTag tier="T0" source={c.sources} />
          <Link href={href(lang, "/provas/#chances")} className="group inline-flex items-center gap-2 text-sm font-semibold text-amber hover:underline">
            {c.link}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
