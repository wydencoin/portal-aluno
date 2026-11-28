// Chamadas do Portal do Aluno. Cada função usa a API real, ou os mocks quando VITE_USAR_MOCK=true.
// Rotas marcadas com (proposta) ainda não estão no openapi.yaml — combine com a equipe da API.
import { api, atraso, ErroApi } from "../lib/api";
import { config } from "../lib/config";
import * as mock from "../mocks/dados";
import type { AcaoEsg, Beneficio, MovimentoExtrato, Perfil, Regra, Resgate, Saldo } from "../types/dominio";

const DIA = 86_400_000;

/** GET /alunos/me (proposta) */
export function obterPerfil(): Promise<Perfil> {
  return config.usarMock ? atraso(mock.perfil) : api("/alunos/me");
}

/** GET /alunos/me/saldo */
export function obterSaldo(): Promise<Saldo> {
  return config.usarMock ? atraso(mock.saldo) : api("/alunos/me/saldo");
}

/** GET /alunos/me/extrato — do mais recente para o mais antigo */
export function obterExtrato(): Promise<MovimentoExtrato[]> {
  return config.usarMock ? atraso(mock.extrato) : api("/alunos/me/extrato");
}

/** POST /alunos/me/carteira — cria a carteira no 1º acesso (a API deve ignorar se já existir) */
export async function garantirCarteira(): Promise<void> {
  if (config.usarMock) return;
  try {
    await api("/alunos/me/carteira", { method: "POST" });
  } catch (e) {
    if (!(e instanceof ErroApi && e.status === 409)) throw e;
  }
}

/** GET /beneficios */
export function listarBeneficios(): Promise<Beneficio[]> {
  return config.usarMock ? atraso(mock.beneficios) : api("/beneficios");
}

/** Um benefício do catálogo (a API não tem GET /beneficios/:id; filtramos a lista). */
export async function obterBeneficio(id: number): Promise<Beneficio> {
  const b = (await listarBeneficios()).find((x) => x.id === id);
  if (!b) throw new ErroApi(404, "Benefício não encontrado ou inativo.");
  return b;
}

/** POST /resgates — 409 quando falta saldo ou estoque */
export async function resgatar(beneficioId: number): Promise<Resgate> {
  if (!config.usarMock) return api("/resgates", { method: "POST", body: JSON.stringify({ beneficioId }) });
  const b = mock.beneficios.find((x) => x.id === beneficioId);
  if (!b) throw new ErroApi(404, "Benefício não encontrado.");
  if (mock.saldo.disponivel < b.precoWc) throw new ErroApi(409, "Saldo insuficiente.");
  if (b.quantidadeRestante === 0) throw new ErroApi(409, "Benefício esgotado.");
  const agora = Date.now();
  const novo: Resgate = {
    id: agora, beneficioId, beneficioNome: b.nome, valorWc: b.precoWc,
    codigoVoucher: Math.random().toString(16).slice(2, 10).toUpperCase(),
    status: "RESGATADO", criadoEm: new Date(agora).toISOString(),
    expiraEm: new Date(agora + b.validadeDias * DIA).toISOString(), atualizadoEm: new Date(agora).toISOString(), confirmadoPor: null,
  };
  mock.saldo.disponivel -= b.precoWc;
  mock.saldo.reservado += b.precoWc;
  if (b.quantidadeRestante !== null) b.quantidadeRestante -= 1;
  mock.resgates.unshift(novo);
  mock.extrato.unshift({ id: `r${agora}`, tipo: "resgate", valor: -b.precoWc, regra: null, beneficioNome: b.nome, origem: `Voucher ${novo.codigoVoucher}`, data: novo.criadoEm, txHash: null });
  return atraso(novo, 500);
}

/** GET /resgates (proposta) — vouchers do aluno logado */
export function listarMeusResgates(): Promise<Resgate[]> {
  return config.usarMock ? atraso(mock.resgates) : api("/resgates");
}

/** POST /resgates/:id/cancelar — devolve as moedas */
export async function cancelarResgate(id: number): Promise<void> {
  if (!config.usarMock) return api(`/resgates/${id}/cancelar`, { method: "POST" });
  const r = mock.resgates.find((x) => x.id === id);
  if (!r || r.status !== "RESGATADO") throw new ErroApi(409, "Este voucher não pode mais ser cancelado.");
  r.status = "CANCELADO";
  r.atualizadoEm = new Date().toISOString();
  mock.saldo.disponivel += r.valorWc;
  mock.saldo.reservado -= r.valorWc;
  await atraso(null, 400);
}

/** GET /regras (proposta) — só as ativas */
export function listarRegras(): Promise<Regra[]> {
  return config.usarMock ? atraso(mock.regras) : api("/regras");
}

/** GET /acoes-esg (proposta) — próximas ações */
export function listarAcoesEsg(): Promise<AcaoEsg[]> {
  return config.usarMock ? atraso(mock.acoesEsg) : api("/acoes-esg");
}
