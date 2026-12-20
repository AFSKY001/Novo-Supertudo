import { useCallback, useEffect, useState } from 'react';
import { Button, Checkbox } from 'react-aria-components';
import { supabase } from '../lib/supabase';

const MODULOS = [
  { id: 'painel', nome: 'Painel' },
  { id: 'rotina', nome: 'Rotina' },
  { id: 'conferencia', nome: 'Conferência' },
  { id: 'gestao', nome: 'Gestão' },
  { id: 'ajustes', nome: 'Ajustes' },
] as const;

type Modulo = (typeof MODULOS)[number]['id'];
type Alcance = 'organizacao' | 'setores' | 'atribuidos' | 'criados_por_mim';
type Acao = 'criar' | 'ler' | 'editar' | 'excluir';

interface Regra {
  criar: boolean;
  ler: boolean;
  editar: boolean;
  excluir: boolean;
  alcance: Alcance;
}

interface CargoOpcao {
  readonly id: string;
  readonly nome: string;
  readonly nivel: string;
}

const ACOES: readonly { valor: Acao; rotulo: string }[] = [
  { valor: 'criar', rotulo: 'Criar' },
  { valor: 'ler', rotulo: 'Ler' },
  { valor: 'editar', rotulo: 'Editar' },
  { valor: 'excluir', rotulo: 'Excluir' },
];

const ALCANCES: readonly { valor: Alcance; rotulo: string }[] = [
  { valor: 'organizacao', rotulo: 'Organização toda' },
  { valor: 'setores', rotulo: 'Setores selecionados' },
  { valor: 'atribuidos', rotulo: 'Atribuídos a mim' },
  { valor: 'criados_por_mim', rotulo: 'Criados por mim' },
];

function regrasIniciais(): Record<Modulo, Regra> {
  const base: Regra = { criar: false, ler: false, editar: false, excluir: false, alcance: 'organizacao' };
  return {
    painel: { ...base },
    rotina: { ...base },
    conferencia: { ...base },
    gestao: { ...base },
    ajustes: { ...base },
  };
}

export function PermissoesCargos() {
  const [cargos, setCargos] = useState<CargoOpcao[]>([]);
  const [cargoId, setCargoId] = useState('');
  const [regras, setRegras] = useState<Record<Modulo, Regra>>(regrasIniciais);
  const [carregando, setCarregando] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState<{ tipo: 'erro' | 'ok'; texto: string } | null>(null);

  useEffect(() => {
    async function carregarCargos() {
      const { data } = await supabase.from('cargos').select('id, nome, nivel').is('deleted_at', null).order('nome');
      setCargos((data ?? []) as CargoOpcao[]);
    }
    void carregarCargos();
  }, []);

  const carregarRegras = useCallback(async (id: string) => {
    setCarregando(true);
    setMensagem(null);
    const { data, error } = await supabase
      .from('permissoes_cargo')
      .select('modulo, criar, ler, editar, excluir, alcance')
      .eq('cargo_id', id);
    if (error) {
      setMensagem({ tipo: 'erro', texto: 'Não foi possível carregar as permissões deste cargo.' });
      setCarregando(false);
      return;
    }
    const mapa = regrasIniciais();
    for (const linha of (data ?? []) as ({ modulo: Modulo } & Regra)[]) {
      mapa[linha.modulo] = {
        criar: linha.criar,
        ler: linha.ler,
        editar: linha.editar,
        excluir: linha.excluir,
        alcance: linha.alcance,
      };
    }
    setRegras(mapa);
    setCarregando(false);
  }, []);

  useEffect(() => {
    if (cargoId) void carregarRegras(cargoId);
  }, [cargoId, carregarRegras]);

  function alterar(modulo: Modulo, parte: Partial<Regra>) {
    setRegras((atual) => ({ ...atual, [modulo]: { ...atual[modulo], ...parte } }));
  }

  const cargoSelecionado = cargos.find((c) => c.id === cargoId);
  const adminSemAjustes = cargoSelecionado?.nivel === 'administrador' && !regras.ajustes.editar;

  async function salvar() {
    if (!cargoId || adminSemAjustes) return;
    setSalvando(true);
    setMensagem(null);
    const linhas = MODULOS.map((m) => ({ cargo_id: cargoId, modulo: m.id, ...regras[m.id] }));
    const { error } = await supabase.from('permissoes_cargo').upsert(linhas, { onConflict: 'cargo_id,modulo' });
    setSalvando(false);
    if (error) {
      setMensagem({ tipo: 'erro', texto: 'Não foi possível salvar. Confira se você pode editar Ajustes.' });
      return;
    }
    setMensagem({ tipo: 'ok', texto: 'Permissões salvas.' });
  }

  return (
    <div className="ajustes-bloco">
      <h2 className="section-title">Permissões por cargo</h2>
      <label className="campo">
        <span className="campo-rotulo">Cargo</span>
        <select className="campo-entrada" value={cargoId} onChange={(e) => setCargoId(e.target.value)} disabled={salvando}>
          <option value="">Selecione um cargo</option>
          {cargos.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}
        </select>
      </label>

      {cargoId && carregando && <p className="texto-suave">Carregando permissões…</p>}

      {cargoId && !carregando && (
        <>
          {MODULOS.map((m) => (
            <fieldset key={m.id} className="permissao-modulo">
              <legend className="permissao-titulo">{m.nome}</legend>
              <div className="permissao-acoes">
                {ACOES.map((a) => (
                  <Checkbox
                    key={a.valor}
                    className="permissao-caixa"
                    isSelected={regras[m.id][a.valor]}
                    onChange={(valor: boolean) => alterar(m.id, { [a.valor]: valor } as Partial<Regra>)}
                    isDisabled={salvando}
                  >
                    <span className="caixa-indicador" aria-hidden="true" />
                    {a.rotulo}
                  </Checkbox>
                ))}
              </div>
              <label className="campo">
                <span className="campo-rotulo">Alcance dos dados</span>
                <select
                  className="campo-entrada"
                  value={regras[m.id].alcance}
                  onChange={(e) => alterar(m.id, { alcance: e.target.value as Alcance })}
                  disabled={salvando}
                >
                  {ALCANCES.map((x) => (
                    <option key={x.valor} value={x.valor}>
                      {x.rotulo}
                    </option>
                  ))}
                </select>
              </label>
            </fieldset>
          ))}

          <p className="texto-suave">
            O alcance por setor e por responsável é gravado agora e passa a valer junto com cada módulo.
          </p>

          {adminSemAjustes && (
            <p role="alert" className="campo-erro">
              O cargo Administrador precisa manter a permissão de Editar em Ajustes.
            </p>
          )}
          {mensagem && (
            <p role={mensagem.tipo === 'erro' ? 'alert' : 'status'} className={mensagem.tipo === 'erro' ? 'campo-erro' : 'campo-sucesso'}>
              {mensagem.texto}
            </p>
          )}
          <Button className="botao-principal" onPress={() => void salvar()} isDisabled={salvando || adminSemAjustes}>
            {salvando ? 'Salvando…' : 'Salvar permissões'}
          </Button>
        </>
      )}
    </div>
  );
}
