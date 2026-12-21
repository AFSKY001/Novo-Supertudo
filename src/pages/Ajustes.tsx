import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Button, Input, Label, TextField } from 'react-aria-components';
import { FunctionsHttpError } from '@supabase/supabase-js';
import { useAuth } from '../auth/AuthContext';
import { supabase } from '../lib/supabase';
import { PermissoesCargos } from './PermissoesCargos';
import { ExcecoesUsuario, RedefinirSenha } from './AcoesUsuario';

interface UsuarioLista {
  readonly id: string;
  readonly nome: string;
  readonly usuario: string;
  readonly ativo: boolean;
  readonly administrador_master: boolean;
  readonly cargo: { nome: string } | null;
}

interface CargoOpcao {
  readonly id: string;
  readonly nome: string;
}

async function mensagemDeErro(erro: unknown): Promise<string> {
  if (erro instanceof FunctionsHttpError) {
    try {
      const corpo = (await erro.context.json()) as { erro?: string };
      if (corpo.erro) return corpo.erro;
    } catch {
      // Resposta sem corpo legível: usa a mensagem padrão.
    }
  }
  return 'Não foi possível concluir a ação. Tente novamente.';
}

export function Ajustes() {
  const { perfil, sair } = useAuth();
  const podeGerenciar = perfil?.administradorMaster || perfil?.cargoNivel === 'administrador';

  return (
    <section className="ajustes" aria-labelledby="titulo-ajustes">
      <h1 id="titulo-ajustes" className="page-title">
        Ajustes
      </h1>

      <div className="ajustes-bloco">
        <h2 className="section-title">Minha conta</h2>
        <p>
          {perfil?.nome} <span className="texto-suave">({perfil?.usuario})</span>
        </p>
        <p className="texto-suave">
          Cargo: {perfil?.cargoNome}
          {perfil?.administradorMaster ? ' · Master' : ''}
        </p>
        <Button className="botao-secundario" onPress={() => void sair()}>
          Sair
        </Button>
      </div>

      {podeGerenciar && <GerenciarUsuarios />}
      {podeGerenciar && <PermissoesCargos />}
    </section>
  );
}

function GerenciarUsuarios() {
  const [usuarios, setUsuarios] = useState<UsuarioLista[]>([]);
  const [cargos, setCargos] = useState<CargoOpcao[]>([]);
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [aberto, setAberto] = useState<{ readonly id: string; readonly tipo: 'senha' | 'excecoes' } | null>(null);

  const carregar = useCallback(async () => {
    const [{ data: lista }, { data: listaCargos }] = await Promise.all([
      supabase
        .from('usuarios')
        .select('id, nome, usuario, ativo, administrador_master, cargo:cargos(nome)')
        .is('deleted_at', null)
        .order('nome'),
      supabase.from('cargos').select('id, nome').is('deleted_at', null).order('nome'),
    ]);
    setUsuarios((lista ?? []) as unknown as UsuarioLista[]);
    setCargos((listaCargos ?? []) as CargoOpcao[]);
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  async function alternarAtivo(usuario: UsuarioLista) {
    setMensagem(null);
    const { error } = await supabase.from('usuarios').update({ ativo: !usuario.ativo }).eq('id', usuario.id);
    if (error) {
      setMensagem('Não foi possível alterar a situação deste usuário.');
      return;
    }
    if (usuario.ativo) {
      // Ao desativar, encerra as sessões abertas da pessoa.
      const { error: erroSessao } = await supabase.functions.invoke('encerrar-sessoes', {
        body: { usuario_id: usuario.id },
      });
      if (erroSessao) {
        setMensagem('Usuário desativado, mas não foi possível encerrar a sessão aberta. Ela expira em instantes.');
      }
    }
    await carregar();
  }

  return (
    <>
      <div className="ajustes-bloco">
        <h2 className="section-title">Usuários</h2>
        <ul className="lista-usuarios">
          {usuarios.map((u) => (
            <li key={u.id} className="linha-usuario">
              <div>
                <strong>{u.nome}</strong> <span className="texto-suave">({u.usuario})</span>
                <div className="texto-suave">
                  {u.cargo?.nome ?? ''}
                  {u.administrador_master ? ' · Master' : ''}
                  {u.ativo ? '' : ' · Inativo'}
                </div>
              </div>
              {!u.administrador_master && (
                <div className="acoes-usuario">
                  <Button
                    className="botao-secundario"
                    onPress={() => setAberto(aberto?.id === u.id && aberto.tipo === 'senha' ? null : { id: u.id, tipo: 'senha' })}
                  >
                    Redefinir senha
                  </Button>
                  <Button
                    className="botao-secundario"
                    onPress={() => setAberto(aberto?.id === u.id && aberto.tipo === 'excecoes' ? null : { id: u.id, tipo: 'excecoes' })}
                  >
                    Exceções
                  </Button>
                  <Button className="botao-secundario" onPress={() => void alternarAtivo(u)}>
                    {u.ativo ? 'Desativar' : 'Reativar'}
                  </Button>
                </div>
              )}
              {aberto?.id === u.id && aberto.tipo === 'senha' && (
                <RedefinirSenha usuario={u} onFechar={() => setAberto(null)} />
              )}
              {aberto?.id === u.id && aberto.tipo === 'excecoes' && (
                <ExcecoesUsuario usuario={u} onFechar={() => setAberto(null)} />
              )}
            </li>
          ))}
        </ul>
        {mensagem && (
          <p role="alert" className="campo-erro">
            {mensagem}
          </p>
        )}
      </div>

      <NovoUsuario cargos={cargos} onCriado={carregar} />
    </>
  );
}

function NovoUsuario({ cargos, onCriado }: { readonly cargos: CargoOpcao[]; readonly onCriado: () => Promise<void> }) {
  const [nome, setNome] = useState('');
  const [usuario, setUsuario] = useState('');
  const [cargoId, setCargoId] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function criar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro(null);
    setSucesso(null);
    setEnviando(true);
    const { data, error } = await supabase.functions.invoke('criar-usuario', {
      body: { nome, usuario, cargo_id: cargoId, senha_temporaria: senha },
    });
    setEnviando(false);
    if (error) {
      setErro(await mensagemDeErro(error));
      return;
    }
    const criado = data as { usuario: string };
    setSucesso(`Usuário ${criado.usuario} criado. Entregue a senha temporária e oriente a troca no primeiro acesso.`);
    setNome('');
    setUsuario('');
    setCargoId('');
    setSenha('');
    await onCriado();
  }

  return (
    <div className="ajustes-bloco">
      <h2 className="section-title">Novo usuário</h2>
      <form className="formulario" onSubmit={criar}>
        <TextField className="campo" value={nome} onChange={setNome} isDisabled={enviando}>
          <Label className="campo-rotulo">Nome</Label>
          <Input className="campo-entrada" />
        </TextField>
        <TextField className="campo" value={usuario} onChange={setUsuario} isDisabled={enviando}>
          <Label className="campo-rotulo">Usuário de login</Label>
          <Input className="campo-entrada" autoCapitalize="none" spellCheck={false} />
        </TextField>
        <label className="campo">
          <span className="campo-rotulo">Cargo</span>
          <select className="campo-entrada" value={cargoId} onChange={(e) => setCargoId(e.target.value)} disabled={enviando}>
            <option value="">Selecione</option>
            {cargos.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
        </label>
        <TextField className="campo" type="password" value={senha} onChange={setSenha} isDisabled={enviando}>
          <Label className="campo-rotulo">Senha temporária (mínimo 8 caracteres)</Label>
          <Input className="campo-entrada" autoComplete="off" />
        </TextField>
        {erro && (
          <p role="alert" className="campo-erro">
            {erro}
          </p>
        )}
        {sucesso && (
          <p role="status" className="campo-sucesso">
            {sucesso}
          </p>
        )}
        <Button type="submit" className="botao-principal" isDisabled={enviando}>
          {enviando ? 'Criando…' : 'Criar usuário'}
        </Button>
      </form>
    </div>
  );
}
