import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { emailDeLogin, supabase } from '../lib/supabase';

export type NivelCargo = 'funcionario' | 'encarregado' | 'gerente' | 'administrador';

export interface Perfil {
  readonly id: string;
  readonly nome: string;
  readonly usuario: string;
  readonly ativo: boolean;
  readonly administradorMaster: boolean;
  readonly trocaSenhaPendente: boolean;
  readonly cargoNome: string;
  readonly cargoNivel: NivelCargo;
}

interface ValorAuth {
  readonly carregando: boolean;
  readonly sessao: Session | null;
  readonly perfil: Perfil | null;
  entrar(usuario: string, senha: string): Promise<string | null>;
  sair(): Promise<void>;
  recarregarPerfil(): Promise<void>;
}

const ContextoAuth = createContext<ValorAuth | null>(null);

async function buscarPerfil(userId: string): Promise<Perfil | null> {
  const { data, error } = await supabase
    .from('usuarios')
    .select('id, nome, usuario, ativo, administrador_master, troca_senha_pendente, cargo:cargos(nome, nivel)')
    .eq('id', userId)
    .is('deleted_at', null)
    .maybeSingle();
  if (error || !data) return null;
  const cargo = data.cargo as unknown as { nome: string; nivel: NivelCargo } | null;
  return {
    id: data.id,
    nome: data.nome,
    usuario: data.usuario,
    ativo: data.ativo,
    administradorMaster: data.administrador_master,
    trocaSenhaPendente: data.troca_senha_pendente,
    cargoNome: cargo?.nome ?? '',
    cargoNivel: cargo?.nivel ?? 'funcionario',
  };
}

export function AuthProvider({ children }: { readonly children: ReactNode }) {
  const [carregando, setCarregando] = useState(true);
  const [sessao, setSessao] = useState<Session | null>(null);
  const [perfil, setPerfil] = useState<Perfil | null>(null);

  const aplicarSessao = useCallback(async (nova: Session | null) => {
    setSessao(nova);
    setPerfil(nova ? await buscarPerfil(nova.user.id) : null);
  }, []);

  useEffect(() => {
    let ativo = true;
    supabase.auth.getSession().then(async ({ data }) => {
      await aplicarSessao(data.session);
      if (ativo) setCarregando(false);
    });
    const { data: escuta } = supabase.auth.onAuthStateChange((_evento, nova) => {
      void aplicarSessao(nova);
    });
    return () => {
      ativo = false;
      escuta.subscription.unsubscribe();
    };
  }, [aplicarSessao]);

  const entrar = useCallback(async (usuario: string, senha: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: emailDeLogin(usuario),
      password: senha,
    });
    if (error || !data.session) return 'Usuário ou senha inválidos.';
    const p = await buscarPerfil(data.session.user.id);
    if (!p || !p.ativo) {
      await supabase.auth.signOut();
      return 'Esta conta está inativa ou não tem cadastro no aplicativo.';
    }
    setSessao(data.session);
    setPerfil(p);
    return null;
  }, []);

  const sair = useCallback(async () => {
    await supabase.auth.signOut();
    setSessao(null);
    setPerfil(null);
  }, []);

  const recarregarPerfil = useCallback(async () => {
    if (sessao) setPerfil(await buscarPerfil(sessao.user.id));
  }, [sessao]);

  const valor = useMemo<ValorAuth>(
    () => ({ carregando, sessao, perfil, entrar, sair, recarregarPerfil }),
    [carregando, sessao, perfil, entrar, sair, recarregarPerfil],
  );

  return <ContextoAuth.Provider value={valor}>{children}</ContextoAuth.Provider>;
}

export function useAuth(): ValorAuth {
  const valor = useContext(ContextoAuth);
  if (!valor) throw new Error('useAuth precisa estar dentro de AuthProvider.');
  return valor;
}
