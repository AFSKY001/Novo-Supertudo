import { createClient } from '@supabase/supabase-js';

// Valores públicos, vindos de variáveis de ambiente (nunca gravados no repositório).
const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const chavePublica = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const configuracaoAusente = !url || !chavePublica;

export const supabase = createClient(url ?? 'https://configuracao-ausente.invalid', chavePublica ?? 'ausente', {
  db: { schema: 'novo_supertudo' },
  auth: { persistSession: true, autoRefreshToken: true },
});

// Login por usuário: cada conta usa um e-mail técnico, sem caixa de entrada.
const DOMINIO_LOGIN = 'login.novo-supertudo.app';

// Aceita o usuário de login ou um e-mail completo (contas criadas com e-mail real).
export function emailDeLogin(entrada: string): string {
  const valor = entrada.trim().toLowerCase();
  return valor.includes('@') ? valor : `${valor}@${DOMINIO_LOGIN}`;
}
