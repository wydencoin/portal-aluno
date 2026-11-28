import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Aviso, Botao, Campo, Icone, Moeda } from "../components/ui";
import { config } from "../lib/config";
import { caminhos } from "../routes/caminhos";
import { entrarComLink } from "../services/auth";
import "./paginas.css";

/** Entrar com o e-mail institucional (Supabase Auth, link mágico). A carteira é criada no 1º acesso pelo LayoutAluno. */
export default function Login() {
  const [email, setEmail] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const navegar = useNavigate();

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro(null);
    setEnviando(true);
    try {
      await entrarComLink(email.trim());
      if (config.usarMock) navegar(caminhos.inicio);
      else setEnviado(true);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Não foi possível enviar o link.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="login">
      <div className="login__grade">
        <div className="login__apresentacao">
          <span className="login__marca"><Moeda tamanho={44} />WydenCoin</span>
          <h1>Seu engajamento vale moeda.</h1>
          <p>Ganhe WydenCoins por acessar as aulas, fazer simulados e participar de ações socioambientais. Troque por benefícios reais no campus.</p>
          <ul className="login__lista">
            <li><Icone nome="estrela" tamanho={20} cor="var(--cor-moeda)" />Moedas a cada ciclo de 15 dias</li>
            <li><Icone nome="presente" tamanho={20} cor="var(--cor-moeda)" />Cantina, mentorias, eventos e descontos</li>
            <li><Icone nome="corrente" tamanho={20} cor="var(--cor-moeda)" />Cada moeda registrada em blockchain</li>
          </ul>
        </div>
        <div className="login__cartao">
          {enviado ? (
            <div className="pilha" aria-live="polite">
              <span className="icone-caixa"><Icone nome="email" tamanho={22} /></span>
              <h2>Confira seu e-mail</h2>
              <p className="texto-suave">Enviamos um link de acesso para <b className="forte" style={{ color: "var(--cor-tinta)" }}>{email}</b>. Abra o e-mail neste aparelho para entrar.</p>
              <Botao variante="secundario" onClick={() => setEnviado(false)}>Usar outro e-mail</Botao>
            </div>
          ) : (
            <form className="pilha" onSubmit={enviar} noValidate>
              <div className="pilha pilha--sm">
                <h2>Entrar</h2>
                <p className="texto-suave">Use o seu e-mail institucional da Wyden.</p>
              </div>
              <Campo rotulo="E-mail institucional" type="email" autoComplete="email" required placeholder="seu.nome@instituicao.edu.br"
                value={email} onChange={(e) => setEmail(e.target.value)} erro={erro ?? undefined} />
              <Botao type="submit" icone="email" bloco disabled={enviando || (!config.usarMock && !email.includes("@"))}>
                {enviando ? "Enviando…" : "Receber link de acesso"}
              </Botao>
              <p className="texto-sm texto-suave">Enviamos um link para o seu e-mail. Não precisa criar senha.</p>
              <Aviso tom="sucesso"><b>Primeiro acesso?</b> Sua carteira WydenCoin é criada automaticamente. Você não precisa instalar nada.</Aviso>
              {config.usarMock && <Aviso tom="info">Modo demonstração: o botão entra direto, sem e-mail.</Aviso>}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
