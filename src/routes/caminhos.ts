// Endereços das telas do Portal do Aluno.
export const caminhos = {
  login: "/login",
  inicio: "/",
  extrato: "/extrato",
  comoGanhar: "/como-ganhar",
  catalogo: "/catalogo",
  resgatar: (id: number | string) => `/catalogo/${id}`,
  resgates: "/resgates",
} as const;
