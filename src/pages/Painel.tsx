import { useAuth } from '../auth/AuthContext';

type Visao = 'funcionario' | 'encarregado' | 'gerente' | 'administrador';

interface Indicador {
  readonly titulo: string;
  readonly fonte: string;
  readonly periodo: string;
  readonly definicao: string;
  readonly modulo: string;
}

// Blocos aprovados em 20/12/2026, um painel por cargo.
// Enquanto o módulo de origem não existir, o indicador aparece como aguardando.
const BLOCOS: Record<Visao, { readonly titulo: string; readonly descricao: string; readonly indicadores: readonly Indicador[] }> = {
  funcionario: {
    titulo: 'Minha execução',
    descricao: 'O que é seu hoje e o que está bloqueando.',
    indicadores: [
      {
        titulo: 'Atividades de hoje',
        fonte: 'Rotina',
        periodo: 'Hoje',
        definicao: 'Atividades previstas para você no dia e quantas foram concluídas.',
        modulo: 'Rotina',
      },
      {
        titulo: 'Bloqueios',
        fonte: 'Rotina',
        periodo: 'Hoje',
        definicao: 'Atividades que dependem de outra pessoa ou de outro setor.',
        modulo: 'Rotina',
      },
    ],
  },
  encarregado: {
    titulo: 'Equipe e pendências',
    descricao: 'Acompanhamento da equipe sob sua responsabilidade.',
    indicadores: [
      {
        titulo: 'Progresso da equipe',
        fonte: 'Rotina',
        periodo: 'Hoje',
        definicao: 'Percentual de atividades concluídas por integrante da equipe.',
        modulo: 'Rotina',
      },
      {
        titulo: 'Pendências',
        fonte: 'Rotina e Gestão',
        periodo: 'Hoje',
        definicao: 'Atividades atrasadas e lançamentos ainda não feitos da sua equipe.',
        modulo: 'Rotina e Gestão',
      },
    ],
  },
  gerente: {
    titulo: 'Tendências e setores',
    descricao: 'Situação dos setores e evolução nos últimos dias.',
    indicadores: [
      {
        titulo: 'Situação por setor',
        fonte: 'Rotina e Gestão',
        periodo: 'Últimos 7 dias',
        definicao: 'Resultado de execução e alertas de cada setor no período.',
        modulo: 'Rotina e Gestão',
      },
      {
        titulo: 'Tendência de temperaturas',
        fonte: 'Gestão (Lançamentos)',
        periodo: 'Últimos 7 dias',
        definicao: 'Medições registradas e quantas ficaram em risco.',
        modulo: 'Gestão',
      },
    ],
  },
  administrador: {
    titulo: 'Controles e alertas',
    descricao: 'Alertas do dia e controles da operação.',
    indicadores: [
      {
        titulo: 'Temperaturas em risco',
        fonte: 'Gestão (Lançamentos)',
        periodo: 'Últimos 3 dias',
        definicao: 'Medições classificadas como risco. Medições classificadas como atenção não entram neste alerta.',
        modulo: 'Gestão',
      },
      {
        titulo: 'Procedimentos não preenchidos',
        fonte: 'Rotina',
        periodo: 'Hoje',
        definicao: 'Procedimentos previstos para hoje que ainda não foram preenchidos.',
        modulo: 'Rotina',
      },
      {
        titulo: 'Ordens de refrigeração em aberto',
        fonte: 'Gestão (Lançamentos)',
        periodo: 'Atual',
        definicao: 'Ordens que ainda não foram encerradas.',
        modulo: 'Gestão',
      },
      {
        titulo: 'Avaliações baixas',
        fonte: 'Gestão (Avaliações)',
        periodo: 'Atual',
        definicao: 'Pessoas com nota abaixo de 4 em 10.',
        modulo: 'Gestão',
      },
    ],
  },
};

function visaoDoPerfil(nivel: string, master: boolean): Visao {
  if (master) return 'administrador';
  if (nivel === 'administrador' || nivel === 'gerente' || nivel === 'encarregado') return nivel;
  return 'funcionario';
}

export function Painel() {
  const { perfil } = useAuth();
  if (!perfil) return null;

  const visao = visaoDoPerfil(perfil.cargoNivel, perfil.administradorMaster);
  const bloco = BLOCOS[visao];

  return (
    <section className="painel" aria-labelledby="painel-titulo">
      <header className="painel-cabecalho">
        <h1 id="painel-titulo" className="page-title">
          Painel
        </h1>
        <p className="texto-suave">{bloco.descricao}</p>
      </header>

      <h2 className="section-title">{bloco.titulo}</h2>
      <ul className="painel-grade">
        {bloco.indicadores.map((indicador) => (
          <li key={indicador.titulo} className="painel-card">
            <h3 className="painel-card-titulo">{indicador.titulo}</h3>
            <p className="painel-card-status" role="status">
              Aguardando o módulo {indicador.modulo}. Sem dados ainda.
            </p>
            <dl className="painel-card-detalhes">
              <dt>Fonte</dt>
              <dd>{indicador.fonte}</dd>
              <dt>Período</dt>
              <dd>{indicador.periodo}</dd>
              <dt>Definição</dt>
              <dd>{indicador.definicao}</dd>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}
