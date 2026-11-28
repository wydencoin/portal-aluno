// Regras de exibição do domínio usadas por várias telas.
import { textoExtrato } from "../conteudo/textosRegras";
import type { Beneficio, MovimentoExtrato } from "../types/dominio";

/** Estoque de um benefício: texto, % restante e se está esgotado ou acabando (≤ 25%). */
export function situacaoEstoque(b: Beneficio) {
  if (b.quantidadeTotal === null || b.quantidadeRestante === null) return { texto: "Sem limite de estoque", pct: 100, esgotado: false, poucas: false };
  const pct = b.quantidadeTotal ? (b.quantidadeRestante / b.quantidadeTotal) * 100 : 0;
  return {
    texto: b.quantidadeRestante === 0 ? "Esgotado" : `${b.quantidadeRestante} de ${b.quantidadeTotal} restantes`,
    pct,
    esgotado: b.quantidadeRestante === 0,
    poucas: b.quantidadeRestante > 0 && pct <= 25,
  };
}

/** Frase do extrato em linguagem de aluno. */
export function textoMovimento(m: MovimentoExtrato) {
  if (m.tipo === "resgate") return `Resgate: ${m.beneficioNome ?? "benefício"}`;
  return (m.regra && textoExtrato[m.regra]) || m.regra || "Crédito";
}

