import { useState, type FormEvent } from 'react';
import { Button, Input, Label, TextField } from 'react-aria-components';
import { useAuth } from '../auth/AuthContext';

export function Entrar() {
  const { entrar } = useAuth();
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro(null);
    setEnviando(true);
    const falha = await entrar(usuario, senha);
    setEnviando(false);
    if (falha) setErro(falha);
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={enviar}>
        <h1 className="page-title">Entrar</h1>
        <TextField className="campo" value={usuario} onChange={setUsuario} isDisabled={enviando}>
          <Label className="campo-rotulo">Usuário ou e-mail</Label>
          <Input className="campo-entrada" autoComplete="username" autoCapitalize="none" spellCheck={false} />
        </TextField>
        <TextField className="campo" type="password" value={senha} onChange={setSenha} isDisabled={enviando}>
          <Label className="campo-rotulo">Senha</Label>
          <Input className="campo-entrada" autoComplete="current-password" />
        </TextField>
        {erro && (
          <p role="alert" className="campo-erro">
            {erro}
          </p>
        )}
        <Button type="submit" className="botao-principal" isDisabled={enviando}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </Button>
      </form>
    </main>
  );
}
