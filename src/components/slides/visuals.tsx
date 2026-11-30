"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, CircleHelp, Fingerprint, HeartPulse, Landmark, Lock, ScrollText, Search, UserCheck, Vote } from "lucide-react";
import { useFmt, useLang } from "@/i18n/context";
import { href } from "@/i18n/routes";
import { centenarios, deltaPorFaixa2026, historicoInversao, inss, limpeza, perfilEleitorado, saltoResumo } from "@/data/cadastro";
import { chance } from "@/data/chance";
import { comparacoes } from "@/data/comparacoes";
import { BilhetesMega, Grade100, Legenda } from "@/components/shared/chance-visuals";
import { cn } from "@/lib/utils";

export type VisualProps = { active: boolean; tech: boolean };

const ease = [0.22, 1, 0.36, 1] as const;
const spring = { type: "spring" as const, stiffness: 120, damping: 16 };

function Caption({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-center font-mono text-[0.68rem] uppercase tracking-widest text-fg-3">{children}</p>;
}

/* ---------- 1. Capa ---------- */
function Capa() {
  return (
    <div className="flex items-center justify-center">
      <svg viewBox="0 0 240 200" className="w-full max-w-[280px]">
        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          <rect x="54" y="70" width="110" height="86" rx="8" fill="var(--bg-elev)" stroke="var(--line-strong)" strokeWidth="2" />
          <rect x="84" y="56" width="50" height="22" rx="4" fill="var(--amber)" />
          <rect x="100" y="48" width="18" height="12" rx="2" fill="var(--amber)" />
        </motion.g>
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={190} cy={60 + i * 10} r={3}
            fill="var(--teal)"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.3] }}
            transition={{ duration: 2, delay: 0.5 + i * 0.2, repeat: Infinity, repeatType: "reverse" }}
          />
        ))}
        <motion.circle
          cx={150} cy={118} r={26} fill="none" stroke="var(--teal)" strokeWidth="3"
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1, delay: 0.4 }}
        />
        <motion.line
          x1={168} y1={136} x2={186} y2={154} stroke="var(--teal)" strokeWidth="4" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 1.1 }}
        />
      </svg>
    </div>
  );
}

/* ---------- 2. Pergunta ---------- */
function Pergunta() {
  const nodes = [
    { x: 36, label: "IBGE", color: "var(--teal)" },
    { x: 112, label: "DATASUS", color: "var(--rose)" },
    { x: 188, label: "INSS", color: "var(--slate)" },
    { x: 264, label: "TSE", color: "var(--amber)" },
  ];
  return (
    <svg viewBox="0 0 300 200" className="w-full max-w-[380px]">
      {nodes.map((n, i) => (
        <g key={n.label}>
          <motion.line
            x1={n.x} y1={70} x2={150} y2={130} stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="4 4"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, delay: 0.3 + i * 0.15 }}
          />
          <motion.g initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12, ...spring }}>
            <circle cx={n.x} cy={54} r={20} fill="var(--bg-elev)" stroke={n.color} strokeWidth="2" />
            <text x={n.x} y={58} textAnchor="middle" className="font-mono" fontSize={n.label.length > 5 ? 7 : 9} fill="var(--fg)">{n.label}</text>
          </motion.g>
        </g>
      ))}
      <motion.circle cx={150} cy={150} r={26} fill="var(--amber-soft)" stroke="var(--amber)" strokeWidth="2"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.9, ...spring }} />
      <motion.text x={150} y={159} textAnchor="middle" fontSize="26" fontWeight="700" fill="var(--amber)"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>?</motion.text>
    </svg>
  );
}

/* ---------- 3. Estádios (centenários choque) ---------- */
function Stadium({ x, fill, label, value }: { x: number; fill: string; label: string; value: string }) {
  return (
    <g>
      <motion.ellipse cx={x} cy={150} rx={44} ry={16} fill="none" stroke={fill} strokeWidth="3"
        initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={spring} />
      <motion.ellipse cx={x} cy={150} rx={26} ry={9} fill={fill} opacity={0.25}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...spring, delay: 0.2 }} />
      <text x={x} y={182} textAnchor="middle" fontSize="18" fontWeight="700" fill={fill} className="tabular font-mono">{value}</text>
      <text x={x} y={198} textAnchor="middle" fontSize="9" fill="var(--fg-3)">{label}</text>
    </g>
  );
}
function Centenarios() {
  const { fmt } = useFmt();
  const { lang } = useLang();
  const labels = lang === "pt" ? { censo: "Censo IBGE", tse: "Cadastro TSE" } : { censo: "IBGE Census", tse: "TSE registry" };
  return (
    <div>
      <svg viewBox="0 0 240 210" className="w-full max-w-[360px]">
        {/* Censo ~0.5 Maracanã: one small ring. TSE 297.977/78.838 ≈ 3,8: four rings */}
        <Stadium x={66} fill="var(--teal)" label={labels.censo} value={fmt(centenarios.censo2022)} />
        <g>
          {[0, 1, 2, 3].map((i) => (
            <motion.ellipse key={i} cx={174} cy={150 - i * 7} rx={44 - i * 2} ry={16 - i} fill="none" stroke="var(--amber)" strokeWidth="2.5"
              initial={{ scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 - i * 0.12 }} transition={{ ...spring, delay: 0.2 + i * 0.12 }} />
          ))}
          <text x={174} y={182} textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--amber)" className="tabular font-mono">{fmt(centenarios.tse2026Aptos100)}</text>
          <text x={174} y={198} textAnchor="middle" fontSize="9" fill="var(--fg-3)">{labels.tse}</text>
        </g>
      </svg>
      <Caption>1 Maracanã ≈ 78.838 lugares</Caption>
    </div>
  );
}

/* ---------- 4. Sala 10 → 79 (razão TSE ÷ Censo) ---------- */
const ROOM_NAMES = Math.round((centenarios.tse2026Aptos100 / centenarios.censo2022) * 10);
function RoomRatio() {
  const teal = Array.from({ length: 10 });
  const amber = Array.from({ length: ROOM_NAMES });
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="rounded-xl border border-line bg-bg-elev p-3">
        <div className="grid grid-cols-5 gap-1.5">
          {teal.map((_, i) => (
            <motion.span key={i} className="aspect-square rounded-full bg-teal" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.02, ...spring }} />
          ))}
        </div>
        <p className="mt-2 text-center font-mono text-[0.65rem] text-teal">IBGE · 10</p>
      </div>
      <div className="rounded-xl border border-line bg-bg-elev p-3">
        <div className="grid grid-cols-10 gap-1">
          {amber.map((_, i) => (
            <motion.span key={i} className="aspect-square rounded-full bg-amber" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.012, ...spring }} />
          ))}
        </div>
        <p className="mt-2 text-center font-mono text-[0.65rem] text-amber">TSE · {ROOM_NAMES}</p>
      </div>
    </div>
  );
}

/* ---------- 5. Países ---------- */
function CountryBars() {
  const { lang } = useLang();
  const rows = [
    ...centenarios.internacionalPor100k.map((r) => ({ label: r.pais[lang], v: r.valor })),
  ];
  const max = Math.max(...rows.map((r) => r.v));
  return (
    <div className="w-full max-w-[420px] space-y-2">
      {rows.map((r, i) => {
        const tse = i === rows.length - 1;
        return (
          <div key={i} className="flex items-center gap-2">
            <span className="w-28 shrink-0 truncate text-right text-xs text-fg-2">{r.label}</span>
            <div className="h-5 flex-1 overflow-hidden rounded bg-bg-sunk">
              <motion.div
                className={cn("h-full rounded", tse ? "bg-amber" : "bg-slate")}
                initial={{ width: 0 }} animate={{ width: `${(r.v / max) * 100}%` }} transition={{ duration: 0.8, delay: i * 0.08, ease }}
              />
            </div>
            <span className={cn("w-10 shrink-0 font-mono text-xs tabular", tse ? "text-amber" : "text-fg-3")}>{r.v.toLocaleString(lang === "pt" ? "pt-BR" : "en-US")}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- 5b. Quem paga: Censo × INSS × TSE ---------- */
function PayrollBars() {
  const { lang } = useLang();
  const { fmt } = useFmt();
  const rows = [
    { label: lang === "pt" ? "Censo IBGE" : "IBGE Census", v: centenarios.censo2022 },
    { label: lang === "pt" ? "INSS (paga)" : "INSS (pays)", v: inss.centenariosBeneficios },
    { label: lang === "pt" ? "TSE (títulos)" : "TSE (registrations)", v: centenarios.tse2026Aptos100 },
  ];
  const max = Math.max(...rows.map((r) => r.v));
  return (
    <div className="w-full max-w-[420px] space-y-3">
      {rows.map((r, i) => {
        const tse = i === rows.length - 1;
        return (
          <div key={i} className="flex items-center gap-2">
            <span className="w-28 shrink-0 truncate text-right text-xs text-fg-2">{r.label}</span>
            <div className="h-6 flex-1 overflow-hidden rounded bg-bg-sunk">
              <motion.div
                className={cn("h-full rounded", tse ? "bg-amber" : "bg-slate")}
                initial={{ width: 0 }} animate={{ width: `${(r.v / max) * 100}%` }} transition={{ duration: 0.8, delay: i * 0.12, ease }}
              />
            </div>
            <span className={cn("w-16 shrink-0 font-mono text-xs tabular", tse ? "text-amber" : "text-fg-3")}>{fmt(r.v)}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- 5c. Biometria por idade ---------- */
function BioBars() {
  const { lang } = useLang();
  const loc = lang === "pt" ? "pt-BR" : "en-US";
  const rows = perfilEleitorado.biometria.faixas.filter((f) => ["70-74", "80-84", "90-94", "95-99", "100+"].includes(f.faixa));
  return (
    <div className="w-full max-w-[420px] space-y-2.5">
      {rows.map((r, i) => {
        const cent = r.faixa === "100+";
        return (
          <div key={r.faixa} className="flex items-center gap-2">
            <span className="w-14 shrink-0 text-right font-mono text-xs text-fg-2">{r.faixa}</span>
            <div className="relative h-5 flex-1 overflow-hidden rounded bg-bg-sunk">
              <div className="absolute inset-y-0 left-0 rounded bg-slate/40" style={{ width: `${r.r2022}%` }} />
              <motion.div
                className={cn("relative h-full rounded", cent ? "bg-amber" : "bg-teal")}
                initial={{ width: `${r.r2022}%` }} animate={{ width: `${r.r2026}%` }} transition={{ duration: 0.9, delay: 0.3 + i * 0.1, ease }}
              />
            </div>
            <span className={cn("w-12 shrink-0 font-mono text-xs tabular", cent ? "text-amber" : "text-fg-3")}>{r.r2026.toLocaleString(loc)}%</span>
          </div>
        );
      })}
      <p className="pt-1 text-center font-mono text-[0.65rem] text-fg-3">{lang === "pt" ? "cobertura biométrica 2022 → 2026" : "biometric coverage 2022 → 2026"}</p>
    </div>
  );
}

/* ---------- 5d. A lei: "determinará" riscado, "poderá" no lugar ---------- */
function LeiTroca() {
  const { lang } = useLang();
  const pt = lang === "pt";
  return (
    <div className="w-full max-w-[420px] space-y-3">
      <div className="rounded-2xl border border-teal/30 bg-teal-soft p-4">
        <p className="font-mono text-[0.62rem] uppercase tracking-widest text-teal">{pt ? "Lei 9.504/1997, art. 92" : "Law 9.504/1997, art. 92"}</p>
        <p className="display mt-1 text-3xl font-semibold text-teal">{pt ? "determinará" : "shall"}</p>
        <p className="mt-1 text-xs text-fg-2">{pt ? "quando o eleitorado passa de 65% da população" : "when the electorate exceeds 65% of the population"}</p>
      </div>
      <div className="rounded-2xl border border-rose/30 bg-rose-soft p-4">
        <p className="font-mono text-[0.62rem] uppercase tracking-widest text-rose">{pt ? "Res. TSE 23.659/2021, art. 105" : "TSE Res. 23.659/2021, art. 105"}</p>
        <div className="relative mt-1 inline-block">
          <span className="display text-xl font-semibold text-fg-3">{pt ? "determinará" : "shall"}</span>
          <motion.span className="absolute left-0 top-1/2 h-[3px] w-full origin-left rounded-full bg-rose"
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 0.45, ease }} />
        </div>
        <motion.p className="display text-3xl font-semibold text-rose" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.45 }}>
          {pt ? "poderá" : "may"}
        </motion.p>
        <motion.p className="mt-1 text-xs text-fg-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
          {pt ? "“observada a conveniência e a disponibilidade de recursos” — e só acima de 80%" : "“subject to convenience and available resources” — and only above 80%"}
        </motion.p>
      </div>
      <motion.div className="flex flex-wrap gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
        <span className="rounded-full border border-rose/40 bg-bg px-3 py-1 font-mono text-[0.65rem] text-rose">2005 · {pt ? "“não realizar”" : "“not to carry out”"}</span>
        <span className="rounded-full border border-rose/40 bg-bg px-3 py-1 font-mono text-[0.65rem] text-rose">2024 · {pt ? "“não há previsão orçamentária”" : "“no budget provision”"}</span>
      </motion.div>
    </div>
  );
}

/* ---------- 6. Inversão por idade ---------- */
const ELDER = new Set(["70-74", "75-79", "80-84", "85-89", "90-94", "95-99", "100+"]);
function AgeInversion() {
  const show = ["40-44", "50-54", "60-64", "65-69", "70-74", "75-79", "80-84", "85-89", "90-94", "95-99", "100+"];
  const { lang } = useLang();
  const rows = show.map((l) => deltaPorFaixa2026.find((d) => d.faixa_label === l)!).filter(Boolean);
  const max = 62;
  const h = 150;
  return (
    <div>
      <svg viewBox="0 0 330 185" className="w-full max-w-[460px]">
        <line x1={0} y1={h} x2={330} y2={h} stroke="var(--line-strong)" strokeWidth="1" />
        {rows.map((d, i) => {
          const bw = 24;
          const x = 8 + i * 29;
          const bh = Math.max(2, (d.delta_pct / max) * h);
          const elder = ELDER.has(d.faixa_label);
          return (
            <g key={d.faixa_label}>
              <motion.rect
                x={x} width={bw} rx={3} fill={elder ? "var(--amber)" : "var(--teal)"}
                initial={{ height: 0, y: h }} animate={{ height: bh, y: h - bh }} transition={{ duration: 0.7, delay: i * 0.05, ease }}
              />
              <text x={x + bw / 2} y={h + 12} textAnchor="middle" fontSize="7.5" fill="var(--fg-3)" className="font-mono">{d.faixa_label}</text>
              {elder && <text x={x + bw / 2} y={h - bh - 4} textAnchor="middle" fontSize="8" fill="var(--amber)" className="font-mono tabular">{Math.round(d.delta_pct)}%</text>}
            </g>
          );
        })}
      </svg>
      <Caption>
        <span className="text-teal">{lang === "pt" ? "2026 · 21–69: +1,5%" : "2026 · ages 21–69: +1.5%"}</span> · <span className="text-amber">{lang === "pt" ? "70+: +14,8%" : "70+: +14.8%"}</span>
      </Caption>
    </div>
  );
}

/* ---------- 7. Histórico ---------- */
function History() {
  const { fmt } = useFmt();
  const max = Math.max(...historicoInversao.map((h) => h.excesso));
  return (
    <div className="flex items-end justify-center gap-3 sm:gap-6">
      {historicoInversao.map((hh, i) => {
        const bh = Math.max(14, (hh.excesso / max) * 150);
        return (
          <div key={hh.ano} className="flex flex-col items-center gap-2">
            <span className="font-mono text-xs tabular text-fg-2">{fmt(hh.excesso)}</span>
            <motion.div
              className={cn("w-12 rounded-t-lg sm:w-16", hh.ano === "2026" ? "bg-amber" : "bg-slate")}
              initial={{ height: 0 }} animate={{ height: bh }} transition={{ duration: 0.8, delay: i * 0.12, ease }}
              style={{ height: bh }}
            />
            <span className="font-mono text-sm font-semibold text-fg">{hh.ano}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- 8. Capacidade: grade 100, 43 cinza ---------- */
function CapacityGrid() {
  const cells = Array.from({ length: 100 });
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="grid grid-cols-10 gap-1">
        {cells.map((_, i) => {
          const limited = i < 43;
          return (
            <motion.span
              key={i}
              className={cn("h-3.5 w-3.5 rounded-sm", limited ? "bg-rose" : "bg-teal/40")}
              initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.006, duration: 0.3 }}
            />
          );
        })}
      </div>
      <p className="font-mono text-[0.68rem] text-rose">43 de 100 não saem sozinhos (75+)</p>
    </div>
  );
}

/* ---------- 9. Funil limpeza ---------- */
function Funnel() {
  const { fmt } = useFmt();
  return (
    <div>
      <svg viewBox="0 0 260 200" className="w-full max-w-[340px]">
        <motion.path d="M40 30 H220 L150 100 V150 H110 V100 Z" fill="var(--bg-elev)" stroke="var(--line-strong)" strokeWidth="2"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} />
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.circle key={i} cx={60 + i * 15} cy={20} r={4} fill="var(--fg-3)"
            initial={{ cy: 10, opacity: 0 }} animate={{ cy: 40, opacity: 1 }} transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }} />
        ))}
        {/* 6 cancelados saem (teal) */}
        <motion.g initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1, duration: 0.5 }}>
          <text x={46} y={176} fontSize="10" fill="var(--teal)" className="font-mono">✓ 56% cancelados</text>
        </motion.g>
        {/* 4 acumulam (amber) */}
        <motion.rect x={120} y={158} width={24} height={30} rx={3} fill="var(--amber)"
          initial={{ height: 0, y: 188 }} animate={{ height: 30, y: 158 }} transition={{ delay: 1.1, duration: 0.6 }} />
        <text x={132} y={200} textAnchor="middle" fontSize="8" fill="var(--amber)" className="font-mono">44%</text>
      </svg>
      <Caption>+{fmt(629203)} títulos de mortos por ano</Caption>
    </div>
  );
}

/* ---------- 9b. Quantos mortos aptos ---------- */
function DeadCount({ active }: VisualProps) {
  const { fmt } = useFmt();
  const { lang } = useLang();
  // 1.491.608 adultos (95% com título ≈ 1.417.028) mortes -> 787.825 cancelados -> 629.203 restam
  const rows = [
    { v: 1_491_608, w: 100, fill: "var(--slate)", lbl: lang === "pt" ? "adultos mortos (DATASUS, exato)" : "adult deaths (DATASUS, exact)" },
    { v: 1_417_028, w: 95, fill: "var(--slate)", lbl: lang === "pt" ? "com título de eleitor (~95%)" : "registered to vote (~95%)" },
    { v: 787_825, w: 53, fill: "var(--teal)", lbl: lang === "pt" ? "cancelados" : "cancelled" },
    { v: 629_203, w: 42, fill: "var(--rose)", lbl: lang === "pt" ? "mortos ainda aptos" : "dead still eligible" },
  ];
  return (
    <div className="w-full max-w-[420px]">
      <div className="flex flex-col gap-2.5">
        {rows.map((r, i) => (
          <motion.div
            key={i}
            className="mx-auto w-full"
            style={{ maxWidth: `${30 + r.w * 0.7}%` }}
            initial={{ opacity: 0, y: 12 }}
            animate={active ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.4, duration: 0.6, ease }}
          >
            <div
              className="rounded-xl border px-3 py-2.5 text-center"
              style={{ background: i === rows.length - 1 ? "var(--rose-soft)" : "var(--bg-elev)", borderColor: i === rows.length - 1 ? "var(--rose)" : "var(--line-strong)" }}
            >
              <div className="font-mono text-base font-semibold tabular sm:text-xl" style={{ color: r.fill }}>
                {i === 2 ? "−" : ""}{fmt(r.v)}
              </div>
              <div className="font-mono text-[0.6rem] uppercase tracking-wider text-fg-3">{r.lbl}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="mt-4 rounded-xl border border-rose/40 bg-rose-soft px-4 py-3 text-center"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={active ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 1.4, duration: 0.5, ease }}
      >
        <div className="font-mono text-[0.6rem] uppercase tracking-widest text-fg-3">
          {lang === "pt" ? "no ciclo 2022–2026" : "across the 2022–2026 cycle"}
        </div>
        <div className="display tabular text-[clamp(1.8rem,7vw,2.8rem)] font-semibold text-rose">≈ {fmt(2_517_000)}</div>
      </motion.div>
    </div>
  );
}

/* ---------- 10. Ônibus Davinópolis ---------- */
function Bus() {
  return (
    <div>
      <svg viewBox="0 0 300 160" className="w-full max-w-[400px]">
        <motion.rect x={20} y={40} width={210} height={74} rx="12" fill="var(--bg-elev)" stroke="var(--line-strong)" strokeWidth="2"
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} />
        <circle cx={70} cy={120} r={13} fill="var(--bg-sunk)" stroke="var(--fg-3)" strokeWidth="2" />
        <circle cx={185} cy={120} r={13} fill="var(--bg-sunk)" stroke="var(--fg-3)" strokeWidth="2" />
        {/* 40 seats (4x10) filled */}
        <g>
          {Array.from({ length: 40 }).map((_, i) => {
            const r = Math.floor(i / 10), c = i % 10;
            return <motion.circle key={i} cx={34 + c * 19} cy={54 + r * 15} r={4.5} fill="var(--teal)"
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + i * 0.01, ...spring }} />;
          })}
        </g>
        {/* 24 overflow outside (standing) */}
        {Array.from({ length: 24 }).map((_, i) => (
          <motion.circle key={i} cx={246 + (i % 4) * 12} cy={54 + Math.floor(i / 4) * 15} r={4.5} fill="var(--rose)"
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.8 + i * 0.02, ...spring }} />
        ))}
      </svg>
      <Caption><span className="text-teal">40 lugares</span> · <span className="text-fg-2">64 votaram</span> · <span className="text-rose">88 títulos</span></Caption>
    </div>
  );
}

/* ---------- 11. Transição ---------- */
function Transicao() {
  return (
    <svg viewBox="0 0 320 140" className="w-full max-w-[420px]">
      <motion.g initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
        <rect x={20} y={40} width="90" height="60" rx="8" fill="var(--amber-soft)" stroke="var(--amber)" strokeWidth="1.5" />
        <Vote x={50} y={56} width={28} height={28} color="var(--amber)" />
        <text x={65} y={94} textAnchor="middle" fontSize="9" fill="var(--fg-2)" className="font-mono">cadastro</text>
      </motion.g>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
        <ArrowRight x={140} y={56} width={28} height={28} color="var(--fg-3)" />
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.7 }}>
        <rect x={210} y={40} width="90" height="60" rx="8" fill="var(--bg-elev)" stroke="var(--line-strong)" strokeWidth="1.5" />
        <text x={255} y={78} textAnchor="middle" fontSize="22" fill="var(--teal)" className="font-mono">{"{ }"}</text>
        <text x={255} y={94} textAnchor="middle" fontSize="9" fill="var(--fg-2)" className="font-mono">kit de verificação</text>
      </motion.g>
    </svg>
  );
}

/* ---------- 12. Densidade de gaps ---------- */
function GapsDensity() {
  const lines = Array.from({ length: 63 });
  return (
    <div className="w-full max-w-[420px]">
      <div className="grid grid-cols-9 gap-1 rounded-xl border border-line bg-bg-elev p-3">
        {lines.map((_, i) => (
          <motion.span key={i} className="h-3 rounded-sm bg-rose"
            initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: i * 0.01, duration: 0.3 }} />
        ))}
      </div>
      <Caption>63 falhas · 1 a cada 45 linhas</Caption>
    </div>
  );
}

/* ---------- 13. 63 moedas ---------- */
function Coins() {
  const { lang } = useLang();
  const coins = Array.from({ length: 63 });
  return (
    <div className="w-full max-w-[380px]">
      <div className="grid grid-cols-9 gap-1.5">
        {coins.map((_, i) => (
          <motion.div
            key={i}
            className="flex aspect-square items-center justify-center rounded-full border border-amber/50 bg-amber-soft"
            initial={{ rotateY: 0, scale: 0 }}
            animate={{ rotateY: [0, 540, 720], scale: 1 }}
            transition={{ delay: 0.2 + i * 0.03, duration: 0.9, ease }}
          >
            <span className="text-[0.6rem] font-bold text-amber">C</span>
          </motion.div>
        ))}
      </div>
      <Caption>{lang === "pt" ? "63 moedas, o mesmo lado · 1 em 9,2 quintilhões" : "63 coins, the same side · 1 in 9.2 quintillion"}</Caption>
    </div>
  );
}

/* ---------- 14. Banco e extrato ---------- */
function Bank() {
  const { lang } = useLang();
  const steps = lang === "pt"
    ? ["dinheiro", "caixa fechada", "extrato", "confere ✓"]
    : ["money", "closed box", "statement", "checks ✓"];
  return (
    <div className="w-full max-w-[440px] space-y-4">
      <div className="flex items-center justify-between gap-1">
        {steps.map((s, i) => (
          <div key={i} className="flex items-center gap-1">
            <motion.div
              className={cn("flex h-14 w-14 items-center justify-center rounded-lg border text-center text-[0.6rem] leading-tight",
                i === 1 ? "border-fg-3 bg-bg-sunk text-fg-3" : i === 3 ? "border-teal bg-teal-soft text-teal" : "border-line bg-bg-elev text-fg-2")}
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.2, ...spring }}
            >{s}</motion.div>
            {i < 3 && <ArrowRight className="h-3 w-3 shrink-0 text-fg-3" />}
          </div>
        ))}
      </div>
      <motion.div
        className="flex items-center gap-3 rounded-lg border border-rose/40 bg-rose-soft p-3"
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.5 }}
      >
        <span className="font-mono text-xs text-rose">⚠</span>
        <p className="text-xs text-fg-2">{lang === "pt" ? "Caixa adulterada → o extrato ainda bate. A calculadora não vê dentro da caixa." : "Tampered box → the statement still matches. The calculator cannot see inside the box."}</p>
      </motion.div>
    </div>
  );
}

/* ---------- 15. O que os dados provam ---------- */
function Limits() {
  const { lang } = useLang();
  const proven = lang === "pt"
    ? ["Cadastro: centenas de milhares de títulos de quem não pode estar vivo", "Baixa por óbito: pouco mais de 1 para cada 2 mortes", "Material de conferência: 63 falhas, 8 críticas"]
    : ["Registry: hundreds of thousands of registrations of people who cannot be alive", "Death removals: barely more than 1 for every 2 deaths", "Checking material: 63 flaws, 8 critical"];
  const pending = lang === "pt"
    ? "Algum título de morto registrou voto? Só o cruzamento do governo responde"
    : "Did any dead person's registration record a vote? Only the government's cross-check can tell";
  return (
    <div className="w-full max-w-[360px] space-y-3">
      {proven.map((it, i) => (
        <motion.div key={i} className="flex items-center gap-3 rounded-lg border border-teal/30 bg-teal-soft px-4 py-3"
          initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15, duration: 0.5 }}>
          <span className="text-teal font-semibold">&#10003;</span>
          <span className="text-sm text-fg">{it}</span>
        </motion.div>
      ))}
      <motion.div className="flex items-center gap-3 rounded-lg border border-amber/30 bg-amber-soft px-4 py-3"
        initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45, duration: 0.5 }}>
        <span className="text-amber font-semibold">!</span>
        <span className="text-sm font-medium text-fg">{pending}</span>
      </motion.div>
    </div>
  );
}

/* ---------- 16. Fecho (CTAs) ---------- */
function Fecho() {
  const { lang, dict } = useLang();
  const c = dict.slides.cta;
  return (
    <div className="flex w-full max-w-[360px] flex-col gap-3">
      <Link href={href(lang, "/dashboard/")} className="flex items-center justify-between rounded-xl bg-amber px-5 py-3.5 text-sm font-semibold text-[#0a0c10] transition hover:opacity-90">
        <span className="inline-flex items-center gap-2"><Landmark className="h-4 w-4" /> {c.dashboard}</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
      <Link href={href(lang, "/dados/")} className="flex items-center justify-between rounded-xl border border-line bg-bg-elev px-5 py-3.5 text-sm font-semibold text-fg transition hover:border-line-strong">
        <span className="inline-flex items-center gap-2"><ScrollText className="h-4 w-4" /> {c.dados}</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

/* ---------- 4b. Sorteio: de cada 100 nomes, no máximo 42 podem estar vivos ---------- */
function Sorteio() {
  const { dict } = useLang();
  const c = dict.home.chance.vivos;
  return (
    <div className="w-full max-w-[340px]">
      <Grade100 n={chance.vivosEm100} label={c.title} className="mx-auto max-w-[15rem]" />
      <Legenda className="mt-4" itens={[{ cor: "bg-teal", texto: c.on }, { cor: "bg-amber", texto: c.off }]} />
      <BilhetesMega n={chance.megaSeguidas} label={c.mega} className="mt-4" />
    </div>
  );
}

/* ---------- 5e. Rastro: sem digital, sem benefício, fora do Censo ---------- */
function Rastro() {
  const { lang } = useLang();
  const pt = lang === "pt";
  const itens = [
    { n: 100 - chance.comDigitalEm100, t: pt ? "sem digital" : "no fingerprint" },
    { n: chance.semBeneficioEm100, t: pt ? "sem benefício do INSS" : "no INSS benefit" },
    { n: chance.foraDoCensoEm100, t: pt ? "fora do Censo" : "missing from the Census" },
  ];
  return (
    <div className="w-full max-w-[440px]">
      <div className="grid grid-cols-3 gap-3">
        {itens.map((it) => (
          <div key={it.t} className="rounded-xl border border-line bg-bg-elev p-3">
            <Grade100 n={100 - it.n} label={`${it.n} ${it.t}`} className="gap-[3px]" />
            <p className="display mt-2 text-center text-2xl font-semibold text-amber">{it.n}</p>
            <p className="text-center font-mono text-[0.6rem] uppercase leading-tight tracking-wider text-fg-3">{it.t}</p>
          </div>
        ))}
      </div>
      <Caption>{pt ? "de cada 100 nomes de centenários na lista do TSE" : "of every 100 centenarian names on the TSE's list"}</Caption>
    </div>
  );
}

/* ---------- 5g. Por que a digital importa: lei, prova de vida e presenças sem digital ---------- */
function DigitalLei() {
  const { dict } = useLang();
  const itens = dict.home.chance.importa.itens;
  const icones = [Fingerprint, HeartPulse, CircleHelp];
  const tons = ["border-teal/30 bg-teal-soft text-teal", "border-amber/30 bg-amber-soft text-amber", "border-rose/30 bg-rose-soft text-rose"];
  return (
    <div className="w-full max-w-[420px] space-y-3">
      {itens.map((it, i) => {
        const Icone = icones[i];
        return (
          <motion.div key={it.t} className={cn("flex items-center gap-3 rounded-2xl border p-4", tons[i])}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: i * 0.35, ease }}>
            <Icone className="h-6 w-6 shrink-0" aria-hidden />
            <p className="display text-lg font-semibold leading-snug">{it.t}</p>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ---------- 5f. Lupa: os centenários e os números maiores acima dos 70 ---------- */
function Lupa() {
  const { lang } = useLang();
  const { fmt } = useFmt();
  const pt = lang === "pt";
  const rows = [
    { v: centenarios.tse2026Aptos100, l: pt ? "centenários na lista (2026)" : "centenarians on the list (2026)", lupa: true },
    { v: comparacoes.fantasmas90.numero, l: pt ? "títulos de 90+ além dos vivos (2022)" : "registrations aged 90+ beyond the living (2022)", lupa: false },
    { v: limpeza.gapAnual, l: pt ? "mortes de eleitores sem baixa num ano (2022)" : "voter deaths without removal in one year (2022)", lupa: false },
    { v: saltoResumo["2026"].delta70_abs, l: pt ? "eleitores de 70+ a mais no 2º turno (2026)" : "more voters aged 70+ in the runoff (2026)", lupa: false },
  ];
  const max = Math.max(...rows.map((r) => r.v));
  return (
    <div className="w-full max-w-[440px] space-y-3.5">
      {rows.map((r, i) => (
        <div key={i}>
          <div className="flex items-baseline justify-between gap-3">
            <span className="flex items-center gap-1.5 text-xs text-fg-2">
              {r.lupa && <Search className="h-3.5 w-3.5 shrink-0 text-teal" aria-hidden />}
              {r.l}
            </span>
            <span className={cn("shrink-0 font-mono text-sm font-semibold tabular", r.lupa ? "text-teal" : "text-amber")}>{fmt(r.v)}</span>
          </div>
          <div className="mt-1 h-4 overflow-hidden rounded bg-bg-sunk">
            <motion.div
              className={cn("h-full rounded", r.lupa ? "bg-teal" : "bg-amber")}
              initial={{ width: 0 }} animate={{ width: `${(r.v / max) * 100}%` }} transition={{ duration: 0.8, delay: i * 0.12, ease }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- 14b. Alemanha × Brasil: quem consegue conferir ---------- */
function Alemanha() {
  const { lang } = useLang();
  const pt = lang === "pt";
  return (
    <div className="w-full max-w-[420px] space-y-3">
      <motion.div className="rounded-2xl border border-teal/30 bg-teal-soft p-4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
        <p className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-widest text-teal">
          <UserCheck className="h-3.5 w-3.5" aria-hidden />
          {pt ? "Alemanha · Tribunal Constitucional · 2009" : "Germany · Constitutional Court · 2009"}
        </p>
        <p className="display mt-1.5 text-2xl font-semibold text-teal">{pt ? "o cidadão confere" : "the citizen checks"}</p>
        <p className="mt-1 text-xs leading-relaxed text-fg-2">{pt ? "“de forma confiável e sem conhecimento técnico especial”" : "“reliably and without special expert knowledge”"}</p>
      </motion.div>
      <motion.div className="rounded-2xl border border-rose/30 bg-rose-soft p-4" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5, ease }}>
        <p className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-widest text-rose">
          <Lock className="h-3.5 w-3.5" aria-hidden />
          {pt ? "Brasil · hoje" : "Brazil · today"}
        </p>
        <p className="display mt-1.5 text-2xl font-semibold text-rose">{pt ? "nem especialistas conferem por conta própria" : "not even specialists can check on their own"}</p>
        <p className="mt-1 text-xs leading-relaxed text-fg-2">{pt ? "o código-fonte só é mostrado dentro do TSE, a fiscais credenciados" : "the source code is shown only inside the TSE, to accredited inspectors"}</p>
      </motion.div>
    </div>
  );
}

export const visuals: Record<string, (p: VisualProps) => React.ReactNode> = {
  capa: Capa,
  pergunta: Pergunta,
  "centenarios-choque": Centenarios,
  "centenarios-razao": RoomRatio,
  sorteio: Sorteio,
  "centenarios-mundo": CountryBars,
  lei: LeiTroca,
  "quem-paga": PayrollBars,
  biometria: BioBars,
  rastro: Rastro,
  "digital-lei": DigitalLei,
  lupa: Lupa,
  inversao: AgeInversion,
  historico: History,
  capacidade: CapacityGrid,
  limpeza: Funnel,
  "quantos-mortos": DeadCount,
  municipios: Bus,
  transicao: Transicao,
  gaps: GapsDensity,
  moedas: Coins,
  banco: Bank,
  alemanha: Alemanha,
  naoprovamos: Limits,
  fecho: Fecho,
};
