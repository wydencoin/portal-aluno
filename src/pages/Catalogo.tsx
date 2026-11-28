import { useMemo, useState } from "react";
import { CabecalhoPagina, Carregando, ErroCarga, Icone, Pilulas } from "../components/ui";
import { CartaoBeneficio } from "../components/dominio/CartaoBeneficio";
import { useSaldo } from "../contexts/saldo";
import { useCarregar } from "../hooks/useCarregar";
import { gradeMin } from "../lib/estilo";
import { formatarWc } from "../lib/formatar";
import { listarBeneficios } from "../services/aluno";

/** Benefícios ativos com preço, validade e estoque. */
export default function Catalogo() {
  const { saldo } = useSaldo();
  const { dados, carregando, erro, recarregar } = useCarregar(listarBeneficios);
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("todos");

  const parceiros = useMemo(() => [...new Set((dados ?? []).map((b) => b.parceiro))].sort(), [dados]);
  const lista = (dados ?? []).filter((b) => {
    if (busca && !b.nome.toLowerCase().includes(busca.toLowerCase())) return false;
    if (filtro === "cabem") return saldo !== null && b.precoWc <= saldo.disponivel && b.quantidadeRestante !== 0;
    if (filtro !== "todos") return b.parceiro === filtro;
    return true;
  });

  return (
    <>
      <CabecalhoPagina titulo="Catálogo de benefícios"
        descricao={<>Você tem <b style={{ color: "var(--cor-tinta)" }}>{saldo ? formatarWc(saldo.disponivel) : "…"}</b> disponíveis.</>}
        acoes={
          <div className="entrada-busca" style={{ width: "min(340px, 100%)" }}>
            <label htmlFor="busca" className="sr-only">Buscar benefício</label>
            <Icone nome="busca" />
            <input id="busca" type="search" className="entrada" placeholder="Buscar benefício" value={busca} onChange={(e) => setBusca(e.target.value)} />
          </div>
        } />
      <Pilulas rotulo="Filtrar benefícios" valor={filtro} aoMudar={setFiltro}
        opcoes={[{ valor: "todos", texto: "Todos" }, { valor: "cabem", texto: "Cabem no meu saldo" }, ...parceiros.map((p) => ({ valor: p, texto: p }))]} />
      {carregando && <Carregando />}
      {erro && <ErroCarga erro={erro} tentarDeNovo={recarregar} />}
      <div className="grade" style={gradeMin(290)}>
        {lista.map((b) => <CartaoBeneficio key={b.id} beneficio={b} saldo={saldo?.disponivel ?? null} />)}
      </div>
      {dados && lista.length === 0 && <p className="estado">Nenhum benefício encontrado.</p>}
    </>
  );
}
