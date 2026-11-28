import { Link } from "react-router-dom";
import { Cartao, Carregando, ErroCarga, Icone, Moeda, ValorWc, type NomeIcone } from "../components/ui";
import { ItemExtrato } from "../components/dominio/ItemExtrato";
import { useSaldo } from "../contexts/saldo";
import { useCarregar } from "../hooks/useCarregar";
import { cicloAtual } from "../lib/ciclo";
import { formatarNumero, formatarWc } from "../lib/formatar";
import { caminhos } from "../routes/caminhos";
import { listarBeneficios, listarMeusResgates, obterExtrato, obterPerfil } from "../services/aluno";
import { gradeMin } from "../lib/estilo";
import "./paginas.css";

/** Saldo disponível e reservado, atalhos, últimas movimentações e o que dá para resgatar. */
export default function Inicio() {
  const { saldo } = useSaldo();
  const perfil = useCarregar(obterPerfil);
  const extrato = useCarregar(obterExtrato);
  const beneficios = useCarregar(listarBeneficios);
  const resgates = useCarregar(listarMeusResgates);
  const ciclo = cicloAtual();

  const ativos = resgates.dados?.filter((r) => r.status === "RESGATADO").length;
  const inicioSemestre = new Date(new Date().getFullYear(), new Date().getMonth() < 6 ? 0 : 6, 1);
  const ganhosSemestre = extrato.dados?.filter((m) => m.valor > 0 && new Date(m.data) >= inicioSemestre).reduce((s, m) => s + m.valor, 0);
  const cabem = beneficios.dados && saldo
    ? beneficios.dados.filter((b) => b.precoWc <= saldo.disponivel && b.quantidadeRestante !== 0).slice(0, 4)
    : null;

  const atalhos: { para: string; icone: NomeIcone; titulo: string; sub: string }[] = [
    { para: caminhos.catalogo, icone: "presente", titulo: "Ver catálogo", sub: beneficios.dados ? `${beneficios.dados.length} benefícios ativos` : "Benefícios ativos" },
    { para: caminhos.comoGanhar, icone: "estrela", titulo: "Como ganhar", sub: "Regras e valores" },
    { para: caminhos.resgates, icone: "ingresso", titulo: "Meus resgates", sub: ativos === undefined ? "Seus vouchers" : ativos === 1 ? "1 voucher ativo" : `${ativos} vouchers ativos` },
  ];

  return (
    <>
      <div className="pilha pilha--sm">
        <h1>Olá{perfil.dados ? `, ${perfil.dados.nome.split(" ")[0]}` : ""}</h1>
        <p className="texto-suave">Ciclo atual: {ciclo.texto}. A próxima emissão de moedas sai em {ciclo.textoEmissao}.</p>
      </div>

      <div className="grade" style={gradeMin(240)}>
        <div className="saldo-destaque">
          <span className="saldo-destaque__rotulo">Saldo disponível</span>
          <span className="saldo-destaque__valor"><Moeda tamanho={34} /><b>{saldo ? formatarNumero(saldo.disponivel) : "…"}</b><span>WC</span></span>
          <span className="saldo-destaque__rotulo">Pronto para trocar no catálogo</span>
        </div>
        <Cartao como="div" className="estatistica">
          <span className="estatistica__rotulo">Reservado em vouchers</span>
          <span className="estatistica__valor">{saldo ? formatarWc(saldo.reservado) : "…"}</span>
          <span className="estatistica__nota">{ativos === undefined ? "" : `${ativos} ${ativos === 1 ? "voucher aguardando" : "vouchers aguardando"} uso`}</span>
        </Cartao>
        <Cartao como="div" className="estatistica">
          <span className="estatistica__rotulo">Ganhos neste semestre</span>
          <span className="estatistica__valor">{ganhosSemestre === undefined ? "…" : formatarWc(ganhosSemestre)}</span>
        </Cartao>
      </div>

      <div className="grade" style={gradeMin(260)}>
        {atalhos.map((a) => (
          <Link key={a.para} to={a.para} className="cartao atalho">
            <span className="icone-caixa"><Icone nome={a.icone} tamanho={22} /></span>
            <span className="atalho__texto"><b>{a.titulo}</b><span className="texto-sm texto-suave">{a.sub}</span></span>
            <Icone nome="seta" tamanho={20} cor="var(--cor-texto-suave)" />
          </Link>
        ))}
      </div>

      <div className="dividir">
        <Cartao className="dividir__principal">
          <div className="linha linha--entre" style={{ marginBottom: 8 }}>
            <h2>Últimas movimentações</h2>
            <Link to={caminhos.extrato} className="texto-sm">Ver extrato</Link>
          </div>
          {extrato.carregando && <Carregando linhas={2} />}
          {extrato.erro && <ErroCarga erro={extrato.erro} tentarDeNovo={extrato.recarregar} />}
          {extrato.dados?.slice(0, 4).map((m) => <ItemExtrato key={m.id} movimento={m} compacto />)}
          {extrato.dados?.length === 0 && <p className="estado">Você ainda não tem movimentações. Elas aparecem depois da primeira emissão.</p>}
        </Cartao>
        <Cartao className="dividir__lateral">
          <h2>Dá para resgatar agora</h2>
          <p className="texto-sm texto-suave" style={{ margin: "4px 0 8px" }}>Com o seu saldo de {saldo ? formatarWc(saldo.disponivel) : "…"}</p>
          {beneficios.carregando && <Carregando linhas={2} />}
          {cabem?.map((b) => (
            <Link key={b.id} to={caminhos.resgatar(b.id)} className="item-resgatavel">
              <span>{b.nome}</span>
              <ValorWc valor={b.precoWc} />
            </Link>
          ))}
          {cabem?.length === 0 && <p className="texto-sm texto-suave">Ainda nenhum. <Link to={caminhos.comoGanhar}>Veja como ganhar mais</Link>.</p>}
        </Cartao>
      </div>
    </>
  );
}
