-- Reviewed permission update for the explicitly authorized public deletion model.
-- Run in the Hallownest project SQL editor; does not delete any character.
begin;
alter table public.characters enable row level security;
grant select, delete on public.characters to anon, authenticated;
drop policy if exists admin_delete_guard on public.characters;
drop policy if exists admin_delete on public.characters;
drop policy if exists public_delete on public.characters;
create policy public_delete on public.characters for delete to anon, authenticated using(true);
commit;
select policyname, permissive, roles, cmd, qual from pg_policies
where schemaname='public' and tablename='characters';
