import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Aviso, Botao, BotaoLink, Cartao, Carregando, ErroCarga, Icone, Selo } from "../components/ui";
import { nomeConfirmador } from "../conteudo/textosRegras";
import { useSaldo } from "../contexts/saldo";
import { useCarregar } from "../hooks/useCarregar";
import { ErroApi } from "../lib/api";
import { situacaoEstoque } from "../lib/dominio";
import { gradeMin } from "../lib/estilo";
import { formatarData, formatarWc } from "../lib/formatar";
import { caminhos } from "../routes/caminhos";
import { obterBeneficio, resgatar } from "../services/aluno";
import type { Resgate } from "../types/dominio";
import "./paginas.css";

const CICLO_MEDIO_WC = 80; // SIA + AVA + presença 100% por ciclo (seed)

/** Confirmação do resgate e tratamento de saldo insuficiente. */
export default function Resgatar() {
  const { id } = useParams();
  const { saldo, recarregarSaldo } = useSaldo();
  const beneficio = useCarregar(() => obterBeneficio(Number(id)), [id]);
  const [aceite, setAceite] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [feito, setFeito] = useState<Resgate | null>(null);

  const b = beneficio.dados;

  async function confirmar() {
    if (!b) return;
    setEnviando(true);
    setErro(null);
    try {
      setFeito(await resgatar(b.id));
      recarregarSaldo();
    } catch (e) {
      setErro(e instanceof ErroApi && e.status === 409 ? "Não deu para resgatar: saldo ou estoque insuficiente. Atualize a página e tente de novo." : (e as Error).message);
    } finally {
      setEnviando(false);
    }
  }

  const voltar = (
    <nav aria-label="Caminho" className="linha texto-sm texto-suave" style={{ gap: 8 }}>
      <Link to={caminhos.catalogo} className="linha" style={{ gap: 6, minHeight: 44 }}><Icone nome="voltar" tamanho={16} />Catálogo</Link>
      {b && <><span aria-hidden="true">/</span><span>{b.nome}</span></>}
    </nav>
  );

  if (beneficio.carregando) return <>{voltar}<Carregando /></>;
  if (beneficio.erro || !b) return <>{voltar}<ErroCarga erro={beneficio.erro ?? new Error("Benefício não encontrado.")} /></>;

  const est = situacaoEstoque(b);
  const falta = saldo ? b.precoWc - saldo.disponivel : 0;
  const ciclos = Math.ceil(falta / CICLO_MEDIO_WC);

  return (
    <>
      {voltar}
      <div className="dividir">
        <Cartao className="dividir__principal pilha">
          <div className="resgatar__imagem" aria-hidden="true"><Icone nome="ingresso" tamanho={56} /></div>
          <div className="linha">
            <h1 style={{ fontSize: "var(--titulo-lg)" }}>{b.nome}</h1>
            {est.poucas && <Selo tom="alerta">{b.quantidadeRestante} restantes</Selo>}
            {est.esgotado && <Selo tom="erro">Esgotado</Selo>}
          </div>
          {b.descricao && <p className="texto-suave">{b.descricao}</p>}
          <div className="grade" style={gradeMin(180)}>
            <div className="fato"><span className="texto-xs texto-suave">Validade</span><b>{b.validadeDias} dias após o resgate</b></div>
            <div className="fato"><span className="texto-xs texto-suave">Limite</span><b>{b.limitePorAlunoMes ? `${b.limitePorAlunoMes} por mês` : "Sem limite"}</b></div>
            <div className="fato"><span className="texto-xs texto-suave">Quem confirma</span><b>{nomeConfirmador[b.confirmadorTipo]}</b></div>
          </div>
        </Cartao>

        <Cartao como="aside" className="dividir__lateral pilha" aria-live="polite">
          {feito ? (
            <>
              <span className="icone-caixa" style={{ width: 52, height: 52, borderRadius: "50%", color: "var(--cor-sucesso)" }}><Icone nome="ok" tamanho={30} /></span>
              <h2>Resgate feito!</h2>
              <p className="texto-sm texto-suave">Seu voucher está em Meus resgates. Use até {formatarData(feito.expiraEm)}.</p>
              <div className="codigo-voucher"><span className="texto-xs texto-suave">Código do voucher</span><b>{feito.codigoVoucher}</b></div>
              <BotaoLink para={caminhos.resgates} bloco>Ver em Meus resgates</BotaoLink>
            </>
          ) : falta > 0 ? (
            <>
              <span className="icone-caixa icone-caixa--erro"><Icone nome="alerta" tamanho={22} /></span>
              <h2>Ainda não dá para resgatar</h2>
              <p className="texto-sm texto-suave">
                Custa {formatarWc(b.precoWc)} e você tem {formatarWc(saldo!.disponivel)}. Faltam <b style={{ color: "var(--cor-tinta)" }}>{formatarWc(falta)}</b>
                {ciclos > 0 && `, cerca de ${ciclos} ${ciclos === 1 ? "ciclo" : "ciclos"} com presença em dia`}.
              </p>
              <BotaoLink para={caminhos.comoGanhar} variante="secundario" bloco>Ver como ganhar</BotaoLink>
            </>
          ) : est.esgotado ? (
            <Aviso tom="alerta">Este benefício está esgotado no momento.</Aviso>
          ) : (
            <>
              <h2>Resumo do resgate</h2>
              <div>
                <div className="linha-par"><span>Seu saldo</span><span>{saldo ? formatarWc(saldo.disponivel) : "…"}</span></div>
                <div className="linha-par"><span>Este benefício</span><span className="texto-erro">{formatarWc(-b.precoWc)}</span></div>
                <div className="linha-par"><span>Saldo depois do resgate</span><span className="forte">{saldo ? formatarWc(saldo.disponivel - b.precoWc) : "…"}</span></div>
              </div>
              <label className="caixa-marcar">
                <input type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} />
                Entendi que o voucher vale por {b.validadeDias} dias e que posso cancelar enquanto ele não for usado.
              </label>
              {erro && <Aviso tom="erro">{erro}</Aviso>}
              <Botao bloco onClick={confirmar} disabled={!aceite || enviando || !saldo}>{enviando ? "Resgatando…" : "Confirmar resgate"}</Botao>
              <BotaoLink para={caminhos.catalogo} variante="secundario" bloco>Voltar ao catálogo</BotaoLink>
            </>
          )}
        </Cartao>
      </div>
    </>
  );
}
