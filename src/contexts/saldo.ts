import { createContext, useContext } from "react";
import type { Saldo } from "../types/dominio";

export type ContextoSaldo = { saldo: Saldo | null; recarregarSaldo: () => void };

export const SaldoContexto = createContext<ContextoSaldo>({ saldo: null, recarregarSaldo: () => {} });

/** Saldo do aluno compartilhado entre o cabeçalho e as telas. */
export function useSaldo() {
  return useContext(SaldoContexto);
}
