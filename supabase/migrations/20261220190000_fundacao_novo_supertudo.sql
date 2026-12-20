-- Fundação do Novo-Supertudo: schema novo_supertudo, RLS, auditoria e cargos iniciais.
-- Aplicada no projeto Supabase próprio do Novo-Supertudo em 20/12/2026.
-- O login do Master é concedido em comando separado (não versionado, por conter dados pessoais).

create schema if not exists novo_supertudo;

create or replace function novo_supertudo.definir_atualizado_em()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

create table novo_supertudo.organizacao (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  nome_fantasia text,
  cnpj text,
  endereco text,
  status text not null default 'ativa' check (status in ('ativa', 'suspensa')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function novo_supertudo.garantir_organizacao_unica()
returns trigger language plpgsql set search_path = '' as $$
begin
  if exists (select 1 from novo_supertudo.organizacao) then
    raise exception 'Já existe uma organização cadastrada. O Novo-Supertudo atende uma única organização.';
  end if;
  return new;
end $$;

create trigger organizacao_unica before insert on novo_supertudo.organizacao
  for each row execute function novo_supertudo.garantir_organizacao_unica();
create trigger organizacao_atualizado before update on novo_supertudo.organizacao
  for each row execute function novo_supertudo.definir_atualizado_em();

create table novo_supertudo.setores (
  id uuid primary key default gen_random_uuid(),
  organizacao_id uuid not null references novo_supertudo.organizacao(id),
  pai_id uuid references novo_supertudo.setores(id),
  nome text not null,
  ativo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);
create trigger setores_atualizado before update on novo_supertudo.setores
  for each row execute function novo_supertudo.definir_atualizado_em();

create table novo_supertudo.cargos (
  id uuid primary key default gen_random_uuid(),
  organizacao_id uuid not null references novo_supertudo.organizacao(id),
  nome text not null,
  nivel text not null check (nivel in ('funcionario', 'encarregado', 'gerente', 'administrador')),
  ativo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);
create trigger cargos_atualizado before update on novo_supertudo.cargos
  for each row execute function novo_supertudo.definir_atualizado_em();

create table novo_supertudo.permissoes_cargo (
  cargo_id uuid not null references novo_supertudo.cargos(id) on delete cascade,
  modulo text not null check (modulo in ('painel', 'rotina', 'conferencia', 'gestao', 'ajustes')),
  criar boolean not null default false,
  ler boolean not null default false,
  editar boolean not null default false,
  excluir boolean not null default false,
  alcance text not null default 'organizacao' check (alcance in ('organizacao', 'setores', 'atribuidos', 'criados_por_mim')),
  primary key (cargo_id, modulo)
);

create table novo_supertudo.usuarios (
  id uuid primary key references auth.users(id) on delete restrict,
  organizacao_id uuid not null references novo_supertudo.organizacao(id),
  nome text not null,
  usuario text not null unique check (usuario ~ '^[a-z0-9._-]{3,32}$'),
  cargo_id uuid not null references novo_supertudo.cargos(id),
  ativo boolean not null default true,
  administrador_master boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);
create trigger usuarios_atualizado before update on novo_supertudo.usuarios
  for each row execute function novo_supertudo.definir_atualizado_em();

create table novo_supertudo.usuario_setor (
  usuario_id uuid not null references novo_supertudo.usuarios(id) on delete cascade,
  setor_id uuid not null references novo_supertudo.setores(id) on delete cascade,
  primary key (usuario_id, setor_id)
);

create table novo_supertudo.excecoes_permissao_usuario (
  usuario_id uuid not null references novo_supertudo.usuarios(id) on delete cascade,
  modulo text not null check (modulo in ('painel', 'rotina', 'conferencia', 'gestao', 'ajustes')),
  criar boolean,
  ler boolean,
  editar boolean,
  excluir boolean,
  alcance text check (alcance is null or alcance in ('organizacao', 'setores', 'atribuidos', 'criados_por_mim')),
  primary key (usuario_id, modulo)
);

create table novo_supertudo.auditoria (
  id bigint generated always as identity primary key,
  organizacao_id uuid,
  usuario_id uuid,
  tabela text not null,
  registro_id text,
  operacao text not null check (operacao in ('INSERT', 'UPDATE', 'DELETE')),
  valores_antes jsonb,
  valores_depois jsonb,
  created_at timestamptz not null default now()
);

create or replace function novo_supertudo.usuario_atual_ativo()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from novo_supertudo.usuarios u
    where u.id = auth.uid() and u.ativo and u.deleted_at is null
  );
$$;

create or replace function novo_supertudo.eh_master()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from novo_supertudo.usuarios u
    where u.id = auth.uid() and u.ativo and u.deleted_at is null and u.administrador_master
  );
$$;

create or replace function novo_supertudo.eh_administrador()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from novo_supertudo.usuarios u
    join novo_supertudo.cargos c on c.id = u.cargo_id
    where u.id = auth.uid() and u.ativo and u.deleted_at is null and c.nivel = 'administrador'
  );
$$;

create or replace function novo_supertudo.tem_permissao(p_modulo text, p_acao text)
returns boolean language plpgsql stable security definer set search_path = '' as $$
declare
  v_ok boolean;
begin
  if not novo_supertudo.usuario_atual_ativo() then
    return false;
  end if;
  if novo_supertudo.eh_master() then
    return true;
  end if;
  select case p_acao
           when 'criar' then coalesce(e.criar, p.criar, false)
           when 'ler' then coalesce(e.ler, p.ler, false)
           when 'editar' then coalesce(e.editar, p.editar, false)
           when 'excluir' then coalesce(e.excluir, p.excluir, false)
           else false
         end
    into v_ok
  from novo_supertudo.usuarios u
  join novo_supertudo.cargos c on c.id = u.cargo_id
  left join novo_supertudo.permissoes_cargo p on p.cargo_id = c.id and p.modulo = p_modulo
  left join novo_supertudo.excecoes_permissao_usuario e on e.usuario_id = u.id and e.modulo = p_modulo
  where u.id = auth.uid();
  return coalesce(v_ok, false);
end $$;

create or replace function novo_supertudo.registrar_auditoria()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_j jsonb := to_jsonb(coalesce(new, old));
  v_ator uuid := coalesce(auth.uid(), nullif(current_setting('app.usuario_id', true), '')::uuid);
begin
  insert into novo_supertudo.auditoria
    (organizacao_id, usuario_id, tabela, registro_id, operacao, valores_antes, valores_depois)
  values (
    nullif(v_j ->> 'organizacao_id', '')::uuid,
    v_ator,
    tg_table_name,
    coalesce(v_j ->> 'id', v_j ->> 'usuario_id', v_j ->> 'cargo_id', 'n/a'),
    tg_op,
    case when tg_op = 'INSERT' then null else to_jsonb(old) end,
    case when tg_op = 'DELETE' then null else to_jsonb(new) end
  );
  return coalesce(new, old);
end $$;

create or replace function novo_supertudo.proteger_usuarios()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_ator uuid := auth.uid();
begin
  if tg_op = 'DELETE' then
    raise exception 'Usuários não são excluídos. Use a desativação.';
  end if;

  if new.administrador_master is distinct from old.administrador_master
     and v_ator is not null and not novo_supertudo.eh_master() then
    raise exception 'Somente o Master pode alterar o status de Master.';
  end if;

  if old.administrador_master and v_ator is not null
     and (new.ativo = false or new.deleted_at is not null
          or new.cargo_id <> old.cargo_id or new.administrador_master = false) then
    raise exception 'O Master não pode ser desativado, removido ou rebaixado pelo aplicativo.';
  end if;

  if old.ativo and old.deleted_at is null
     and (new.ativo = false or new.deleted_at is not null or new.cargo_id <> old.cargo_id)
     and exists (select 1 from novo_supertudo.cargos c where c.id = old.cargo_id and c.nivel = 'administrador')
     and not exists (
       select 1 from novo_supertudo.usuarios u
       join novo_supertudo.cargos c on c.id = u.cargo_id
       where c.nivel = 'administrador' and u.ativo and u.deleted_at is null and u.id <> old.id
     ) then
    raise exception 'Deve existir pelo menos um administrador ativo.';
  end if;

  return new;
end $$;

create trigger usuarios_protegidos before update or delete on novo_supertudo.usuarios
  for each row execute function novo_supertudo.proteger_usuarios();

create trigger auditar_organizacao after insert or update or delete on novo_supertudo.organizacao
  for each row execute function novo_supertudo.registrar_auditoria();
create trigger auditar_setores after insert or update or delete on novo_supertudo.setores
  for each row execute function novo_supertudo.registrar_auditoria();
create trigger auditar_cargos after insert or update or delete on novo_supertudo.cargos
  for each row execute function novo_supertudo.registrar_auditoria();
create trigger auditar_permissoes_cargo after insert or update or delete on novo_supertudo.permissoes_cargo
  for each row execute function novo_supertudo.registrar_auditoria();
create trigger auditar_usuarios after insert or update or delete on novo_supertudo.usuarios
  for each row execute function novo_supertudo.registrar_auditoria();
create trigger auditar_usuario_setor after insert or update or delete on novo_supertudo.usuario_setor
  for each row execute function novo_supertudo.registrar_auditoria();
create trigger auditar_excecoes after insert or update or delete on novo_supertudo.excecoes_permissao_usuario
  for each row execute function novo_supertudo.registrar_auditoria();

alter table novo_supertudo.organizacao enable row level security;
alter table novo_supertudo.setores enable row level security;
alter table novo_supertudo.cargos enable row level security;
alter table novo_supertudo.permissoes_cargo enable row level security;
alter table novo_supertudo.usuarios enable row level security;
alter table novo_supertudo.usuario_setor enable row level security;
alter table novo_supertudo.excecoes_permissao_usuario enable row level security;
alter table novo_supertudo.auditoria enable row level security;

create policy organizacao_ler on novo_supertudo.organizacao for select to authenticated
  using (novo_supertudo.usuario_atual_ativo());
create policy organizacao_editar on novo_supertudo.organizacao for update to authenticated
  using (novo_supertudo.eh_administrador()) with check (novo_supertudo.eh_administrador());

create policy setores_ler on novo_supertudo.setores for select to authenticated
  using (novo_supertudo.usuario_atual_ativo());
create policy setores_criar on novo_supertudo.setores for insert to authenticated
  with check (novo_supertudo.tem_permissao('ajustes', 'criar'));
create policy setores_editar on novo_supertudo.setores for update to authenticated
  using (novo_supertudo.tem_permissao('ajustes', 'editar'))
  with check (novo_supertudo.tem_permissao('ajustes', 'editar'));

create policy cargos_ler on novo_supertudo.cargos for select to authenticated
  using (novo_supertudo.usuario_atual_ativo());
create policy cargos_criar on novo_supertudo.cargos for insert to authenticated
  with check (novo_supertudo.tem_permissao('ajustes', 'criar'));
create policy cargos_editar on novo_supertudo.cargos for update to authenticated
  using (novo_supertudo.tem_permissao('ajustes', 'editar'))
  with check (novo_supertudo.tem_permissao('ajustes', 'editar'));

create policy permissoes_cargo_ler on novo_supertudo.permissoes_cargo for select to authenticated
  using (novo_supertudo.usuario_atual_ativo());
create policy permissoes_cargo_criar on novo_supertudo.permissoes_cargo for insert to authenticated
  with check (novo_supertudo.tem_permissao('ajustes', 'criar'));
create policy permissoes_cargo_editar on novo_supertudo.permissoes_cargo for update to authenticated
  using (novo_supertudo.tem_permissao('ajustes', 'editar'))
  with check (novo_supertudo.tem_permissao('ajustes', 'editar'));
create policy permissoes_cargo_excluir on novo_supertudo.permissoes_cargo for delete to authenticated
  using (novo_supertudo.tem_permissao('ajustes', 'excluir'));

create policy usuarios_ler on novo_supertudo.usuarios for select to authenticated
  using (novo_supertudo.usuario_atual_ativo());
create policy usuarios_editar on novo_supertudo.usuarios for update to authenticated
  using (novo_supertudo.tem_permissao('ajustes', 'editar'))
  with check (novo_supertudo.tem_permissao('ajustes', 'editar'));

create policy usuario_setor_ler on novo_supertudo.usuario_setor for select to authenticated
  using (novo_supertudo.usuario_atual_ativo());
create policy usuario_setor_criar on novo_supertudo.usuario_setor for insert to authenticated
  with check (novo_supertudo.tem_permissao('ajustes', 'editar'));
create policy usuario_setor_excluir on novo_supertudo.usuario_setor for delete to authenticated
  using (novo_supertudo.tem_permissao('ajustes', 'editar'));

create policy excecoes_ler on novo_supertudo.excecoes_permissao_usuario for select to authenticated
  using (novo_supertudo.usuario_atual_ativo());
create policy excecoes_criar on novo_supertudo.excecoes_permissao_usuario for insert to authenticated
  with check (novo_supertudo.tem_permissao('ajustes', 'editar'));
create policy excecoes_editar on novo_supertudo.excecoes_permissao_usuario for update to authenticated
  using (novo_supertudo.tem_permissao('ajustes', 'editar'))
  with check (novo_supertudo.tem_permissao('ajustes', 'editar'));
create policy excecoes_excluir on novo_supertudo.excecoes_permissao_usuario for delete to authenticated
  using (novo_supertudo.tem_permissao('ajustes', 'editar'));

create policy auditoria_ler on novo_supertudo.auditoria for select to authenticated
  using (novo_supertudo.eh_administrador());

revoke all on schema novo_supertudo from anon;
grant usage on schema novo_supertudo to authenticated, service_role;
grant select, insert, update, delete on all tables in schema novo_supertudo to authenticated;
grant all on all tables in schema novo_supertudo to service_role;
grant usage, select on all sequences in schema novo_supertudo to authenticated, service_role;
revoke execute on all functions in schema novo_supertudo from public, anon;
grant execute on all functions in schema novo_supertudo to authenticated, service_role;
alter default privileges in schema novo_supertudo grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema novo_supertudo grant all on tables to service_role;

insert into novo_supertudo.organizacao (nome, status)
values ('Atacarejo Super Tudo', 'ativa');

insert into novo_supertudo.cargos (organizacao_id, nome, nivel)
select o.id, c.nome, c.nivel
from novo_supertudo.organizacao o
cross join (values
  ('Funcionário', 'funcionario'),
  ('Encarregado', 'encarregado'),
  ('Gerente', 'gerente'),
  ('Administrador', 'administrador')
) as c(nome, nivel);

insert into novo_supertudo.permissoes_cargo (cargo_id, modulo, criar, ler, editar, excluir, alcance)
select c.id, m.modulo, true, true, true, true, 'organizacao'
from novo_supertudo.cargos c
cross join (values ('painel'), ('rotina'), ('conferencia'), ('gestao'), ('ajustes')) as m(modulo)
where c.nivel = 'administrador';
