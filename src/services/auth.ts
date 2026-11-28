import { config } from "../lib/config";
import { supabase } from "../lib/supabase";

/** Envia o link de acesso para o e-mail institucional (Supabase Auth, sem senha). */
export async function entrarComLink(email: string): Promise<void> {
  if (config.usarMock) return;
  if (!supabase) throw new Error("Supabase não configurado. Preencha o .env.local.");
  const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin } });
  if (error) throw error;
}

export async function sair(): Promise<void> {
  sessionStorage.removeItem("wc-carteira-ok");
  if (supabase) await supabase.auth.signOut();
}
