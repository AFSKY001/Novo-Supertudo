import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Button, Input, Label, TextField } from 'react-aria-components';
import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

const MODULOS = [
  { id: 'painel', nome: 'Painel' },
  { id: 'rotina', nome: 'Rotina' },
  { id: 'conferencia', nome: 'Conferência' },
  { id: 'gestao', nome: 'Gestão' },
  { id: 'ajustes', nome: 'Ajustes' },
] as const;

type Modulo = (typeof MODULOS)[number]['id'];
type Modo = 'cargo' | 'permitir' | 'negar';

interface UsuarioAlvo {
  readonly id: string;
  readonly nome: string;
  readonly usuario: string;
}

interface LinhaExcecao {
  readonly modulo: Modulo;
  readonly criar: boolean | null;
  readonly ler: boolean | null;
  readonly editar: boolean | null;
  readonly excluir: boolean | null;
}

async function mensagemDeErro(erro: unknown, padrao: string): Promise<string> {
  if (erro instanceof FunctionsHttpError) {
    try {
      const corpo = (await erro.context.json()) as { erro?: string };
      if (corpo.erro) return corpo.erro;
    } catch {
      // Sem corpo legível: usa a mensagem padrão.
    }
  }
  return padrao;
}

export function RedefinirSenha({ usuario, onFechar }: { readonly usuario: UsuarioAlvo; readonly onFechar: () => void }) {
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro(null);
    setSucesso(null);
    if (senha.length < 8 || senha.length > 128) {
      setErro('A senha temporária deve ter de 8 a 128 caracteres.');
      return;
    }
    setEnviando(true);
    const { error } = await supabase.functions.invoke('redefinir-senha', {
      body: { usuario_id: usuario.id, senha_temporaria: senha },
    });
    setEnviando(false);
    if (error) {
      setErro(await mensagemDeErro(error, 'Não foi possível redefinir a senha.'));
      return;
    }
    // Encerra as sessões abertas da pessoa para que a nova senha valha de imediato.
    await supabase.functions.invoke('encerrar-sessoes', { body: { usuario_id: usuario.id } });
    setSenha('');
    setSucesso(
      `Senha de ${usuario.usuario} redefinida. Entregue a senha temporária: a pessoa vai criar uma senha própria no próximo acesso.`,
    );
  }

  return (
    <form className="painel-usuario formulario" onSubmit={enviar}>
      <h3 className="section-title">Redefinir senha de {usuario.nome}</h3>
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
      <div className="acoes-painel">
        <Button type="submit" className="botao-principal" isDisabled={enviando}>
          {enviando ? 'Redefinindo…' : 'Redefinir senha'}
        </Button>
        <Button className="botao-secundario" onPress={onFechar}>
          Fechar
        </Button>
      </div>
    </form>
  );
}

function modosIniciais(): Record<Modulo, Modo> {
  return { painel: 'cargo', rotina: 'cargo', conferencia: 'cargo', gestao: 'cargo', ajustes: 'cargo' };
}

function modoDaLinha(linha: LinhaExcecao): Modo {
  const valores = [linha.criar, linha.ler, linha.editar, linha.excluir];
  if (valores.every((v) => v === true)) return 'permitir';
  if (valores.every((v) => v === false)) return 'negar';
  return 'cargo';
}

export function ExcecoesUsuario({ usuario, onFechar }: { readonly usuario: UsuarioAlvo; readonly onFechar: () => void }) {
  const [modos, setModos] = useState<Record<Modulo, Modo>>(modosIniciais);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    setCarregando(true);
    const { data, error } = await supabase
      .from('excecoes_permissao_usuario')
      .select('modulo, criar, ler, editar, excluir')
      .eq('usuario_id', usuario.id);
    if (error) {
      setErro('Não foi possível carregar as exceções desta pessoa.');
      setCarregando(false);
      return;
    }
    const mapa = modosIniciais();
    for (const linha of (data ?? []) as LinhaExcecao[]) {
      mapa[linha.modulo] = modoDaLinha(linha);
    }
    setModos(mapa);
    setCarregando(false);
  }, [usuario.id]);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  async function alterar(modulo: Modulo, modo: Modo) {
    setErro(null);
    setSalvando(true);
    const resultado =
      modo === 'cargo'
        ? await supabase.from('excecoes_permissao_usuario').delete().eq('usuario_id', usuario.id).eq('modulo', modulo)
        : await supabase.from('excecoes_permissao_usuario').upsert(
            {
              usuario_id: usuario.id,
              modulo,
              criar: modo === 'permitir',
              ler: modo === 'permitir',
              editar: modo === 'permitir',
              excluir: modo === 'permitir',
            },
            { onConflict: 'usuario_id,modulo' },
          );
    setSalvando(false);
    if (resultado.error) {
      setErro('Não foi possível salvar esta exceção. Confira se você pode editar Ajustes.');
      await carregar();
      return;
    }
    setModos((atual) => ({ ...atual, [modulo]: modo }));
  }

  return (
    <div className="painel-usuario">
      <h3 className="section-title">Exceções de {usuario.nome}</h3>
      <p className="texto-suave">
        Cada módulo pode seguir o cargo, ser liberado por completo (criar, ler, editar e excluir) ou bloqueado por completo.
      </p>
      {carregando && <p className="texto-suave">Carregando…</p>}
      {!carregando &&
        MODULOS.map((m) => (
          <label key={m.id} className="campo">
            <span className="campo-rotulo">{m.nome}</span>
            <select
              className="campo-entrada"
              value={modos[m.id]}
              disabled={salvando}
              onChange={(e) => void alterar(m.id, e.target.value as Modo)}
            >
              <option value="cargo">Seguir o cargo</option>
              <option value="permitir">Permitir tudo</option>
              <option value="negar">Bloquear tudo</option>
            </select>
          </label>
        ))}
      {erro && (
        <p role="alert" className="campo-erro">
          {erro}
        </p>
      )}
      <div className="acoes-painel">
        <Button className="botao-secundario" onPress={onFechar}>
          Fechar
        </Button>
      </div>
    </div>
  );
}
