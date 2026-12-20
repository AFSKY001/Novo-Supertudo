import { useState, type FormEvent } from 'react';
import { Button, Input, Label, TextField } from 'react-aria-components';
import { useAuth } from '../auth/AuthContext';
import { supabase } from '../lib/supabase';

export function TrocarSenha() {
  const { perfil, recarregarPerfil, sair } = useAuth();
  const [nova, setNova] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);

  async function salvar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro(null);
    if (nova.length < 8 || nova.length > 128) {
      setErro('A nova senha deve ter de 8 a 128 caracteres.');
      return;
    }
    if (nova !== confirmacao) {
      setErro('A confirmação não é igual à nova senha.');
      return;
    }
    setSalvando(true);
    const { error } = await supabase.auth.updateUser({ password: nova });
    if (error) {
      setSalvando(false);
      setErro('Não foi possível trocar a senha. Tente novamente.');
      return;
    }
    const { error: erroConclusao } = await supabase.rpc('concluir_troca_senha');
    if (erroConclusao) {
      setSalvando(false);
      setErro('A senha foi trocada, mas não foi possível concluir. Tente novamente.');
      return;
    }
    await recarregarPerfil();
    setSalvando(false);
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={salvar}>
        <h1 className="page-title">Criar sua senha</h1>
        <p className="texto-suave">
          Olá, {perfil?.nome}. Por segurança, defina uma senha pessoal antes de continuar.
        </p>
        <TextField className="campo" type="password" value={nova} onChange={setNova} isDisabled={salvando}>
          <Label className="campo-rotulo">Nova senha</Label>
          <Input className="campo-entrada" autoComplete="new-password" />
        </TextField>
        <TextField className="campo" type="password" value={confirmacao} onChange={setConfirmacao} isDisabled={salvando}>
          <Label className="campo-rotulo">Confirme a nova senha</Label>
          <Input className="campo-entrada" autoComplete="new-password" />
        </TextField>
        {erro && (
          <p role="alert" className="campo-erro">
            {erro}
          </p>
        )}
        <Button type="submit" className="botao-principal" isDisabled={salvando}>
          {salvando ? 'Salvando…' : 'Salvar senha'}
        </Button>
        <Button className="botao-secundario" onPress={() => void sair()}>
          Sair
        </Button>
      </form>
    </main>
  );
}
