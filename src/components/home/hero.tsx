"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/section";
import { SourceTag } from "@/components/ui/source-tag";
import { useLang } from "@/i18n/context";
import { href } from "@/i18n/routes";
import { HeroCounter } from "./hero-counter";

const ease = [0.22, 1, 0.36, 1] as const;

// Tribunal Constitucional Federal da Alemanha, 3/3/2009, 2 BvC 3/07 e 2 BvC 4/07 — página oficial em inglês e em alemão.
const BVERFG = {
  pt: "https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/DE/2009/03/cs20090303_2bvc000307.html",
  en: "https://www.bundesverfassungsgericht.de/SharedDocs/Entscheidungen/EN/2009/03/cs20090303_2bvc000307en.html",
};

export function Hero() {
  const { lang, dict } = useLang();
  const h = dict.home.hero;
  return (
    <section className="relative overflow-clip">
      <div className="grid-texture pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <div className="glow-amber pointer-events-none absolute left-1/2 top-[-18rem] -z-10 h-[42rem] w-[70rem] -translate-x-1/2 opacity-70 blur-3xl" aria-hidden />
      <Container className="grid items-start gap-10 pb-14 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-24">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
            <Eyebrow tone="amber">{h.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1
            className="display mt-6 text-[clamp(2rem,4.4vw,3.5rem)] font-semibold"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.08 }}
          >
            {h.h1prob}
          </motion.h1>
          <motion.p
            className="display mt-5 text-[clamp(1.25rem,2.4vw,1.8rem)] font-semibold leading-snug text-fg-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
          >
            {h.h1a} {h.h1b}
          </motion.p>
          <motion.div
            className="mt-6 max-w-2xl rounded-2xl border border-amber/30 bg-amber-soft px-4 py-3.5 text-[0.95rem] leading-relaxed text-fg-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.3 }}
          >
            <p>{h.conta}</p>
            <p className="mt-2">{h.conta63}</p>
          </motion.div>
          <motion.p
            className="mt-7 max-w-2xl text-lg leading-relaxed text-fg-2 sm:text-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.38 }}
          >
            {h.lead}
          </motion.p>
          <motion.div
            className="mt-7 flex max-w-2xl flex-col gap-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.44 }}
          >
            <div>
              <h2 className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-amber">{h.porqueTitle}</h2>
              <p className="mt-2 text-base leading-relaxed text-fg-2 sm:text-[1.05rem]">{h.porque}</p>
            </div>
            <div>
              <h2 className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-amber">{h.pedidoTitle}</h2>
              <p className="mt-2 text-base leading-relaxed text-fg-2 sm:text-[1.05rem]">{h.pedido}</p>
              <SourceTag tier="T0" source={h.pedidoFonte} href={BVERFG[lang]} className="mt-3 flex-nowrap items-start" />
            </div>
          </motion.div>
          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.5 }}
          >
            <Link
              href={href(lang, "/cadastro/")}
              className="group inline-flex items-center gap-2 rounded-full bg-amber px-5 py-3 text-sm font-semibold text-[#0a0c10] shadow-[0_0_0_0_var(--glow-amber)] transition hover:shadow-[0_0_0_6px_var(--glow-amber)]"
            >
              {h.ctaCadastro}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={href(lang, "/codigo/")}
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-semibold text-fg transition hover:border-fg"
            >
              {h.ctaCodigo}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>
        <motion.div
          className="lg:sticky lg:top-24"
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.3 }}
        >
          <HeroCounter />
        </motion.div>
      </Container>
    </section>
  );
}
