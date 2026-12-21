import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { supabase } from '../lib/supabase';
import { Lancamentos } from './Lancamentos';

interface Equipamento {
  readonly id: string;
  readonly nome: string;
  readonly identificacao: string;
  readonly categoria: string;
  readonly limite_ideal: number;
  readonly limite_toleravel: number;
}

interface Medicao {
  readonly id: string;
  readonly hora: string;
  readonly valor: number;
  readonly status: 'ok' | 'atencao' | 'risco';
  readonly equipamento: { readonly nome: string } | null;
}

const ROTULO_STATUS: Record<Medicao['status'], string> = {
  ok: 'Dentro do ideal',
  atencao: 'Atenção: acima do ideal',
  risco: 'Risco: acima do tolerável',
};

const CATEGORIAS = [
  { valor: 'refrigerador', nome: 'Refrigerador' },
  { valor: 'congelador', nome: 'Congelador' },
  { valor: 'camara', nome: 'Câmara' },
  { valor: 'outro', nome: 'Outro' },
];

function hojeISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

async function mensagem(erro: unknown, padrao: string): Promise<string> {
  const texto = (erro as { message?: string } | null)?.message;
  return texto && !texto.toLowerCase().includes('fetch') ? texto : padrao;
}

function Temperaturas({ podeCriar, podeEditar }: { readonly podeCriar: boolean; readonly podeEditar: boolean }) {
  const [equipamentos, setEquipamentos] = useState<readonly Equipamento[]>([]);
  const [medicoes, setMedicoes] = useState<readonly Medicao[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [nome, setNome] = useState('');
  const [identificacao, setIdentificacao] = useState('');
  const [categoria, setCategoria] = useState('refrigerador');
  const [ideal, setIdeal] = useState('');
  const [toleravel, setToleravel] = useState('');
  const [equipamentoMedicao, setEquipamentoMedicao] = useState('');
  const [valor, setValor] = useState('');

  const carregar = useCallback(async () => {
    const [eq, med] = await Promise.all([
      supabase.from('gestao_equipamentos').select('id, nome, identificacao, categoria, limite_ideal, limite_toleravel').is('deleted_at', null).eq('ativo', true).order('nome'),
      supabase
        .from('gestao_temperaturas')
        .select('id, hora, valor, status, equipamento:gestao_equipamentos(nome)')
        .eq('data', hojeISO())
        .order('hora', { ascending: false }),
    ]);
    if (eq.error || med.error) setErro('Não foi possível carregar as temperaturas.');
    setEquipamentos((eq.data ?? []) as Equipamento[]);
    setMedicoes((med.data ?? []) as unknown as Medicao[]);
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  async function cadastrarEquipamento(evento: FormEvent) {
    evento.preventDefault();
    setErro(null);
    setSucesso(null);
    const i = Number(ideal.replace(',', '.'));
    const t = Number(toleravel.replace(',', '.'));
    if (!nome.trim()) return setErro('Informe o nome do equipamento.');
    if (!Number.isFinite(i) || !Number.isFinite(t)) return setErro('Informe os limites em °C.');
    if (t <= i) return setErro('O limite tolerável precisa ser maior que o ideal.');
    const { error } = await supabase.from('gestao_equipamentos').insert({
      nome: nome.trim(),
      identificacao: identificacao.trim(),
      categoria,
      limite_ideal: i,
      limite_toleravel: t,
    });
    if (error) return setErro(await mensagem(error, 'Não foi possível cadastrar o equipamento.'));
    setNome('');
    setIdentificacao('');
    setIdeal('');
    setToleravel('');
    setSucesso('Equipamento cadastrado.');
    await carregar();
  }

  async function registrarMedicao(evento: FormEvent) {
    evento.preventDefault();
    setErro(null);
    setSucesso(null);
    const v = Number(valor.replace(',', '.'));
    if (!equipamentoMedicao) return setErro('Escolha o equipamento.');
    if (!Number.isFinite(v)) return setErro('Informe a temperatura em °C.');
    const { data, error } = await supabase
      .from('gestao_temperaturas')
      .insert({ equipamento_id: equipamentoMedicao, valor: v })
      .select('status')
      .single();
    if (error) return setErro(await mensagem(error, 'Não foi possível registrar a medição.'));
    const status = (data as { status: Medicao['status'] }).status;
    setValor('');
    setSucesso(`Medição registrada: ${ROTULO_STATUS[status]}.`);
    await carregar();
  }

  return (
    <section className="painel">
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

      <h2 className="section-title">Medições de hoje</h2>
      {medicoes.length === 0 && <p className="texto-suave">Nenhuma medição registrada hoje.</p>}
      <ul className="painel-grade">
        {medicoes.map((m) => (
          <li key={m.id} className="painel-card">
            <h3 className="painel-card-titulo">
              {m.equipamento?.nome} · {m.valor} °C
            </h3>
            <p className="texto-suave">
              {m.hora.slice(0, 5)} · {ROTULO_STATUS[m.status]}
            </p>
          </li>
        ))}
      </ul>

      {podeCriar && (
        <form className="painel-usuario formulario" onSubmit={registrarMedicao}>
          <h2 className="section-title">Registrar temperatura</h2>
          <label className="campo">
            <span className="campo-rotulo">Equipamento</span>
            <select className="campo-entrada" value={equipamentoMedicao} onChange={(e) => setEquipamentoMedicao(e.target.value)}>
              <option value="">Escolha…</option>
              {equipamentos.map((eq) => (
                <option key={eq.id} value={eq.id}>
                  {eq.nome} (ideal até {eq.limite_ideal} °C)
                </option>
              ))}
            </select>
          </label>
          <label className="campo">
            <span className="campo-rotulo">Temperatura (°C)</span>
            <input className="campo-entrada" inputMode="decimal" value={valor} onChange={(e) => setValor(e.target.value)} />
          </label>
          <div className="acoes-painel">
            <button type="submit" className="botao-principal">
              Registrar
            </button>
          </div>
        </form>
      )}

      {podeEditar && (
        <form className="painel-usuario formulario" onSubmit={cadastrarEquipamento}>
          <h2 className="section-title">Novo equipamento</h2>
          <label className="campo">
            <span className="campo-rotulo">Nome</span>
            <input className="campo-entrada" value={nome} onChange={(e) => setNome(e.target.value)} />
          </label>
          <label className="campo">
            <span className="campo-rotulo">Identificação</span>
            <input className="campo-entrada" value={identificacao} onChange={(e) => setIdentificacao(e.target.value)} />
          </label>
          <label className="campo">
            <span className="campo-rotulo">Categoria</span>
            <select className="campo-entrada" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
              {CATEGORIAS.map((c) => (
                <option key={c.valor} value={c.valor}>
                  {c.nome}
                </option>
              ))}
            </select>
          </label>
          <label className="campo">
            <span className="campo-rotulo">Limite ideal (°C)</span>
            <input className="campo-entrada" inputMode="decimal" value={ideal} onChange={(e) => setIdeal(e.target.value)} />
          </label>
          <label className="campo">
            <span className="campo-rotulo">Limite tolerável (°C)</span>
            <input className="campo-entrada" inputMode="decimal" value={toleravel} onChange={(e) => setToleravel(e.target.value)} />
          </label>
          <div className="acoes-painel">
            <button type="submit" className="botao-principal">
              Cadastrar equipamento
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

const PENDENTES = ['Vencidos com troca (aguardando campos do antigo)', 'Avariados com troca (aguardando campos do antigo)', 'Vencidos sem troca (aguardando campos do antigo)', 'Recebimento de frios', 'Pedidos para compras', 'Movimentação', 'Avaliações', 'Equipe'];

export function Gestao() {
  const [permissoes, setPermissoes] = useState({ ler: false, criar: false, editar: false });

  useEffect(() => {
    void (async () => {
      const acao = async (a: string) => {
        const { data } = await supabase.rpc('tem_permissao', { p_modulo: 'gestao', p_acao: a });
        return data === true;
      };
      const [ler, criar, editar] = await Promise.all([acao('ler'), acao('criar'), acao('editar')]);
      setPermissoes({ ler, criar, editar });
    })();
  }, []);

  return (
    <section aria-labelledby="gestao-titulo">
      <h1 id="gestao-titulo" className="page-title">
        Gestão
      </h1>
      {permissoes.ler ? (
        <>
          <h2 className="section-title">Temperaturas</h2>
          <Temperaturas podeCriar={permissoes.criar} podeEditar={permissoes.editar} />
          <h2 className="section-title">Lançamentos</h2>
          <Lancamentos podeCriar={permissoes.criar} />
          <h2 className="section-title">Em construção</h2>
          <ul className="painel-grade">
            {PENDENTES.map((p) => (
              <li key={p} className="painel-card">
                <h3 className="painel-card-titulo">{p}</h3>
                <p className="texto-suave">Aguardando aprovação da auditoria correspondente.</p>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="texto-suave">Você não tem acesso à Gestão. Fale com o administrador.</p>
      )}
    </section>
  );
}
