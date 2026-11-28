// Tipos do domínio, espelhando o banco (database/supabase/migrations) em camelCase.
// Combine com a equipe da API o formato final das respostas (openapi.yaml ainda é rascunho).

export type ConfirmadorTipo = "cantina" | "financeiro" | "mentor" | "evento" | "admin" | "parceiro";
export type StatusResgate = "RESGATADO" | "UTILIZADO" | "CANCELADO" | "EXPIRADO";
export type Eixo = "ACADEMICO" | "ESG";
export type Frequencia = "CICLO" | "EVENTO" | "SEMESTRE";

export type Perfil = { nome: string; matricula: string; curso: string; modalidade: "PRESENCIAL" | "DIGITAL" };

/** GET /alunos/me/saldo */
export type Saldo = { disponivel: number; reservado: number };

/** Item de GET /alunos/me/extrato */
export type MovimentoExtrato = {
  id: string;
  tipo: "emissao" | "resgate";
  /** positivo na emissão, negativo no resgate */
  valor: number;
  /** código da regra (emissão) — o texto para o aluno vem de conteudo/textosRegras.ts */
  regra: string | null;
  /** nome do benefício (resgate) */
  beneficioNome: string | null;
  /** ex.: "Ciclo 1 a 15 de novembro", "Voucher A3F9C21E" */
  origem: string;
  data: string;
  txHash: string | null;
};

/** Item de GET /beneficios */
export type Beneficio = {
  id: number;
  nome: string;
  descricao: string | null;
  precoWc: number;
  /** null = sem limite */
  quantidadeTotal: number | null;
  quantidadeRestante: number | null;
  limitePorAlunoMes: number | null;
  validadeDias: number;
  parceiro: string;
  confirmadorTipo: ConfirmadorTipo;
  ativo: boolean;
};

/** Resgate / voucher do aluno */
export type Resgate = {
  id: number;
  beneficioId: number;
  beneficioNome: string;
  valorWc: number;
  codigoVoucher: string;
  status: StatusResgate;
  criadoEm: string;
  expiraEm: string;
  atualizadoEm: string;
  /** quem confirmou o uso, ex.: "Cantina" */
  confirmadoPor: string | null;
};

export type Regra = {
  codigo: string;
  descricao: string;
  eixo: Eixo;
  frequencia: Frequencia;
  valorWc: number;
  ativa: boolean;
};

export type AcaoEsg = {
  id: number;
  nome: string;
  ods: number[];
  regraCodigo: string;
  dataAcao: string;
  organizador: string | null;
};
