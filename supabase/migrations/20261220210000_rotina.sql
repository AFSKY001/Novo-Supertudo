-- Rotina: modelos, atividades, atribuições e ocorrências (decisões aprovadas em 20/12/2026).
set search_path = novo_supertudo, public;

-- Modelos de Rotina
create table novo_supertudo.rotina_modelos (
  id uuid primary key default gen_random_uuid(),
  nome text not null check (length(trim(nome)) between 1 and 120),
  descricao text not null default '',
  ativo boolean not null default true,
  criado_por uuid references novo_supertudo.usuarios(id),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  deleted_at timestamptz
);

-- Atividades de cada modelo
create table novo_supertudo.rotina_atividades (
  id uuid primary key default gen_random_uuid(),
  modelo_id uuid not null references novo_supertudo.rotina_modelos(id) on delete cascade,
  ordem integer not null default 0,
  titulo text not null check (length(trim(titulo)) between 1 and 160),
  instrucoes text not null default '',
  etapas text[] not null default '{}',
  limite_horario time,
  exige_foto boolean not null default false,
  recorrencia jsonb not null,
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  constraint recorrencia_com_tipo check (recorrencia ? 'tipo')
);

-- Atribuição de um modelo a uma pessoa. Ao encerrar, o registro permanece (histórico).
create table novo_supertudo.rotina_atribuicoes (
  id uuid primary key default gen_random_uuid(),
  modelo_id uuid not null references novo_supertudo.rotina_modelos(id),
  usuario_id uuid not null references novo_supertudo.usuarios(id),
  data_inicio date not null default current_date,
  data_fim date,
  criado_por uuid references novo_supertudo.usuarios(id),
  criado_em timestamptz not null default now(),
  encerrada_por uuid references novo_supertudo.usuarios(id),
  encerrada_em timestamptz,
  constraint datas_da_atribuicao_validas check (data_fim is null or data_fim >= data_inicio)
);

-- Ocorrência: uma atividade para uma pessoa em uma data.
create table novo_supertudo.rotina_ocorrencias (
  id uuid primary key default gen_random_uuid(),
  atribuicao_id uuid not null references novo_supertudo.rotina_atribuicoes(id),
  atividade_id uuid not null references novo_supertudo.rotina_atividades(id),
  usuario_id uuid not null references novo_supertudo.usuarios(id),
  data date not null,
  status text not null default 'pendente' check (status in ('pendente', 'concluida', 'dispensada')),
  concluida_por uuid references novo_supertudo.usuarios(id),
  concluida_em timestamptz,
  foto_path text,
  dispensada_por uuid references novo_supertudo.usuarios(id),
  dispensada_em timestamptz,
  justificativa text,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  unique (atribuicao_id, atividade_id, data),
  constraint ocorrencia_estado_consistente check (
    (status = 'pendente')
    or (status = 'concluida' and concluida_em is not null)
    or (status = 'dispensada' and dispensada_em is not null and length(trim(coalesce(justificativa, ''))) > 0)
  )
);

create index rotina_ocorrencias_usuario_data on novo_supertudo.rotina_ocorrencias (usuario_id, data);
create index rotina_ocorrencias_data_status on novo_supertudo.rotina_ocorrencias (data, status);
create index rotina_atribuicoes_usuario on novo_supertudo.rotina_atribuicoes (usuario_id);

-- Verifica se uma recorrência se aplica a uma data.
create or replace function novo_supertudo.recorrencia_aplica(p_rec jsonb, p_data date)
returns boolean
language sql
immutable
set search_path = novo_supertudo, public
as $$
  select case p_rec->>'tipo'
    when 'data' then (p_rec->>'data')::date = p_data
    when 'datas' then exists (select 1 from jsonb_array_elements_text(p_rec->'datas') d where d::date = p_data)
    when 'diaria' then true
    when 'semanal' then exists (select 1 from jsonb_array_elements_text(p_rec->'dias') d where d::int = extract(dow from p_data)::int)
    when 'mensal' then extract(day from p_data)::int = (p_rec->>'dia_mes')::int
    when 'intervalo' then p_data between (p_rec->>'de')::date and (p_rec->>'ate')::date
    else false
  end
$$;

-- Gera as ocorrências de uma data para as atribuições ativas. Idempotente.
create or replace function novo_supertudo.gerar_ocorrencias(p_data date)
returns integer
language plpgsql
security definer
set search_path = novo_supertudo, public
as $$
declare
  v_total integer;
begin
  if not novo_supertudo.usuario_atual_ativo() then
    raise exception 'Usuário inativo.';
  end if;
  insert into novo_supertudo.rotina_ocorrencias (atribuicao_id, atividade_id, usuario_id, data)
  select a.id, t.id, a.usuario_id, p_data
  from novo_supertudo.rotina_atribuicoes a
  join novo_supertudo.rotina_modelos m on m.id = a.modelo_id and m.ativo and m.deleted_at is null
  join novo_supertudo.rotina_atividades t on t.modelo_id = m.id and t.ativo
  where a.encerrada_em is null
    and a.data_inicio <= p_data
    and (a.data_fim is null or a.data_fim >= p_data)
    and novo_supertudo.recorrencia_aplica(t.recorrencia, p_data)
  on conflict (atribuicao_id, atividade_id, data) do nothing;
  get diagnostics v_total = row_count;
  return v_total;
end
$$;

-- Conclui uma ocorrência. Exige permissão de editar Rotina e foto quando a atividade pedir.
create or replace function novo_supertudo.concluir_ocorrencia(p_id uuid, p_foto_path text default null)
returns void
language plpgsql
security definer
set search_path = novo_supertudo, public
as $$
declare
  v_ocorrencia novo_supertudo.rotina_ocorrencias%rowtype;
  v_exige_foto boolean;
begin
  if not novo_supertudo.usuario_atual_ativo() then
    raise exception 'Usuário inativo.';
  end if;
  if not novo_supertudo.tem_permissao('rotina', 'editar') then
    raise exception 'Você não tem permissão para concluir atividades da Rotina.';
  end if;
  select * into v_ocorrencia from novo_supertudo.rotina_ocorrencias where id = p_id for update;
  if not found then
    raise exception 'Atividade não encontrada.';
  end if;
  if v_ocorrencia.status <> 'pendente' then
    raise exception 'Esta atividade já foi concluída ou dispensada.';
  end if;
  select exige_foto into v_exige_foto from novo_supertudo.rotina_atividades where id = v_ocorrencia.atividade_id;
  if v_exige_foto and length(trim(coalesce(p_foto_path, ''))) = 0 then
    raise exception 'Esta atividade exige foto antes da conclusão.';
  end if;
  update novo_supertudo.rotina_ocorrencias
     set status = 'concluida',
         concluida_por = auth.uid(),
         concluida_em = now(),
         foto_path = nullif(trim(coalesce(p_foto_path, '')), '')
   where id = p_id;
end
$$;

-- Dispensa uma ocorrência. Só gerente ou administrador, com justificativa.
create or replace function novo_supertudo.dispensar_ocorrencia(p_id uuid, p_justificativa text)
returns void
language plpgsql
security definer
set search_path = novo_supertudo, public
as $$
begin
  if not novo_supertudo.usuario_atual_ativo() then
    raise exception 'Usuário inativo.';
  end if;
  if not novo_supertudo.tem_permissao('rotina', 'editar') then
    raise exception 'Você não tem permissão para dispensar atividades da Rotina.';
  end if;
  if not (
    novo_supertudo.eh_master()
    or novo_supertudo.eh_administrador()
    or exists (
      select 1 from novo_supertudo.usuarios u
      join novo_supertudo.cargos c on c.id = u.cargo_id
      where u.id = auth.uid() and u.ativo and u.deleted_at is null and c.nivel = 'gerente'
    )
  ) then
    raise exception 'Somente gerente ou administrador pode dispensar atividades.';
  end if;
  if length(trim(coalesce(p_justificativa, ''))) = 0 then
    raise exception 'Informe a justificativa da dispensa.';
  end if;
  update novo_supertudo.rotina_ocorrencias
     set status = 'dispensada',
         dispensada_por = auth.uid(),
         dispensada_em = now(),
         justificativa = trim(p_justificativa)
   where id = p_id and status = 'pendente';
  if not found then
    raise exception 'Atividade não encontrada ou já tratada.';
  end if;
end
$$;

-- Triggers de auditoria e de data de atualização
create trigger auditar_rotina_modelos after insert or update or delete on novo_supertudo.rotina_modelos for each row execute function novo_supertudo.registrar_auditoria();
create trigger auditar_rotina_atividades after insert or update or delete on novo_supertudo.rotina_atividades for each row execute function novo_supertudo.registrar_auditoria();
create trigger auditar_rotina_atribuicoes after insert or update or delete on novo_supertudo.rotina_atribuicoes for each row execute function novo_supertudo.registrar_auditoria();
create trigger auditar_rotina_ocorrencias after insert or update or delete on novo_supertudo.rotina_ocorrencias for each row execute function novo_supertudo.registrar_auditoria();
create trigger rotina_modelos_atualizado before update on novo_supertudo.rotina_modelos for each row execute function novo_supertudo.definir_atualizado_em();
create trigger rotina_atividades_atualizado before update on novo_supertudo.rotina_atividades for each row execute function novo_supertudo.definir_atualizado_em();
create trigger rotina_ocorrencias_atualizado before update on novo_supertudo.rotina_ocorrencias for each row execute function novo_supertudo.definir_atualizado_em();

-- RLS
alter table novo_supertudo.rotina_modelos enable row level security;
alter table novo_supertudo.rotina_atividades enable row level security;
alter table novo_supertudo.rotina_atribuicoes enable row level security;
alter table novo_supertudo.rotina_ocorrencias enable row level security;

create policy rotina_modelos_ler on novo_supertudo.rotina_modelos for select
  using (novo_supertudo.usuario_atual_ativo() and (
    novo_supertudo.tem_permissao('rotina', 'ler')
    or exists (select 1 from novo_supertudo.rotina_atribuicoes a where a.modelo_id = rotina_modelos.id and a.usuario_id = auth.uid())
  ));
create policy rotina_modelos_criar on novo_supertudo.rotina_modelos for insert
  with check (novo_supertudo.tem_permissao('rotina', 'criar'));
create policy rotina_modelos_editar on novo_supertudo.rotina_modelos for update
  using (novo_supertudo.tem_permissao('rotina', 'editar'))
  with check (novo_supertudo.tem_permissao('rotina', 'editar'));

create policy rotina_atividades_ler on novo_supertudo.rotina_atividades for select
  using (novo_supertudo.usuario_atual_ativo() and (
    novo_supertudo.tem_permissao('rotina', 'ler')
    or exists (select 1 from novo_supertudo.rotina_atribuicoes a where a.modelo_id = rotina_atividades.modelo_id and a.usuario_id = auth.uid())
  ));
create policy rotina_atividades_criar on novo_supertudo.rotina_atividades for insert
  with check (novo_supertudo.tem_permissao('rotina', 'criar'));
create policy rotina_atividades_editar on novo_supertudo.rotina_atividades for update
  using (novo_supertudo.tem_permissao('rotina', 'editar'))
  with check (novo_supertudo.tem_permissao('rotina', 'editar'));
create policy rotina_atividades_excluir on novo_supertudo.rotina_atividades for delete
  using (novo_supertudo.tem_permissao('rotina', 'excluir'));

create policy rotina_atribuicoes_ler on novo_supertudo.rotina_atribuicoes for select
  using (novo_supertudo.usuario_atual_ativo() and (usuario_id = auth.uid() or novo_supertudo.tem_permissao('rotina', 'ler')));
create policy rotina_atribuicoes_criar on novo_supertudo.rotina_atribuicoes for insert
  with check (novo_supertudo.tem_permissao('rotina', 'criar'));
create policy rotina_atribuicoes_editar on novo_supertudo.rotina_atribuicoes for update
  using (novo_supertudo.tem_permissao('rotina', 'editar'))
  with check (novo_supertudo.tem_permissao('rotina', 'editar'));

create policy rotina_ocorrencias_ler on novo_supertudo.rotina_ocorrencias for select
  using (novo_supertudo.usuario_atual_ativo() and (usuario_id = auth.uid() or novo_supertudo.tem_permissao('rotina', 'ler')));
-- Ocorrências são escritas só pelas funções acima (gerar, concluir, dispensar).

-- Permissões de tabela (o RLS limita as linhas)
revoke all on novo_supertudo.rotina_modelos, novo_supertudo.rotina_atividades, novo_supertudo.rotina_atribuicoes, novo_supertudo.rotina_ocorrencias from anon;
grant select, insert, update, delete on novo_supertudo.rotina_modelos, novo_supertudo.rotina_atividades, novo_supertudo.rotina_atribuicoes to authenticated;
grant select on novo_supertudo.rotina_ocorrencias to authenticated;
grant execute on function novo_supertudo.recorrencia_aplica(jsonb, date) to authenticated;
grant execute on function novo_supertudo.gerar_ocorrencias(date) to authenticated;
grant execute on function novo_supertudo.concluir_ocorrencia(uuid, text) to authenticated;
grant execute on function novo_supertudo.dispensar_ocorrencia(uuid, text) to authenticated;

-- Fotos da Rotina: bucket privado. Caminho: <ocorrencia_id>/<arquivo>.
insert into storage.buckets (id, name, public) values ('rotina-fotos', 'rotina-fotos', false)
  on conflict (id) do nothing;

create policy rotina_fotos_ler on storage.objects for select to authenticated
  using (bucket_id = 'rotina-fotos' and novo_supertudo.usuario_atual_ativo()
    and (novo_supertudo.tem_permissao('rotina', 'ler') or exists (
      select 1 from novo_supertudo.rotina_ocorrencias o
      where o.id::text = split_part(name, '/', 1) and o.usuario_id = auth.uid())));
create policy rotina_fotos_enviar on storage.objects for insert to authenticated
  with check (bucket_id = 'rotina-fotos' and novo_supertudo.usuario_atual_ativo()
    and novo_supertudo.tem_permissao('rotina', 'editar'));
