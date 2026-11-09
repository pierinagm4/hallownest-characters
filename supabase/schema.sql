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

-- Reviewed installation script for existing Supabase databases, not an applied
-- CLI migration. No character is deleted or merged by this script.
begin;
create or replace function public.character_trim(value text)
returns text language sql immutable parallel safe set search_path = ''
as $$
 select pg_catalog.btrim(value,U&'\0009\000A\000B\000C\000D\0020\00A0\1680\2000\2001\2002\2003\2004\2005\2006\2007\2008\2009\200A\2028\2029\202F\205F\3000\FEFF');
$$;
revoke all on function public.character_trim(text) from public;
grant execute on function public.character_trim(text) to anon,authenticated;
create or replace function public.character_content(payload jsonb)
returns jsonb language sql immutable parallel safe
set search_path = ''
as $$
 select (payload - array['id','version','history','source_id','created_at','updated_at'])
   || pg_catalog.jsonb_build_object(
     'name',public.character_trim(payload->>'name'),
     'creator',public.character_trim(payload->>'creator')
   );
$$;
-- Stateless SECURITY INVOKER; does not query tables or confer privileges.
revoke all on function public.character_content(jsonb) from public;
grant execute on function public.character_content(jsonb) to anon,authenticated;
create or replace function public.character_content_hash(payload jsonb)
returns bytea language sql immutable parallel safe
set search_path = ''
as $$
 -- Fixed UTF8 conversion is deterministic for the supplied JSONB value.
 select pg_catalog.sha256(pg_catalog.convert_to(public.character_content(payload)::text,'UTF8'));
$$;
revoke all on function public.character_content_hash(jsonb) from public;
grant execute on function public.character_content_hash(jsonb) to anon,authenticated;
-- JSONB gives object keys a deterministic order; array order remains meaningful.
-- An index enforces uniqueness for simultaneous requests, not just one browser.
-- If old exact duplicates exist, creation fails and this transaction rolls back.
create unique index if not exists characters_content_unique
 on public.characters (public.character_content_hash(data));
create or replace function public.trim_character_names()
returns trigger language plpgsql set search_path = '' as $$
begin
 if pg_catalog.jsonb_typeof(new.data->'name')='string' then
  new.data=pg_catalog.jsonb_set(new.data,'{name}',pg_catalog.to_jsonb(public.character_trim(new.data->>'name')));
 end if;
 if pg_catalog.jsonb_typeof(new.data->'creator')='string' then
  new.data=pg_catalog.jsonb_set(new.data,'{creator}',pg_catalog.to_jsonb(public.character_trim(new.data->>'creator')));
 end if;
 return new;
end; $$;
revoke all on function public.trim_character_names() from public;
grant execute on function public.trim_character_names() to anon,authenticated;
drop trigger if exists characters_trim_names on public.characters;
create trigger characters_trim_names before insert or update of data on public.characters
 for each row execute function public.trim_character_names();
commit;

-- If creation failed, review the existing rows before re-running this script.
-- No normalization function from this transaction survives a rollback.
