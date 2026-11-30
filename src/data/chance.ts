// A chance, em números que qualquer pessoa entende (pedido do autor, 29/11/2026).
// Sorteio: tirando k títulos de centenários ao acaso da lista do TSE, qual a chance de todos serem de pessoas vivas?
// Teto de vivos = Censo 2022 de 95 anos ou mais (202.992) − 78.590 mortes dessa geração registradas pelo DATASUS até
// dez/2024 = 124.402 (ADR-URNA-075, T2). Com o erro de 8,3% que o IBGE mediu no Censo: 142.775 (ADR-URNA-077, 12e).
// Conta exata, sem reposição, também em governo/urnas/resultados/didatica_probabilidade_2026-11-29/prob_sorteio.py.
import { numeros } from "./angulos";
import { centenarios, saltoResumo } from "./cadastro";
import { refs } from "./comparacoes";

const N = numeros.titulos100;
const LOG_MEGA = -Math.log10(refs.megaSena);

/** log10 da chance de k títulos sorteados (sem reposição) estarem todos entre os `vivos` possíveis. */
function log10TodosVivos(vivos: number, k: number) {
  let s = 0;
  for (let i = 0; i < k; i++) s += Math.log10((vivos - i) / (N - i));
  return s;
}
/** Quantas Mega-Senas seguidas (aposta simples) ainda são mais prováveis do que k sorteados estarem todos vivos. */
const megaSeguidas = (vivos: number, k: number) => Math.floor(log10TodosVivos(vivos, k) / LOG_MEGA);
/** Menor número de sorteados que já é mais raro do que ganhar na Mega-Sena uma vez. */
function nomesParaUmaMega(vivos: number) {
  let k = 1;
  while (log10TodosVivos(vivos, k) >= LOG_MEGA) k++;
  return k;
}

const SORTEADOS = 100;
const vivosComErroDoCenso = N - 155_202;

export const chance = {
  sorteados: SORTEADOS,
  vivosEm100: Math.ceil((numeros.vivosMax100 / N) * 100), // 42 — teto, arredondado para cima
  megaSeguidas: megaSeguidas(numeros.vivosMax100, SORTEADOS), // 4
  megaSeguidasComErroDoCenso: megaSeguidas(vivosComErroDoCenso, SORTEADOS), // 4
  megaSeguidasInss: megaSeguidas(numeros.inssBeneficios100, SORTEADOS), // 7
  megaSeguidasIbge: megaSeguidas(centenarios.censo2022, SORTEADOS), // 11
  nomesParaUmaMega: nomesParaUmaMega(numeros.vivosMax100), // 21
  comDigitalEm100: Math.round((1 - numeros.semBiometria100 / N) * 100), // 8
  semBeneficioEm100: Math.round((1 - numeros.inssBeneficios100 / N) * 100), // 76 — piso: benefício não é pessoa
  foraDoCensoEm100: Math.round((1 - centenarios.censo2022 / N) * 100), // 87
  // Do 1º para o 2º turno de 2026 (arquivo BRASIL): resto do eleitorado, 70 anos ou mais e centenários (27 UFs).
  turnos: {
    resto: saltoResumo["2026"].deltaLt70_pct, // 1,43
    idosos70: saltoResumo["2026"].delta70_pct, // 14,79
    centenarios: ((numeros.presentes2T - numeros.presentes1T) / numeros.presentes1T) * 100, // 55,0
  },
};

// Os textos (home e slides) escrevem estes números por extenso; se um dado de origem mudar, o build avisa.
const esperado = { vivosEm100: 42, megaSeguidas: 4, megaSeguidasComErroDoCenso: 4, megaSeguidasInss: 7, megaSeguidasIbge: 11, nomesParaUmaMega: 21, comDigitalEm100: 8, semBeneficioEm100: 76, foraDoCensoEm100: 87 };
for (const [k, v] of Object.entries(esperado)) {
  if (chance[k as keyof typeof esperado] !== v) throw new Error(`chance.${k} = ${chance[k as keyof typeof esperado]}, mas os textos dizem ${v}`);
}
