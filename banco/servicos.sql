-- Serviços feitos: o público lê só o que está publicado; só a equipe grava.
create schema if not exists private;
create table public.equipe(user_id uuid primary key references auth.users(id) on delete cascade);
create table public.servicos(
  id uuid primary key default gen_random_uuid(),
  titulo text not null check(char_length(titulo) between 1 and 120),
  tipo text not null check(tipo in('moega','interno','secador','vedacao','pecas','elevador','outro')),
  cliente text not null default '' check(char_length(cliente)<=120),
  mostrar_cliente boolean not null default false,
  cliente_publico text generated always as(case when mostrar_cliente and cliente<>'' then cliente end) stored,
  cidade text not null default '' check(char_length(cidade)<=80),
  feito_em date,
  antes text not null default '' check(char_length(antes)<=5000),
  feito text not null default '' check(char_length(feito)<=5000),
  resultado text not null default '' check(char_length(resultado)<=5000),
  fotos jsonb not null default '[]' check(jsonb_typeof(fotos)='array'),
  videos jsonb not null default '[]' check(jsonb_typeof(videos)='array'),
  publicado boolean not null default false,
  criado_em timestamptz not null default now()
);
create index servicos_ordem on public.servicos(feito_em desc nulls last,criado_em desc) where publicado;
create function private.da_equipe() returns boolean language sql stable security definer set search_path='' as
  $$select exists(select 1 from public.equipe where user_id=(select auth.uid()))$$;
revoke all on function private.da_equipe() from public;
grant usage on schema private to authenticated;
grant execute on function private.da_equipe() to authenticated;

alter table public.equipe enable row level security;
alter table public.servicos enable row level security;
revoke all on public.equipe,public.servicos from anon,authenticated;
grant select on public.equipe to authenticated;
grant select,insert,update,delete on public.servicos to authenticated;
-- O visitante não recebe a coluna "cliente", só "cliente_publico"
grant select(id,titulo,tipo,cliente_publico,cidade,feito_em,antes,feito,resultado,fotos,videos,publicado,criado_em) on public.servicos to anon;
create policy "ver a si mesmo" on public.equipe for select to authenticated using(user_id=(select auth.uid()));
create policy "publico le publicados" on public.servicos for select to anon using(publicado);
create policy "equipe cuida" on public.servicos for all to authenticated using((select private.da_equipe())) with check((select private.da_equipe()));

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('servicos','servicos',true,52428800,array['image/webp','image/jpeg','video/mp4','video/webm','video/quicktime']);
create policy "equipe ve arquivos" on storage.objects for select to authenticated using(bucket_id='servicos' and (select private.da_equipe()));
create policy "equipe envia arquivos" on storage.objects for insert to authenticated with check(bucket_id='servicos' and (select private.da_equipe()));
create policy "equipe apaga arquivos" on storage.objects for delete to authenticated using(bucket_id='servicos' and (select private.da_equipe()));
