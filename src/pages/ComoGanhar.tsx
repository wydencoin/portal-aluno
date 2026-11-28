import { CabecalhoPagina, Cartao, Carregando, ErroCarga, Icone, Selo, ValorWc, type NomeIcone } from "../components/ui";
import { textoComoGanhar } from "../conteudo/textosRegras";
import { useCarregar } from "../hooks/useCarregar";
import { formatarData } from "../lib/formatar";
import { listarAcoesEsg, listarRegras } from "../services/aluno";
import type { Frequencia, Regra } from "../types/dominio";
import { gradeMin } from "../lib/estilo";
import "./paginas.css";

const passos = [
  { titulo: "Você participa", texto: "Acessa o SIA e o ambiente virtual, vai às aulas, faz simulados e ações ESG." },
  { titulo: "A faculdade envia os dados", texto: "A cada 15 dias a coordenação importa os indicadores." },
  { titulo: "As moedas são aprovadas", texto: "O motor calcula e um administrador confere antes de emitir." },
  { titulo: "Ficam registradas", texto: "As moedas entram na sua carteira, registradas em blockchain." },
];

const grupos: { freq: Frequencia; icone: NomeIcone; titulo: string; sub: string }[] = [
  { freq: "CICLO", icone: "relogio", titulo: "A cada ciclo de 15 dias", sub: "Calculado automaticamente com os dados da faculdade." },
  { freq: "EVENTO", icone: "arquivo", titulo: "A cada simulado", sub: "Vale para o simulado online e para os presenciais." },
  { freq: "SEMESTRE", icone: "estrela", titulo: "Uma vez por semestre", sub: "Pelo seu CR do período anterior." },
];

function LinhaRegra({ r }: { r: Regra }) {
  return (
    <div className="linha linha--entre regra-linha">
      <span>{textoComoGanhar[r.codigo] ?? r.descricao}</span>
      <ValorWc valor={r.valorWc} />
    </div>
  );
}

function TopoGrupo({ icone, titulo, sub }: { icone: NomeIcone; titulo: string; sub: string }) {
  return (
    <div className="linha linha--topo" style={{ flexWrap: "nowrap", marginBottom: 8 }}>
      <span className="icone-caixa"><Icone nome={icone} tamanho={20} /></span>
      <div className="pilha" style={{ gap: 2 }}><h2 style={{ fontSize: "var(--titulo-sm)" }}>{titulo}</h2><p className="texto-sm texto-suave">{sub}</p></div>
    </div>
  );
}

/** Regras ativas explicadas para o aluno. */
export default function ComoGanhar() {
  const regras = useCarregar(listarRegras);
  const acoes = useCarregar(listarAcoesEsg);
  const ativas = regras.dados?.filter((r) => r.ativa) ?? [];
  const esg = ativas.filter((r) => r.eixo === "ESG");

  return (
    <>
      <CabecalhoPagina titulo="Como ganhar WydenCoins" descricao="Você ganha por engajamento acadêmico e por ações socioambientais. Os valores abaixo são os que estão valendo agora." />
      <Cartao>
        <h2 style={{ marginBottom: 14 }}>Como funciona</h2>
        <ol className="grade passos" style={gradeMin(220)}>
          {passos.map((p, i) => (
            <li key={p.titulo} className="passo">
              <span className="linha" style={{ gap: 10, flexWrap: "nowrap" }}><span className="passo__numero" aria-hidden="true">{i + 1}</span><b>{p.titulo}</b></span>
              <span className="texto-sm texto-suave">{p.texto}</span>
            </li>
          ))}
        </ol>
      </Cartao>
      {regras.carregando && <Carregando />}
      {regras.erro && <ErroCarga erro={regras.erro} tentarDeNovo={regras.recarregar} />}
      {regras.dados && (
        <div className="grade" style={gradeMin(320, { alignItems: "start" })}>
          {grupos.map((g) => {
            const lista = ativas.filter((r) => r.eixo === "ACADEMICO" && r.frequencia === g.freq);
            if (!lista.length) return null;
            return (
              <Cartao key={g.freq}>
                <TopoGrupo icone={g.icone} titulo={g.titulo} sub={g.sub} />
                {lista.map((r) => <LinhaRegra key={r.codigo} r={r} />)}
              </Cartao>
            );
          })}
          <Cartao>
            <TopoGrupo icone="folha" titulo="Ações socioambientais (ESG)" sub="Participe, faça o check-in pelo QR code e ganhe quando a organização validar." />
            {esg.map((r) => <LinhaRegra key={r.codigo} r={r} />)}
            <p className="forte texto-sm" style={{ margin: "12px 0 4px" }}>Próximas ações</p>
            {acoes.carregando && <Carregando linhas={1} />}
            {acoes.dados?.map((a) => (
              <div key={a.id} className="linha linha--entre regra-linha">
                <span className="pilha" style={{ gap: 2 }}><b>{a.nome}</b><span className="texto-xs texto-suave">{formatarData(a.dataAcao)}</span></span>
                <Selo tom="sucesso">ODS {a.ods.join(" · ")}</Selo>
              </div>
            ))}
            {acoes.dados?.length === 0 && <p className="texto-sm texto-suave">Nenhuma ação agendada no momento.</p>}
          </Cartao>
        </div>
      )}
    </>
  );
}
