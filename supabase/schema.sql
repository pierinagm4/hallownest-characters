-- Bootstrap schema. Run once in a NEW Supabase project's SQL editor.
-- This is a reviewed installation script, not an applied/generated CLI migration.
begin;
create table public.characters (
 id uuid primary key default gen_random_uuid(),
 data jsonb not null,
 version integer not null default 1,
 created_at timestamptz not null default now(),
 constraint payload_size check(octet_length(data::text)<500000),
 constraint required_names check (
   jsonb_typeof(data->'name')='string' and jsonb_typeof(data->'creator')='string'
   and length(trim(data->>'name')) between 1 and 100
   and length(trim(data->>'creator')) between 1 and 100
 ),
 constraint names_present check(data ? 'name' and data ? 'creator'),
 constraint characters_geo_nonnegative check (case when not (data ? 'geo') then true when jsonb_typeof(data->'geo') <> 'number' then false else (data->>'geo')::numeric between 0 and 1000000000 and trunc((data->>'geo')::numeric)=(data->>'geo')::numeric end)
);
alter table public.characters enable row level security;
revoke all on public.characters from anon, authenticated;
grant select, insert, delete on public.characters to authenticated;
grant select, insert, delete on public.characters to anon;
grant update(data, version) on public.characters to anon, authenticated;
create policy public_read on public.characters for select to anon, authenticated using(true);
create policy public_create on public.characters for insert to anon, authenticated with check(version=1);
create policy public_edit on public.characters for update to anon, authenticated using(true) with check(true);
create policy public_delete on public.characters for delete to anon, authenticated using(true);
create function public.check_character_version() returns trigger language plpgsql
set search_path = '' as $$
begin
 if new.version <> old.version+1 then raise exception 'Version conflict'; end if;
 return new;
end; $$;
create trigger character_version before update on public.characters
for each row execute function public.check_character_version();
commit;
