// Como cada regra aparece para o aluno (extrato e "Como ganhar").
// Se a API mandar um código que não está aqui, a tela usa a descrição da tabela `regras`.

export const textoExtrato: Record<string, string> = {
  SIA_15D: "Você acessou o SIA nos últimos 15 dias",
  SAVA_15D: "Você acessou o ambiente virtual nos últimos 15 dias",
  PRES_100: "Você teve 100% de presença nas últimas 2 semanas",
  PRES_60: "Sua presença ficou entre 60% e 99% nas últimas 2 semanas",
  DIG_ESTUDO: "Você estudou no ambiente virtual (aluno do digital)",
  SIM_FEZ: "Você fez o simulado",
  SIM_PARCIAL: "Você fez parte do simulado",
  CR_9: "Seu CR do período anterior foi 9 ou mais",
  CR_8: "Seu CR do período anterior ficou entre 8 e 8,99",
  CR_7: "Seu CR do período anterior ficou entre 7 e 7,99",
  VOLTOU: "Você voltou depois de mais de 30 dias sem acesso",
  PRES_SUBIU: "Sua presença subiu de faixa em relação ao ciclo anterior",
  ESG_ACAO: "Sua participação em uma ação socioambiental foi validada",
};

export const textoComoGanhar: Record<string, string> = {
  SIA_15D: "Acessar o SIA nos últimos 15 dias",
  SAVA_15D: "Acessar o ambiente virtual nos últimos 15 dias",
  PRES_100: "Ter 100% de presença nas últimas 2 semanas",
  PRES_60: "Ter entre 60% e 99% de presença",
  DIG_ESTUDO: "Aluno do digital: estudar no ambiente virtual",
  VOLTOU: "Voltar depois de mais de 30 dias sem acesso",
  PRES_SUBIU: "Subir de faixa de presença em relação ao ciclo anterior",
  SIM_FEZ: "Fazer o simulado completo",
  SIM_PARCIAL: "Fazer parte do simulado",
  CR_9: "CR a partir de 9",
  CR_8: "CR de 8 a 8,99",
  CR_7: "CR de 7 a 7,99",
  ESG_ACAO: "Participação validada em uma ação",
};

export const nomeConfirmador: Record<string, string> = {
  cantina: "Cantina",
  financeiro: "Financeiro",
  mentor: "Mentor",
  evento: "Organização do evento",
  admin: "Coordenação",
  parceiro: "Parceiro",
};
