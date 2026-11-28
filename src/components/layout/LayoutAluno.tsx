import { useEffect } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Icone, Moeda, type NomeIcone } from "../ui";
import { useSaldo } from "../../contexts/saldo";
import { useCarregar } from "../../hooks/useCarregar";
import { formatarWc } from "../../lib/formatar";
import { caminhos } from "../../routes/caminhos";
import { garantirCarteira, obterPerfil } from "../../services/aluno";
import { sair } from "../../services/auth";
import "./layout.css";

const menu: { para: string; texto: string; icone: NomeIcone; exato?: boolean }[] = [
  { para: caminhos.inicio, texto: "Início", icone: "inicio", exato: true },
  { para: caminhos.extrato, texto: "Extrato", icone: "lista" },
  { para: caminhos.comoGanhar, texto: "Como ganhar", icone: "estrela" },
  { para: caminhos.catalogo, texto: "Catálogo", icone: "presente" },
  { para: caminhos.resgates, texto: "Meus resgates", icone: "ingresso" },
];

function iniciais(nome: string) {
  const p = nome.trim().split(/\s+/);
  return ((p[0]?.[0] ?? "") + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase();
}

/** Moldura das telas logadas: cabeçalho verde, menu e rodapé. */
export function LayoutAluno() {
  const { saldo } = useSaldo();
  const { dados: perfil } = useCarregar(obterPerfil);
  const navegar = useNavigate();

  // 1º acesso: garante a carteira custodial uma vez por sessão do navegador.
  useEffect(() => {
    if (sessionStorage.getItem("wc-carteira-ok")) return;
    garantirCarteira().then(() => sessionStorage.setItem("wc-carteira-ok", "1")).catch(() => {});
  }, []);

  async function aoSair() {
    await sair();
    navegar(caminhos.login);
  }

  return (
    <div className="aluno">
      <a href="#conteudo" className="pular-link">Pular para o conteúdo</a>
      <header className="aluno-topo">
        <div className="aluno-topo__barra">
          <Link to={caminhos.inicio} className="marca">
            <Moeda tamanho={30} />
            <span className="marca__texto">
              <span className="marca__nome">WydenCoin</span>
              <span className="marca__sub">Portal do Aluno</span>
            </span>
          </Link>
          <div className="aluno-topo__acoes">
            <Link to={caminhos.extrato} className="saldo-pilula" aria-label={`Saldo disponível: ${saldo ? formatarWc(saldo.disponivel) : "carregando"}`}>
              <Moeda tamanho={18} />
              {saldo ? formatarWc(saldo.disponivel) : "…"}
            </Link>
            {perfil && <span className="avatar" aria-hidden="true">{iniciais(perfil.nome)}</span>}
            <button type="button" className="botao-icone botao-icone--sem-borda aluno-topo__sair" aria-label="Sair" onClick={aoSair}>
              <Icone nome="sair" tamanho={20} />
            </button>
          </div>
        </div>
        <nav className="aluno-menu" aria-label="Principal">
          {menu.map((m) => (
            <NavLink key={m.para} to={m.para} end={m.exato} className="aluno-menu__item">
              <Icone nome={m.icone} />
              {m.texto}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="conteudo" className="aluno-conteudo pilha pilha--lg">
        <Outlet />
      </main>
      <footer className="aluno-rodape">Moeda social da rede Wyden · piloto FACI Wyden — Belém</footer>
    </div>
  );
}
