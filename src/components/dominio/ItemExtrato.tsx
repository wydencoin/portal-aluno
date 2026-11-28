import { Icone } from "../ui";
import { formatarData, formatarWc } from "../../lib/formatar";
import type { MovimentoExtrato } from "../../types/dominio";
import { textoMovimento } from "../../lib/dominio";
import "./dominio.css";

function encurtar(hash: string) {
  return `${hash.slice(0, 6)}…${hash.slice(-4)}`;
}

/** Uma linha do extrato. `compacto` é a versão da tela Início. */
export function ItemExtrato({ movimento: m, compacto = false }: { movimento: MovimentoExtrato; compacto?: boolean }) {
  const ganho = m.valor > 0;
  return (
    <div className={`movimento${compacto ? " movimento--compacto" : ""}`}>
      {compacto && (
        <span className={`icone-caixa icone-caixa--sm${ganho ? "" : " icone-caixa--erro"}`} aria-hidden="true">
          <Icone nome={ganho ? "estrela" : "ingresso"} />
        </span>
      )}
      <div className="movimento__texto">
        <span className="movimento__titulo">{textoMovimento(m)}</span>
        <span className="texto-xs texto-suave">{formatarData(m.data)}{compacto ? "" : ` · ${m.origem}`}</span>
        {!compacto && (
          <span className="movimento__registro">
            <Icone nome="corrente" tamanho={14} />
            {m.txHash ? `Registrado na blockchain · ${encurtar(m.txHash)}` : "Aguardando registro na blockchain"}
          </span>
        )}
      </div>
      <span className={`movimento__valor ${ganho ? "texto-sucesso" : "texto-erro"}`}>{formatarWc(m.valor, true)}</span>
    </div>
  );
}
