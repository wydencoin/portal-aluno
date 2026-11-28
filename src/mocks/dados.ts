// Dados de exemplo (VITE_USAR_MOCK=true). Valores das regras e benefícios vêm do seed.sql;
// nomes, saldos e datas são fictícios. As datas são relativas a hoje para os prazos fazerem sentido.
import type { AcaoEsg, Beneficio, MovimentoExtrato, Perfil, Regra, Resgate, Saldo } from "../types/dominio";

const DIA = 86_400_000;
const dias = (n: number) => new Date(Date.now() + n * DIA).toISOString();

export const perfil: Perfil = { nome: "Ana Souza", matricula: "TESTE0001", curso: "SISTEMAS DE INFORMACAO", modalidade: "PRESENCIAL" };

export const saldo: Saldo = { disponivel: 460, reservado: 300 };

export const extrato: MovimentoExtrato[] = [
  { id: "e1", tipo: "emissao", valor: 40, regra: "PRES_100", beneficioNome: null, origem: "Último ciclo", data: dias(-2), txHash: "0x9f3a8c21e04b77d1c21e" },
  { id: "e2", tipo: "emissao", valor: 20, regra: "SAVA_15D", beneficioNome: null, origem: "Último ciclo", data: dias(-2), txHash: "0x9f3a8c21e04b77d1c21e" },
  { id: "e3", tipo: "emissao", valor: 20, regra: "SIA_15D", beneficioNome: null, origem: "Último ciclo", data: dias(-2), txHash: "0x9f3a8c21e04b77d1c21e" },
  { id: "r1", tipo: "resgate", valor: -100, regra: null, beneficioNome: "Voucher de 20% na cantina", origem: "Voucher A3F9C21E", data: dias(-4), txHash: "0x41be6d0f8a2c19e707d2" },
  { id: "r2", tipo: "resgate", valor: -200, regra: null, beneficioNome: "Mentoria de 1 hora", origem: "Voucher 5D0B7E12", data: dias(-12), txHash: "0x7c10b3e95d4a0f2aa9f4" },
  { id: "e4", tipo: "emissao", valor: 100, regra: "SIM_FEZ", beneficioNome: null, origem: "Simulado SM1 presencial", data: dias(-17), txHash: "0x2d88f1a73c6e095151b0" },
  { id: "e5", tipo: "emissao", valor: 20, regra: "PRES_60", beneficioNome: null, origem: "Ciclo anterior", data: dias(-17), txHash: "0x2d88f1a73c6e095151b0" },
  { id: "e6", tipo: "emissao", valor: 100, regra: "CR_8", beneficioNome: null, origem: "Semestre anterior", data: dias(-95), txHash: "0xa0137b2e9d51c4f86e7c" },
];

export const beneficios: Beneficio[] = [
  { id: 1, nome: "Voucher de 20% na cantina", descricao: "20% de desconto em um lanche na cantina do campus.", precoWc: 100, quantidadeTotal: 30, quantidadeRestante: 18, limitePorAlunoMes: 2, validadeDias: 15, parceiro: "Cantina", confirmadorTipo: "cantina", ativo: true },
  { id: 2, nome: "Mentoria de 1 hora", descricao: "Uma hora de mentoria com um professor ou profissional convidado.", precoWc: 200, quantidadeTotal: null, quantidadeRestante: null, limitePorAlunoMes: 1, validadeDias: 30, parceiro: "Coordenação", confirmadorTipo: "mentor", ativo: true },
  { id: 3, nome: "Desconto em ingresso de cinema", descricao: "Desconto em um ingresso no cinema parceiro. Mostre o código ou o QR code do voucher no momento da compra.", precoWc: 250, quantidadeTotal: 20, quantidadeRestante: 4, limitePorAlunoMes: 1, validadeDias: 30, parceiro: "Coordenação", confirmadorTipo: "parceiro", ativo: true },
  { id: 4, nome: "Kit agenda, caneta e brindes", descricao: "Kit com agenda, caneta e brindes da Wyden.", precoWc: 300, quantidadeTotal: 25, quantidadeRestante: 25, limitePorAlunoMes: 1, validadeDias: 30, parceiro: "Coordenação", confirmadorTipo: "admin", ativo: true },
  { id: 5, nome: "Voucher de 100% no AWS Community Day", descricao: "Ingresso gratuito para o AWS Community Day.", precoWc: 400, quantidadeTotal: 10, quantidadeRestante: 0, limitePorAlunoMes: 1, validadeDias: 60, parceiro: "Coordenação", confirmadorTipo: "evento", ativo: true },
  { id: 6, nome: "Desconto na mensalidade (não bolsistas)", descricao: "Desconto em uma mensalidade. Válido para alunos não bolsistas.", precoWc: 800, quantidadeTotal: 5, quantidadeRestante: 5, limitePorAlunoMes: 1, validadeDias: 60, parceiro: "Financeiro", confirmadorTipo: "financeiro", ativo: true },
];

export const resgates: Resgate[] = [
  { id: 101, beneficioId: 1, beneficioNome: "Voucher de 20% na cantina", valorWc: 100, codigoVoucher: "A3F9C21E", status: "RESGATADO", criadoEm: dias(-4), expiraEm: dias(11), atualizadoEm: dias(-4), confirmadoPor: null },
  { id: 102, beneficioId: 2, beneficioNome: "Mentoria de 1 hora", valorWc: 200, codigoVoucher: "5D0B7E12", status: "RESGATADO", criadoEm: dias(-12), expiraEm: dias(18), atualizadoEm: dias(-12), confirmadoPor: null },
  { id: 98, beneficioId: 1, beneficioNome: "Voucher de 20% na cantina", valorWc: 100, codigoVoucher: "C81F09AA", status: "UTILIZADO", criadoEm: dias(-30), expiraEm: dias(-15), atualizadoEm: dias(-24), confirmadoPor: "Cantina" },
  { id: 95, beneficioId: 4, beneficioNome: "Kit agenda, caneta e brindes", valorWc: 300, codigoVoucher: "0E44B9D3", status: "UTILIZADO", criadoEm: dias(-45), expiraEm: dias(-15), atualizadoEm: dias(-38), confirmadoPor: "Coordenação" },
  { id: 91, beneficioId: 1, beneficioNome: "Voucher de 20% na cantina", valorWc: 100, codigoVoucher: "71AC2E5B", status: "UTILIZADO", criadoEm: dias(-50), expiraEm: dias(-35), atualizadoEm: dias(-46), confirmadoPor: "Cantina" },
  { id: 90, beneficioId: 3, beneficioNome: "Desconto em ingresso de cinema", valorWc: 250, codigoVoucher: "B2D90F47", status: "CANCELADO", criadoEm: dias(-33), expiraEm: dias(-3), atualizadoEm: dias(-28), confirmadoPor: null },
  { id: 85, beneficioId: 2, beneficioNome: "Mentoria de 1 hora", valorWc: 200, codigoVoucher: "9A3C55E0", status: "EXPIRADO", criadoEm: dias(-78), expiraEm: dias(-48), atualizadoEm: dias(-48), confirmadoPor: null },
];

export const regras: Regra[] = [
  { codigo: "SIA_15D", descricao: "Acessou o SIA nos últimos 15 dias", eixo: "ACADEMICO", frequencia: "CICLO", valorWc: 20, ativa: true },
  { codigo: "SAVA_15D", descricao: "Acessou o ambiente virtual nos últimos 15 dias", eixo: "ACADEMICO", frequencia: "CICLO", valorWc: 20, ativa: true },
  { codigo: "PRES_100", descricao: "Presença de 100% nas últimas 2 semanas", eixo: "ACADEMICO", frequencia: "CICLO", valorWc: 40, ativa: true },
  { codigo: "PRES_60", descricao: "Presença entre 60% e 99% nas últimas 2 semanas", eixo: "ACADEMICO", frequencia: "CICLO", valorWc: 20, ativa: true },
  { codigo: "DIG_ESTUDO", descricao: "Aluno digital acessou o ambiente virtual em 15 dias", eixo: "ACADEMICO", frequencia: "CICLO", valorWc: 40, ativa: true },
  { codigo: "VOLTOU", descricao: "Estava há mais de 30 dias sem acesso e voltou", eixo: "ACADEMICO", frequencia: "CICLO", valorWc: 50, ativa: true },
  { codigo: "PRES_SUBIU", descricao: "Subiu de faixa de presença em relação ao ciclo anterior", eixo: "ACADEMICO", frequencia: "CICLO", valorWc: 20, ativa: true },
  { codigo: "SIM_FEZ", descricao: "Fez o simulado", eixo: "ACADEMICO", frequencia: "EVENTO", valorWc: 100, ativa: true },
  { codigo: "SIM_PARCIAL", descricao: "Fez parte do simulado", eixo: "ACADEMICO", frequencia: "EVENTO", valorWc: 50, ativa: true },
  { codigo: "CR_9", descricao: "CR do período anterior a partir de 9", eixo: "ACADEMICO", frequencia: "SEMESTRE", valorWc: 150, ativa: true },
  { codigo: "CR_8", descricao: "CR do período anterior de 8 a 8,99", eixo: "ACADEMICO", frequencia: "SEMESTRE", valorWc: 100, ativa: true },
  { codigo: "CR_7", descricao: "CR do período anterior de 7 a 7,99", eixo: "ACADEMICO", frequencia: "SEMESTRE", valorWc: 50, ativa: true },
  // Exemplo: o seed ainda não tem regra ESG. Valor a definir pela equipe.
  { codigo: "ESG_ACAO", descricao: "Participação validada em ação socioambiental", eixo: "ESG", frequencia: "EVENTO", valorWc: 60, ativa: true },
];

export const acoesEsg: AcaoEsg[] = [
  { id: 2, nome: "Plantio de mudas no campus", ods: [13, 15], regraCodigo: "ESG_ACAO", dataAcao: dias(4), organizador: "Coordenação" },
  { id: 3, nome: "Campanha de doação de alimentos", ods: [2], regraCodigo: "ESG_ACAO", dataAcao: dias(11), organizador: "Coordenação" },
  { id: 4, nome: "Mutirão de coleta seletiva", ods: [11, 12], regraCodigo: "ESG_ACAO", dataAcao: dias(18), organizador: "Coordenação" },
];
