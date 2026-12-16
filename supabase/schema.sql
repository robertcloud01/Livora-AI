create table public.projects(
id uuid primary key default gen_random_uuid(),
owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
name text not null check(length(name) between 1 and 120),
content jsonb not null default '{}' check(jsonb_typeof(content)='object' and octet_length(content::text)<3100000),
updated_at timestamptz not null default now());
create index projects_user_date on public.projects(owner_id,updated_at desc);
alter table public.projects enable row level security;
revoke all on public.projects from anon,public;
grant select,insert,update,delete on public.projects to authenticated;
create policy owner_only on public.projects for all to authenticated using ((select auth.uid())=owner_id) with check ((select auth.uid())=owner_id);
