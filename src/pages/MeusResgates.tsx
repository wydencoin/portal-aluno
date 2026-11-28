import { useState } from "react";
import { Abas, Aviso, CabecalhoPagina, Cartao, Carregando, ErroCarga, Selo, type TomSelo } from "../components/ui";
import { Voucher } from "../components/dominio/Voucher";
import { useSaldo } from "../contexts/saldo";
import { useCarregar } from "../hooks/useCarregar";
import { formatarData, formatarWc } from "../lib/formatar";
import { cancelarResgate, listarMeusResgates } from "../services/aluno";
import type { Resgate, StatusResgate } from "../types/dominio";

type Aba = "ativos" | "usados" | "encerrados";
const statusPorAba: Record<Aba, StatusResgate[]> = { ativos: ["RESGATADO"], usados: ["UTILIZADO"], encerrados: ["CANCELADO", "EXPIRADO"] };
const selo: Record<StatusResgate, { texto: string; tom: TomSelo }> = {
  RESGATADO: { texto: "Ativo", tom: "sucesso" },
  UTILIZADO: { texto: "Utilizado", tom: "info" },
  CANCELADO: { texto: "Cancelado", tom: "neutro" },
  EXPIRADO: { texto: "Expirado", tom: "alerta" },
};

function LinhaHistorico({ r }: { r: Resgate }) {
  const quando = r.status === "UTILIZADO" ? `usado em ${formatarData(r.atualizadoEm)}` : r.status === "CANCELADO" ? `cancelado em ${formatarData(r.atualizadoEm)}` : `expirou em ${formatarData(r.expiraEm)}`;
  const obs = r.status === "UTILIZADO" ? `Confirmado por ${r.confirmadoPor ?? "—"}` : `${formatarWc(r.valorWc)} devolvidos ao saldo`;
  return (
    <div className="linha linha--entre" style={{ padding: "14px 20px", borderTop: "1px solid var(--cor-linha)" }}>
      <div className="pilha" style={{ gap: 2, flex: "1 1 260px" }}>
        <b>{r.beneficioNome}</b>
        <span className="texto-xs texto-suave">{r.codigoVoucher} · {quando}</span>
        <span className="texto-xs texto-suave">{obs}</span>
      </div>
      <Selo tom={selo[r.status].tom}>{selo[r.status].texto}</Selo>
    </div>
  );
}

/** Vouchers com código/QR, status e cancelamento. */
export default function MeusResgates() {
  const { recarregarSaldo } = useSaldo();
  const { dados, carregando, erro, recarregar } = useCarregar(listarMeusResgates);
  const [aba, setAba] = useState<Aba>("ativos");
  const [erroCancelar, setErroCancelar] = useState<string | null>(null);

  const conta = (a: Aba) => dados?.filter((r) => statusPorAba[a].includes(r.status)).length ?? 0;
  const lista = dados?.filter((r) => statusPorAba[aba].includes(r.status)) ?? [];

  async function cancelar(id: number) {
    setErroCancelar(null);
    try {
      await cancelarResgate(id);
      recarregar();
      recarregarSaldo();
    } catch (e) {
      setErroCancelar((e as Error).message);
    }
  }

  return (
    <>
      <CabecalhoPagina titulo="Meus resgates" descricao="Mostre o código ou o QR code para quem confirma o benefício." />
      <Abas rotulo="Situação dos vouchers" idPainel="painel-resgates" valor={aba} aoMudar={setAba}
        abas={[
          { valor: "ativos", texto: `Ativos (${conta("ativos")})` },
          { valor: "usados", texto: `Usados (${conta("usados")})` },
          { valor: "encerrados", texto: `Cancelados e expirados (${conta("encerrados")})` },
        ]} />
      <div id="painel-resgates" role="tabpanel" className="pilha">
        {carregando && <Carregando />}
        {erro && <ErroCarga erro={erro} tentarDeNovo={recarregar} />}
        {erroCancelar && <Aviso tom="erro">{erroCancelar}</Aviso>}
        {aba === "ativos" && dados && (
          <>
            {lista.map((r) => <Voucher key={r.id} resgate={r} aoCancelar={cancelar} />)}
            {lista.length === 0 && <p className="estado">Nenhum voucher ativo. Que tal dar uma olhada no catálogo?</p>}
            <Aviso>Enquanto um voucher estiver ativo, as moedas ficam reservadas. Se você cancelar ou ele expirar, elas voltam para o seu saldo.</Aviso>
          </>
        )}
        {aba !== "ativos" && dados && (
          <Cartao semEspaco>
            {lista.map((r) => <LinhaHistorico key={r.id} r={r} />)}
            {lista.length === 0 && <p className="estado">Nada por aqui ainda.</p>}
          </Cartao>
        )}
      </div>
    </>
  );
}
