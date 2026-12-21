import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { supabase } from '../lib/supabase';

type Campo =
  | { readonly nome: string; readonly rotulo: string; readonly tipo: 'texto' | 'numero' | 'data' | 'textarea'; readonly obrigatorio?: boolean }
  | { readonly nome: string; readonly rotulo: string; readonly tipo: 'setor' | 'pessoa'; readonly obrigatorio?: boolean }
  | { readonly nome: string; readonly rotulo: string; readonly tipo: 'opcoes'; readonly opcoes: readonly string[]; readonly obrigatorio?: boolean };

interface Tipo {
  readonly tabela: string;
  readonly rotulo: string;
  readonly campos: readonly Campo[];
  readonly resumo: readonly string[];
}

const CAMPOS_VALOR: readonly Campo[] = [
  { nome: 'data', rotulo: 'Data', tipo: 'data', obrigatorio: true },
  { nome: 'setor_id', rotulo: 'Setor', tipo: 'setor', obrigatorio: true },
  { nome: 'produto', rotulo: 'Produto', tipo: 'texto', obrigatorio: true },
  { nome: 'codigo', rotulo: 'Código', tipo: 'texto' },
  { nome: 'quantidade', rotulo: 'Quantidade', tipo: 'numero', obrigatorio: true },
  { nome: 'valor_unitario', rotulo: 'Valor unitário (R$)', tipo: 'numero', obrigatorio: true },
  { nome: 'valor_total', rotulo: 'Valor total (R$)', tipo: 'numero', obrigatorio: true },
];

// Campos copiados do Super Tudo antigo (LB e campos próprios de cada lançamento).
export const TIPOS: readonly Tipo[] = [
  {
    tabela: 'gestao_perdas',
    rotulo: 'Perdas de perecíveis',
    campos: [...CAMPOS_VALOR, { nome: 'motivo', rotulo: 'Motivo', tipo: 'texto', obrigatorio: true }, { nome: 'responsavel_id', rotulo: 'Responsável', tipo: 'pessoa' }],
    resumo: ['produto', 'motivo', 'valor_total'],
  },
  {
    tabela: 'gestao_vencidos',
    rotulo: 'Vencidos',
    campos: [
      ...CAMPOS_VALOR,
      { nome: 'tipo_troca', rotulo: 'Tipo', tipo: 'opcoes', opcoes: ['Com troca', 'Sem troca'], obrigatorio: true },
      { nome: 'lote', rotulo: 'Lote', tipo: 'texto' },
      { nome: 'validade', rotulo: 'Validade', tipo: 'data' },
      { nome: 'responsavel_id', rotulo: 'Responsável', tipo: 'pessoa' },
    ],
    resumo: ['produto', 'tipo_troca', 'valor_total'],
  },
  {
    tabela: 'gestao_avariados_sem_troca',
    rotulo: 'Avariados sem troca',
    campos: [
      ...CAMPOS_VALOR,
      {
        nome: 'destino',
        rotulo: 'Destino',
        tipo: 'opcoes',
        opcoes: ['Transferência para consumo da padaria', 'Degustação', 'Descarte (perda)'],
        obrigatorio: true,
      },
      { nome: 'responsavel_id', rotulo: 'Responsável', tipo: 'pessoa' },
    ],
    resumo: ['produto', 'destino', 'valor_total'],
  },
  {
    tabela: 'gestao_etiquetas',
    rotulo: 'Etiquetas',
    campos: [
      { nome: 'data', rotulo: 'Data', tipo: 'data', obrigatorio: true },
      { nome: 'repositor_id', rotulo: 'Repositor', tipo: 'pessoa' },
      { nome: 'motivo', rotulo: 'Motivo', tipo: 'texto', obrigatorio: true },
      { nome: 'quantidade', rotulo: 'Quantidade de etiquetas', tipo: 'numero', obrigatorio: true },
    ],
    resumo: ['motivo', 'quantidade'],
  },
  {
    tabela: 'gestao_etiquetas_nao_colocadas',
    rotulo: 'Etiquetas não colocadas',
    campos: [
      { nome: 'data', rotulo: 'Data', tipo: 'data', obrigatorio: true },
      { nome: 'produto', rotulo: 'Produto', tipo: 'texto', obrigatorio: true },
      { nome: 'codigo', rotulo: 'Código', tipo: 'texto' },
      { nome: 'funcionario', rotulo: 'Funcionário', tipo: 'texto' },
      { nome: 'observacao', rotulo: 'Observação', tipo: 'textarea' },
    ],
    resumo: ['produto', 'funcionario', 'observacao'],
  },
];

type Registro = Record<string, string | number | null>;

async function mensagem(erro: unknown, padrao: string): Promise<string> {
  const texto = (erro as { message?: string } | null)?.message;
  return texto && !texto.toLowerCase().includes('fetch') ? texto : padrao;
}

function Formulario({ tipo, onSalvo }: { readonly tipo: Tipo; readonly onSalvo: () => void }) {
  const [valores, setValores] = useState<Record<string, string>>({});
  const [setores, setSetores] = useState<readonly { id: string; nome: string }[]>([]);
  const [pessoas, setPessoas] = useState<readonly { id: string; nome: string }[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);

  useEffect(() => {
    void (async () => {
      const [s, p] = await Promise.all([
        supabase.from('setores').select('id, nome').eq('ativo', true).is('deleted_at', null).order('nome'),
        supabase.from('usuarios').select('id, nome').eq('ativo', true).is('deleted_at', null).order('nome'),
      ]);
      setSetores((s.data ?? []) as { id: string; nome: string }[]);
      setPessoas((p.data ?? []) as { id: string; nome: string }[]);
    })();
  }, []);

  function alterar(nome: string, valor: string) {
    setValores((atual) => ({ ...atual, [nome]: valor }));
  }

  async function salvar(evento: FormEvent) {
    evento.preventDefault();
    setErro(null);
    setSucesso(null);
    const linha: Record<string, unknown> = {};
    for (const campo of tipo.campos) {
      const bruto = (valores[campo.nome] ?? '').trim();
      if (campo.obrigatorio && !bruto) return setErro(`Preencha ${campo.rotulo.toLowerCase()}.`);
      if (!bruto) continue;
      if (campo.tipo === 'numero') {
        const n = Number(bruto.replace(',', '.'));
        if (!Number.isFinite(n) || n < 0) return setErro(`${campo.rotulo}: informe um número válido.`);
        linha[campo.nome] = n;
      } else {
        linha[campo.nome] = bruto;
      }
    }
    if ('valor_unitario' in linha && 'quantidade' in linha && 'valor_total' in linha) {
      // Conferência opcional: avisa quando o total não bate com quantidade × unitário, sem bloquear.
      const esperado = Number(linha.quantidade) * Number(linha.valor_unitario);
      if (Math.abs(esperado - Number(linha.valor_total)) > 0.01) {
        setSucesso(`Registro salvo. Atenção: quantidade × valor unitário dá R$ ${esperado.toFixed(2)}.`);
      }
    }
    const { error } = await supabase.from(tipo.tabela).insert(linha);
    if (error) return setErro(await mensagem(error, 'Não foi possível salvar o lançamento.'));
    setValores({});
    setSucesso((anterior) => anterior ?? 'Lançamento salvo.');
    onSalvo();
  }

  return (
    <form className="painel-usuario formulario" onSubmit={salvar}>
      <h3 className="section-title">Novo lançamento: {tipo.rotulo}</h3>
      {tipo.campos.map((campo) => {
        const id = `${tipo.tabela}-${campo.nome}`;
        if (campo.tipo === 'setor') {
          return (
            <label key={campo.nome} className="campo">
              <span className="campo-rotulo">{campo.rotulo}</span>
              <select className="campo-entrada" value={valores[campo.nome] ?? ''} onChange={(e) => alterar(campo.nome, e.target.value)}>
                <option value="">Escolha…</option>
                {setores.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nome}
                  </option>
                ))}
              </select>
            </label>
          );
        }
        if (campo.tipo === 'pessoa') {
          return (
            <label key={campo.nome} className="campo">
              <span className="campo-rotulo">{campo.rotulo}</span>
              <select className="campo-entrada" value={valores[campo.nome] ?? ''} onChange={(e) => alterar(campo.nome, e.target.value)}>
                <option value="">Escolha…</option>
                {pessoas.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nome}
                  </option>
                ))}
              </select>
            </label>
          );
        }
        if (campo.tipo === 'opcoes') {
          return (
            <label key={campo.nome} className="campo">
              <span className="campo-rotulo">{campo.rotulo}</span>
              <select className="campo-entrada" value={valores[campo.nome] ?? ''} onChange={(e) => alterar(campo.nome, e.target.value)}>
                <option value="">Escolha…</option>
                {campo.opcoes.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
          );
        }
        if (campo.tipo === 'textarea') {
          return (
            <label key={campo.nome} className="campo">
              <span className="campo-rotulo">{campo.rotulo}</span>
              <textarea id={id} className="campo-entrada" value={valores[campo.nome] ?? ''} onChange={(e) => alterar(campo.nome, e.target.value)} />
            </label>
          );
        }
        return (
          <label key={campo.nome} className="campo">
            <span className="campo-rotulo">{campo.rotulo}</span>
            <input
              id={id}
              className="campo-entrada"
              type={campo.tipo === 'data' ? 'date' : 'text'}
              inputMode={campo.tipo === 'numero' ? 'decimal' : undefined}
              value={valores[campo.nome] ?? ''}
              onChange={(e) => alterar(campo.nome, e.target.value)}
            />
          </label>
        );
      })}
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
        <button type="submit" className="botao-principal">
          Salvar lançamento
        </button>
      </div>
    </form>
  );
}

function Lista({ tipo, atualizacao }: { readonly tipo: Tipo; readonly atualizacao: number }) {
  const [linhas, setLinhas] = useState<readonly Registro[]>([]);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = useCallback(async () => {
    const desde = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
    const { data, error } = await supabase.from(tipo.tabela).select('*').gte('data', desde).order('data', { ascending: false }).limit(200);
    if (error) setErro('Não foi possível carregar os lançamentos.');
    setLinhas((data ?? []) as Registro[]);
  }, [tipo.tabela]);

  useEffect(() => {
    void carregar();
  }, [carregar, atualizacao]);

  return (
    <div>
      <h3 className="section-title">Últimos 30 dias</h3>
      {erro && (
        <p role="alert" className="campo-erro">
          {erro}
        </p>
      )}
      {linhas.length === 0 && !erro && <p className="texto-suave">Nenhum lançamento nos últimos 30 dias.</p>}
      <ul className="painel-grade">
        {linhas.map((l) => (
          <li key={String(l.id)} className="painel-card">
            <h4 className="painel-card-titulo">{String(l.data)}</h4>
            <p className="texto-suave">{tipo.resumo.map((c) => (l[c] === null || l[c] === '' ? '—' : String(l[c]))).join(' · ')}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Lancamentos({ podeCriar }: { readonly podeCriar: boolean }) {
  const [indice, setIndice] = useState(0);
  const [atualizacao, setAtualizacao] = useState(0);
  const tipo = TIPOS[indice];

  return (
    <section className="painel">
      <div className="acoes-painel" role="tablist">
        {TIPOS.map((t, i) => (
          <button
            key={t.tabela}
            type="button"
            role="tab"
            aria-selected={i === indice}
            className={i === indice ? 'botao-principal' : 'botao-secundario'}
            onClick={() => setIndice(i)}
          >
            {t.rotulo}
          </button>
        ))}
      </div>
      {podeCriar && <Formulario key={tipo.tabela} tipo={tipo} onSalvo={() => setAtualizacao((n) => n + 1)} />}
      <Lista tipo={tipo} atualizacao={atualizacao} />
    </section>
  );
}
