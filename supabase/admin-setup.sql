-- Run in the SQL Editor of project mbhzadewlodtcsmgddmn only.
-- Create pierinamgm@hotmail.com first in Authentication > Users.
-- The password is set directly in Supabase, never in this file.
begin;
do $$
declare matched integer;
begin
  select count(*) into matched from auth.users where lower(email)='pierinamgm@hotmail.com';
  if matched <> 1 then
    raise exception 'Create exactly one Auth user for pierinamgm@hotmail.com before running this setup.';
  end if;
  update auth.users
  set raw_app_meta_data=coalesce(raw_app_meta_data,'{}'::jsonb)||jsonb_build_object('role','admin')
  where lower(email)='pierinamgm@hotmail.com';
end;
$$;
alter table public.characters enable row level security;
-- Administration access is separate from the public character deletion permission.
grant select, delete on public.characters to anon, authenticated;
drop policy if exists admin_delete on public.characters;
drop policy if exists admin_delete_guard on public.characters;
drop policy if exists public_delete on public.characters;
create policy public_delete on public.characters for delete to anon, authenticated using(true);
commit;
-- Sign out and back in after this change so the new JWT contains the role.
select id, email, raw_app_meta_data->>'role' as role
from auth.users where lower(email)='pierinamgm@hotmail.com';
select policyname, permissive, roles, cmd, qual
from pg_policies where schemaname='public' and tablename='characters';
