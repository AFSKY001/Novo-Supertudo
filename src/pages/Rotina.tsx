import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useAuth } from '../auth/AuthContext';
import { supabase } from '../lib/supabase';

type Recorrencia =
  | { tipo: 'diaria' }
  | { tipo: 'semanal'; dias: number[] }
  | { tipo: 'mensal'; dia_mes: number }
  | { tipo: 'data'; data: string }
  | { tipo: 'intervalo'; de: string; ate: string };

interface AtividadeLinha {
  readonly id: string;
  readonly titulo: string;
  readonly instrucoes: string;
  readonly exige_foto: boolean;
  readonly limite_horario: string | null;
  readonly recorrencia: Recorrencia;
  readonly ativo: boolean;
}

interface ModeloLinha {
  readonly id: string;
  readonly nome: string;
  readonly descricao: string;
  readonly ativo: boolean;
  readonly atividades: readonly AtividadeLinha[];
}

interface OcorrenciaLinha {
  readonly id: string;
  readonly status: 'pendente' | 'concluida' | 'dispensada';
  readonly data: string;
  readonly foto_path: string | null;
  readonly justificativa: string | null;
  readonly usuario: { readonly nome: string } | null;
  readonly atividade: { readonly titulo: string; readonly instrucoes: string; readonly exige_foto: boolean; readonly limite_horario: string | null } | null;
}

const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function hojeISO(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${dia}`;
}

function descreverRecorrencia(r: Recorrencia): string {
  switch (r.tipo) {
    case 'diaria':
      return 'Todos os dias';
    case 'semanal':
      return 'Semanal: ' + r.dias.map((d) => DIAS[d]).join(', ');
    case 'mensal':
      return `Mensal: dia ${r.dia_mes}`;
    case 'data':
      return `Data única: ${r.data}`;
    case 'intervalo':
      return `De ${r.de} até ${r.ate}`;
  }
}

async function mensagem(erro: unknown, padrao: string): Promise<string> {
  const texto = (erro as { message?: string } | null)?.message;
  return texto && !texto.toLowerCase().includes('fetch') ? texto : padrao;
}

// ---------- Aba Hoje: execução e pendências ----------

interface LinhaProps {
  readonly item: OcorrenciaLinha;
  readonly podeConcluir: boolean;
  readonly podeDispensar: boolean;
  readonly onConcluir: (item: OcorrenciaLinha, arquivo: File | null) => void;
  readonly onDispensar: (item: OcorrenciaLinha, justificativa: string) => void;
}

function Linha({ item, podeConcluir, podeDispensar, onConcluir, onDispensar }: LinhaProps) {
  const [justificativa, setJustificativa] = useState('');
  const [arquivo, setArquivo] = useState<File | null>(null);
  const concluida = item.status === 'concluida';
  const dispensada = item.status === 'dispensada';
  return (
    <li className="painel-card">
      <h3 className="painel-card-titulo">{item.atividade?.titulo}</h3>
      <p className="texto-suave">
        {item.usuario?.nome} · {item.data}
        {item.atividade?.limite_horario ? ` · até ${item.atividade.limite_horario.slice(0, 5)}` : ''}
      </p>
      {item.atividade?.instrucoes && <p>{item.atividade.instrucoes}</p>}
      {concluida && <p role="status">Concluída{item.foto_path ? ' com foto' : ''}.</p>}
      {dispensada && <p role="status">Dispensada: {item.justificativa}</p>}
      {item.status === 'pendente' && (
        <div className="acoes-painel">
          {podeConcluir && (
            <>
              {item.atividade?.exige_foto && (
                <label className="campo">
                  <span className="campo-rotulo">Foto obrigatória</span>
                  <input type="file" accept="image/*" capture="environment" onChange={(e) => setArquivo(e.target.files?.[0] ?? null)} />
                </label>
              )}
              <button type="button" className="botao-principal" onClick={() => onConcluir(item, arquivo)}>
                Concluir
              </button>
            </>
          )}
          {podeDispensar && (
            <>
              <label className="campo">
                <span className="campo-rotulo">Justificativa para dispensar</span>
                <input className="campo-entrada" value={justificativa} onChange={(e) => setJustificativa(e.target.value)} />
              </label>
              <button type="button" className="botao-secundario" onClick={() => onDispensar(item, justificativa)}>
                Dispensar
              </button>
            </>
          )}
        </div>
      )}
    </li>
  );
}


function Hoje({ podeConcluir, podeDispensar }: { readonly podeConcluir: boolean; readonly podeDispensar: boolean }) {
  const [itens, setItens] = useState<readonly OcorrenciaLinha[]>([]);
  const [pendencias, setPendencias] = useState<readonly OcorrenciaLinha[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);
  const hoje = hojeISO();

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    const { error: erroGerar } = await supabase.rpc('gerar_ocorrencias', { p_data: hoje });
    if (erroGerar) setErro(await mensagem(erroGerar, 'Não foi possível preparar as atividades de hoje.'));
    const colunas = 'id, status, data, foto_path, justificativa, usuario:usuarios(nome), atividade:rotina_atividades(titulo, instrucoes, exige_foto, limite_horario)';
    const [hojeRes, pendRes] = await Promise.all([
      supabase.from('rotina_ocorrencias').select(colunas).eq('data', hoje).order('id'),
      supabase.from('rotina_ocorrencias').select(colunas).eq('status', 'pendente').lt('data', hoje).order('data'),
    ]);
    if (hojeRes.error || pendRes.error) setErro('Não foi possível carregar a Rotina.');
    setItens((hojeRes.data ?? []) as unknown as OcorrenciaLinha[]);
    setPendencias((pendRes.data ?? []) as unknown as OcorrenciaLinha[]);
    setCarregando(false);
  }, [hoje]);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  async function concluir(item: OcorrenciaLinha, arquivo: File | null) {
    setErro(null);
    let caminho: string | null = null;
    if (item.atividade?.exige_foto) {
      if (!arquivo) {
        setErro('Esta atividade exige foto antes da conclusão.');
        return;
      }
      caminho = `${item.id}/${Date.now()}-${arquivo.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const { error: erroUpload } = await supabase.storage.from('rotina-fotos').upload(caminho, arquivo);
      if (erroUpload) {
        setErro('Não foi possível enviar a foto. Tente novamente.');
        return;
      }
    }
    const { error } = await supabase.rpc('concluir_ocorrencia', { p_id: item.id, p_foto_path: caminho });
    if (error) {
      setErro(await mensagem(error, 'Não foi possível concluir esta atividade.'));
      return;
    }
    await carregar();
  }

  async function dispensar(item: OcorrenciaLinha, justificativa: string) {
    setErro(null);
    const { error } = await supabase.rpc('dispensar_ocorrencia', { p_id: item.id, p_justificativa: justificativa });
    if (error) {
      setErro(await mensagem(error, 'Não foi possível dispensar esta atividade.'));
      return;
    }
    await carregar();
  }

  return (
    <section className="painel">
      <h2 className="section-title">Atividades de hoje</h2>
      {erro && (
        <p role="alert" className="campo-erro">
          {erro}
        </p>
      )}
      {carregando && <p className="texto-suave">Carregando…</p>}
      {!carregando && itens.length === 0 && <p className="texto-suave">Nenhuma atividade prevista para hoje.</p>}
      <ul className="painel-grade">
        {itens.map((item) => (
          <Linha key={item.id} item={item} podeConcluir={podeConcluir} podeDispensar={podeDispensar} onConcluir={concluir} onDispensar={dispensar} />
        ))}
      </ul>

      <h2 className="section-title">Pendências de dias anteriores</h2>
      {!carregando && pendencias.length === 0 && <p className="texto-suave">Nenhuma pendência.</p>}
      <ul className="painel-grade">
        {pendencias.map((item) => (
          <Linha key={item.id} item={item} podeConcluir={podeConcluir} podeDispensar={podeDispensar} onConcluir={concluir} onDispensar={dispensar} />
        ))}
      </ul>
    </section>
  );
}

// ---------- Aba Modelos: criar modelos e atribuir ----------

function Modelos() {
  const { perfil } = useAuth();
  const [modelos, setModelos] = useState<readonly ModeloLinha[]>([]);
  const [pessoas, setPessoas] = useState<readonly { id: string; nome: string }[]>([]);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>(null);
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [titulo, setTitulo] = useState('');
  const [instrucoes, setInstrucoes] = useState('');
  const [exigeFoto, setExigeFoto] = useState(false);
  const [limite, setLimite] = useState('');
  const [tipo, setTipo] = useState<'diaria' | 'semanal' | 'mensal' | 'data' | 'intervalo'>('diaria');
  const [dias, setDias] = useState<number[]>([1, 2, 3, 4, 5]);
  const [diaMes, setDiaMes] = useState(1);
  const [dataUnica, setDataUnica] = useState(hojeISO());
  const [de, setDe] = useState(hojeISO());
  const [ate, setAte] = useState(hojeISO());
  const [rascunhoAtiv, setRascunhoAtiv] = useState<{ titulo: string; instrucoes: string; exige_foto: boolean; limite: string; recorrencia: Recorrencia }[]>([]);
  const [modeloAtribuir, setModeloAtribuir] = useState('');
  const [pessoaAtribuir, setPessoaAtribuir] = useState('');
  const [inicioAtribuir, setInicioAtribuir] = useState(hojeISO());

  const carregar = useCallback(async () => {
    const [mRes, pRes] = await Promise.all([
      supabase
        .from('rotina_modelos')
        .select('id, nome, descricao, ativo, atividades:rotina_atividades(id, titulo, instrucoes, exige_foto, limite_horario, recorrencia, ativo)')
        .is('deleted_at', null)
        .order('nome'),
      supabase.from('usuarios').select('id, nome').eq('ativo', true).order('nome'),
    ]);
    if (mRes.error) setErro('Não foi possível carregar os modelos.');
    setModelos((mRes.data ?? []) as unknown as ModeloLinha[]);
    setPessoas((pRes.data ?? []) as { id: string; nome: string }[]);
  }, []);

  useEffect(() => {
    void carregar();
  }, [carregar]);

  function recorrenciaAtual(): Recorrencia | null {
    switch (tipo) {
      case 'diaria':
        return { tipo: 'diaria' };
      case 'semanal':
        return dias.length ? { tipo: 'semanal', dias } : null;
      case 'mensal':
        return { tipo: 'mensal', dia_mes: diaMes };
      case 'data':
        return { tipo: 'data', data: dataUnica };
      case 'intervalo':
        return de <= ate ? { tipo: 'intervalo', de, ate } : null;
    }
  }

  function adicionarAtividade() {
    setErro(null);
    const r = recorrenciaAtual();
    if (!titulo.trim()) return setErro('Informe o título da atividade.');
    if (!r) return setErro('Escolha uma recorrência válida (dias da semana ou período).');
    setRascunhoAtiv((lista) => [...lista, { titulo: titulo.trim(), instrucoes: instrucoes.trim(), exige_foto: exigeFoto, limite, recorrencia: r }]);
    setTitulo('');
    setInstrucoes('');
    setExigeFoto(false);
    setLimite('');
  }

  async function salvarModelo(evento: FormEvent) {
    evento.preventDefault();
    setErro(null);
    setSucesso(null);
    if (!nome.trim()) return setErro('Informe o nome do modelo.');
    if (rascunhoAtiv.length === 0) return setErro('Adicione ao menos uma atividade.');
    const { data: novo, error } = await supabase
      .from('rotina_modelos')
      .insert({ nome: nome.trim(), descricao: descricao.trim(), criado_por: perfil?.id })
      .select('id')
      .single();
    if (error || !novo) return setErro(await mensagem(error, 'Não foi possível criar o modelo.'));
    const { error: erroAtiv } = await supabase.from('rotina_atividades').insert(
      rascunhoAtiv.map((a, i) => ({
        modelo_id: novo.id,
        ordem: i,
        titulo: a.titulo,
        instrucoes: a.instrucoes,
        exige_foto: a.exige_foto,
        limite_horario: a.limite || null,
        recorrencia: a.recorrencia,
      })),
    );
    if (erroAtiv) return setErro('O modelo foi criado, mas as atividades não foram salvas. Edite o modelo e tente de novo.');
    setNome('');
    setDescricao('');
    setRascunhoAtiv([]);
    setSucesso('Modelo criado.');
    await carregar();
  }

  async function atribuir(evento: FormEvent) {
    evento.preventDefault();
    setErro(null);
    setSucesso(null);
    if (!modeloAtribuir || !pessoaAtribuir) return setErro('Escolha o modelo e a pessoa.');
    const { error } = await supabase.from('rotina_atribuicoes').insert({
      modelo_id: modeloAtribuir,
      usuario_id: pessoaAtribuir,
      data_inicio: inicioAtribuir,
      criado_por: perfil?.id,
    });
    if (error) return setErro(await mensagem(error, 'Não foi possível atribuir o modelo.'));
    setSucesso('Modelo atribuído. As atividades aparecem em Hoje conforme a recorrência.');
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

      <h2 className="section-title">Modelos existentes</h2>
      {modelos.length === 0 && <p className="texto-suave">Nenhum modelo cadastrado.</p>}
      <ul className="painel-grade">
        {modelos.map((m) => (
          <li key={m.id} className="painel-card">
            <h3 className="painel-card-titulo">{m.nome}</h3>
            {m.descricao && <p className="texto-suave">{m.descricao}</p>}
            <ul>
              {m.atividades
                .filter((a) => a.ativo)
                .map((a) => (
                  <li key={a.id}>
                    {a.titulo} — {descreverRecorrencia(a.recorrencia)}
                    {a.exige_foto ? ' · foto obrigatória' : ''}
                  </li>
                ))}
            </ul>
          </li>
        ))}
      </ul>

      <form className="painel-usuario formulario" onSubmit={salvarModelo}>
        <h2 className="section-title">Novo modelo</h2>
        <label className="campo">
          <span className="campo-rotulo">Nome do modelo</span>
          <input className="campo-entrada" value={nome} onChange={(e) => setNome(e.target.value)} />
        </label>
        <label className="campo">
          <span className="campo-rotulo">Descrição</span>
          <input className="campo-entrada" value={descricao} onChange={(e) => setDescricao(e.target.value)} />
        </label>

        <h3 className="section-title">Adicionar atividade</h3>
        <label className="campo">
          <span className="campo-rotulo">Título</span>
          <input className="campo-entrada" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
        </label>
        <label className="campo">
          <span className="campo-rotulo">Instruções</span>
          <input className="campo-entrada" value={instrucoes} onChange={(e) => setInstrucoes(e.target.value)} />
        </label>
        <label className="campo">
          <span className="campo-rotulo">Horário limite (opcional)</span>
          <input className="campo-entrada" type="time" value={limite} onChange={(e) => setLimite(e.target.value)} />
        </label>
        <label className="campo">
          <input type="checkbox" checked={exigeFoto} onChange={(e) => setExigeFoto(e.target.checked)} /> Exige foto
        </label>
        <label className="campo">
          <span className="campo-rotulo">Recorrência</span>
          <select className="campo-entrada" value={tipo} onChange={(e) => setTipo(e.target.value as typeof tipo)}>
            <option value="diaria">Todos os dias</option>
            <option value="semanal">Dias da semana</option>
            <option value="mensal">Dia do mês</option>
            <option value="data">Data única</option>
            <option value="intervalo">Período</option>
          </select>
        </label>
        {tipo === 'semanal' && (
          <fieldset className="campo">
            <legend className="campo-rotulo">Dias</legend>
            {DIAS.map((d, i) => (
              <label key={d}>
                <input
                  type="checkbox"
                  checked={dias.includes(i)}
                  onChange={(e) => setDias((atual) => (e.target.checked ? [...atual, i].sort() : atual.filter((x) => x !== i)))}
                />{' '}
                {d}
              </label>
            ))}
          </fieldset>
        )}
        {tipo === 'mensal' && (
          <label className="campo">
            <span className="campo-rotulo">Dia do mês</span>
            <input className="campo-entrada" type="number" min={1} max={31} value={diaMes} onChange={(e) => setDiaMes(Number(e.target.value))} />
          </label>
        )}
        {tipo === 'data' && (
          <label className="campo">
            <span className="campo-rotulo">Data</span>
            <input className="campo-entrada" type="date" value={dataUnica} onChange={(e) => setDataUnica(e.target.value)} />
          </label>
        )}
        {tipo === 'intervalo' && (
          <div className="acoes-painel">
            <label className="campo">
              <span className="campo-rotulo">De</span>
              <input className="campo-entrada" type="date" value={de} onChange={(e) => setDe(e.target.value)} />
            </label>
            <label className="campo">
              <span className="campo-rotulo">Até</span>
              <input className="campo-entrada" type="date" value={ate} onChange={(e) => setAte(e.target.value)} />
            </label>
          </div>
        )}
        <button type="button" className="botao-secundario" onClick={adicionarAtividade}>
          Adicionar atividade ao modelo
        </button>

        {rascunhoAtiv.length > 0 && (
          <ul>
            {rascunhoAtiv.map((a, i) => (
              <li key={i}>
                {a.titulo} — {descreverRecorrencia(a.recorrencia)}
              </li>
            ))}
          </ul>
        )}
        <div className="acoes-painel">
          <button type="submit" className="botao-principal">
            Salvar modelo
          </button>
        </div>
      </form>

      <form className="painel-usuario formulario" onSubmit={atribuir}>
        <h2 className="section-title">Atribuir modelo a uma pessoa</h2>
        <label className="campo">
          <span className="campo-rotulo">Modelo</span>
          <select className="campo-entrada" value={modeloAtribuir} onChange={(e) => setModeloAtribuir(e.target.value)}>
            <option value="">Escolha…</option>
            {modelos.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nome}
              </option>
            ))}
          </select>
        </label>
        <label className="campo">
          <span className="campo-rotulo">Pessoa</span>
          <select className="campo-entrada" value={pessoaAtribuir} onChange={(e) => setPessoaAtribuir(e.target.value)}>
            <option value="">Escolha…</option>
            {pessoas.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nome}
              </option>
            ))}
          </select>
        </label>
        <label className="campo">
          <span className="campo-rotulo">Começa em</span>
          <input className="campo-entrada" type="date" value={inicioAtribuir} onChange={(e) => setInicioAtribuir(e.target.value)} />
        </label>
        <div className="acoes-painel">
          <button type="submit" className="botao-principal">
            Atribuir
          </button>
        </div>
      </form>
    </section>
  );
}

// ---------- Tela ----------

export function Rotina() {
  const { perfil } = useAuth();
  const [aba, setAba] = useState<'hoje' | 'modelos'>('hoje');
  const [permissoes, setPermissoes] = useState({ criar: false, editar: false, ler: false });

  useEffect(() => {
    void (async () => {
      const acao = async (a: string) => {
        const { data } = await supabase.rpc('tem_permissao', { p_modulo: 'rotina', p_acao: a });
        return data === true;
      };
      const [criar, editar, ler] = await Promise.all([acao('criar'), acao('editar'), acao('ler')]);
      setPermissoes({ criar, editar, ler });
    })();
  }, []);

  const podeGerenciar = permissoes.criar || permissoes.editar;
  const podeDispensar =
    permissoes.editar && (!!perfil?.administradorMaster || perfil?.cargoNivel === 'gerente' || perfil?.cargoNivel === 'administrador');

  return (
    <section aria-labelledby="rotina-titulo">
      <h1 id="rotina-titulo" className="page-title">
        Rotina
      </h1>
      {podeGerenciar && (
        <div className="acoes-painel" role="tablist">
          <button type="button" role="tab" aria-selected={aba === 'hoje'} className={aba === 'hoje' ? 'botao-principal' : 'botao-secundario'} onClick={() => setAba('hoje')}>
            Hoje
          </button>
          <button type="button" role="tab" aria-selected={aba === 'modelos'} className={aba === 'modelos' ? 'botao-principal' : 'botao-secundario'} onClick={() => setAba('modelos')}>
            Modelos
          </button>
        </div>
      )}
      {aba === 'hoje' || !podeGerenciar ? (
        <Hoje podeConcluir={permissoes.editar} podeDispensar={podeDispensar} />
      ) : (
        <Modelos />
      )}
    </section>
  );
}
