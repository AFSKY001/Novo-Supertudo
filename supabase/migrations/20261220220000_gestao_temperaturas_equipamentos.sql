-- Gestão > Temperaturas e equipamentos (aplicada em 20/12/2026).
set search_path = novo_supertudo, public;

create table novo_supertudo.gestao_equipamentos (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (length(trim(nome)) between 1 and 120),
  identificacao text not null default '',
  categoria text not null check (categoria in ('refrigerador', 'congelador', 'camara', 'outro')),
  limite_ideal numeric(6,2) not null check (limite_ideal between -60 and 60),
  limite_toleravel numeric(6,2) not null check (limite_toleravel between -60 and 60),
  ativo boolean not null default true,
  criado_por uuid references novo_supertudo.usuarios(id),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  deleted_at timestamptz,
  constraint limite_toleravel_maior check (limite_toleravel > limite_ideal)
);

create table novo_supertudo.gestao_temperaturas (
  id uuid primary key default gen_random_uuid(),
  equipamento_id uuid not null references novo_supertudo.gestao_equipamentos(id),
  data date not null default (now() at time zone 'America/Sao_Paulo')::date,
  hora time not null default (now() at time zone 'America/Sao_Paulo')::time,
  valor numeric(6,2) not null check (valor between -80 and 80),
  status text not null check (status in ('ok', 'atencao', 'risco')),
  registrado_por uuid references novo_supertudo.usuarios(id),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index gestao_temperaturas_data on novo_supertudo.gestao_temperaturas (data, equipamento_id);

-- Classifica a medição no servidor: até o ideal = ok; acima do ideal e até o tolerável = atenção; acima do tolerável = risco.
create or replace function novo_supertudo.gestao_classificar_temperatura()
returns trigger
language plpgsql
security definer
set search_path = novo_supertudo, public
as $$
declare
  v_ideal numeric;
  v_toleravel numeric;
  v_ativo boolean;
begin
  select limite_ideal, limite_toleravel, ativo into v_ideal, v_toleravel, v_ativo
  from novo_supertudo.gestao_equipamentos where id = new.equipamento_id and deleted_at is null;
  if not found then
    raise exception 'Equipamento não encontrado.';
  end if;
  if not v_ativo then
    raise exception 'Este equipamento está inativo.';
  end if;
  if new.valor <= v_ideal then
    new.status := 'ok';
  elsif new.valor <= v_toleravel then
    new.status := 'atencao';
  else
    new.status := 'risco';
  end if;
  return new;
end
$$;

create trigger gestao_temperaturas_classificar before insert or update of valor, equipamento_id on novo_supertudo.gestao_temperaturas
  for each row execute function novo_supertudo.gestao_classificar_temperatura();
create trigger auditar_gestao_equipamentos after insert or update or delete on novo_supertudo.gestao_equipamentos for each row execute function novo_supertudo.registrar_auditoria();
create trigger auditar_gestao_temperaturas after insert or update or delete on novo_supertudo.gestao_temperaturas for each row execute function novo_supertudo.registrar_auditoria();
create trigger gestao_equipamentos_atualizado before update on novo_supertudo.gestao_equipamentos for each row execute function novo_supertudo.definir_atualizado_em();
create trigger gestao_temperaturas_atualizado before update on novo_supertudo.gestao_temperaturas for each row execute function novo_supertudo.definir_atualizado_em();

alter table novo_supertudo.gestao_equipamentos enable row level security;
alter table novo_supertudo.gestao_temperaturas enable row level security;

create policy gestao_equipamentos_ler on novo_supertudo.gestao_equipamentos for select
  using (novo_supertudo.usuario_atual_ativo() and novo_supertudo.tem_permissao('gestao', 'ler'));
create policy gestao_equipamentos_criar on novo_supertudo.gestao_equipamentos for insert
  with check (novo_supertudo.tem_permissao('gestao', 'criar'));
create policy gestao_equipamentos_editar on novo_supertudo.gestao_equipamentos for update
  using (novo_supertudo.tem_permissao('gestao', 'editar'))
  with check (novo_supertudo.tem_permissao('gestao', 'editar'));

create policy gestao_temperaturas_ler on novo_supertudo.gestao_temperaturas for select
  using (novo_supertudo.usuario_atual_ativo() and novo_supertudo.tem_permissao('gestao', 'ler'));
create policy gestao_temperaturas_criar on novo_supertudo.gestao_temperaturas for insert
  with check (novo_supertudo.tem_permissao('gestao', 'criar'));
create policy gestao_temperaturas_editar on novo_supertudo.gestao_temperaturas for update
  using (novo_supertudo.tem_permissao('gestao', 'editar'))
  with check (novo_supertudo.tem_permissao('gestao', 'editar'));

revoke all on novo_supertudo.gestao_equipamentos, novo_supertudo.gestao_temperaturas from anon;
grant select, insert, update on novo_supertudo.gestao_equipamentos, novo_supertudo.gestao_temperaturas to authenticated;
