import { Link } from "react-router-dom";
import { BarraProgresso, Cartao, Icone, Selo, ValorWc } from "../ui";
import { formatarWc } from "../../lib/formatar";
import { caminhos } from "../../routes/caminhos";
import type { Beneficio } from "../../types/dominio";
import { situacaoEstoque } from "../../lib/dominio";
import "./dominio.css";

/** Benefício no catálogo, com o botão de resgate no estado certo. */
export function CartaoBeneficio({ beneficio: b, saldo }: { beneficio: Beneficio; saldo: number | null }) {
  const est = situacaoEstoque(b);
  const falta = saldo !== null ? b.precoWc - saldo : 0;
  return (
    <Cartao como="article" className="beneficio">
      <div className="beneficio__imagem" aria-hidden="true"><Icone nome="presente" tamanho={40} /></div>
      <div className="linha linha--entre linha--topo">
        <div className="pilha pilha--sm" style={{ gap: 4 }}>
          <h2 className="beneficio__nome">{b.nome}</h2>
          <span className="texto-xs texto-suave">Parceiro: {b.parceiro}</span>
        </div>
        {est.poucas && <Selo tom="alerta">Últimas unidades</Selo>}
        {est.esgotado && <Selo tom="erro">Esgotado</Selo>}
      </div>
      <div><ValorWc valor={b.precoWc} grande /></div>
      <div className="pilha pilha--sm">
        <span className="texto-xs texto-suave">{est.texto}</span>
        <BarraProgresso porcentagem={est.pct} tom={est.esgotado ? "erro" : est.poucas ? "alerta" : undefined} />
      </div>
      <div className="beneficio__detalhes">
        <span><Icone nome="relogio" tamanho={15} />Use em até {b.validadeDias} dias</span>
        {b.limitePorAlunoMes && <span><Icone nome="pessoas" tamanho={15} />{b.limitePorAlunoMes === 1 ? "1 por mês" : `Até ${b.limitePorAlunoMes} por mês`}</span>}
      </div>
      <div className="beneficio__acao">
        {est.esgotado ? (
          <button type="button" className="botao botao--bloco" disabled>Esgotado</button>
        ) : falta > 0 ? (
          <button type="button" className="botao botao--bloco" disabled>Faltam {formatarWc(falta)}</button>
        ) : (
          <Link to={caminhos.resgatar(b.id)} className="botao botao--primario botao--bloco" aria-label={`Resgatar ${b.nome}`}>Resgatar</Link>
        )}
      </div>
    </Cartao>
  );
}
