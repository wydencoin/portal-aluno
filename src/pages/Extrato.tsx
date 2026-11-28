import { useState } from "react";
import { Cartao, Carregando, ErroCarga, Estatistica, Pilulas, CabecalhoPagina } from "../components/ui";
import { ItemExtrato } from "../components/dominio/ItemExtrato";
import { useSaldo } from "../contexts/saldo";
import { useCarregar } from "../hooks/useCarregar";
import { formatarWc } from "../lib/formatar";
import { obterExtrato } from "../services/aluno";
import { gradeMin } from "../lib/estilo";

type Filtro = "tudo" | "ganhos" | "resgates";
const nomeMes = new Intl.DateTimeFormat("pt-BR", { month: "long" }).format(new Date());

/** Emissões com o motivo em linguagem de aluno e resgates. */
export default function Extrato() {
  const { saldo } = useSaldo();
  const { dados, carregando, erro, recarregar } = useCarregar(obterExtrato);
  const [filtro, setFiltro] = useState<Filtro>("tudo");

  const agora = new Date();
  const doMes = dados?.filter((m) => {
    const d = new Date(m.data);
    return d.getMonth() === agora.getMonth() && d.getFullYear() === agora.getFullYear();
  });
  const ganhosMes = doMes?.filter((m) => m.valor > 0).reduce((s, m) => s + m.valor, 0);
  const resgatesMes = doMes?.filter((m) => m.valor < 0).reduce((s, m) => s + m.valor, 0);
  const lista = dados?.filter((m) => filtro === "tudo" || (filtro === "ganhos" ? m.valor > 0 : m.valor < 0));

  return (
    <>
      <CabecalhoPagina titulo="Extrato" descricao="Cada moeda que entra mostra o motivo. Cada resgate mostra o benefício. Tudo fica registrado na blockchain." />
      <div className="grade" style={gradeMin(200)}>
        <Estatistica rotulo="Disponível" valor={saldo ? formatarWc(saldo.disponivel) : "…"} />
        <Estatistica rotulo="Reservado" valor={saldo ? formatarWc(saldo.reservado) : "…"} />
        <Estatistica rotulo={`Ganho em ${nomeMes}`} valor={ganhosMes === undefined ? "…" : formatarWc(ganhosMes, true)} corValor="var(--cor-sucesso)" />
        <Estatistica rotulo={`Resgatado em ${nomeMes}`} valor={resgatesMes === undefined ? "…" : formatarWc(resgatesMes)} corValor="var(--cor-erro)" />
      </div>
      <Cartao semEspaco>
        <div className="cartao__topo">
          <h2>Movimentações</h2>
          <Pilulas rotulo="Filtrar movimentações" valor={filtro} aoMudar={setFiltro}
            opcoes={[{ valor: "tudo", texto: "Tudo" }, { valor: "ganhos", texto: "Ganhos" }, { valor: "resgates", texto: "Resgates" }]} />
        </div>
        {carregando && <div className="cartao__rodape"><Carregando /></div>}
        {erro && <div className="cartao__rodape"><ErroCarga erro={erro} tentarDeNovo={recarregar} /></div>}
        <div aria-live="polite">
          {lista?.map((m) => <ItemExtrato key={m.id} movimento={m} />)}
        </div>
        {lista?.length === 0 && <p className="estado">Nenhuma movimentação neste filtro.</p>}
      </Cartao>
    </>
  );
}
