import type { ReactNode } from "react";
import { useCarregar } from "../hooks/useCarregar";
import { obterSaldo } from "../services/aluno";
import { SaldoContexto } from "./saldo";

export function SaldoProvider({ children }: { children: ReactNode }) {
  const { dados, recarregar } = useCarregar(obterSaldo);
  return <SaldoContexto.Provider value={{ saldo: dados, recarregarSaldo: recarregar }}>{children}</SaldoContexto.Provider>;
}
