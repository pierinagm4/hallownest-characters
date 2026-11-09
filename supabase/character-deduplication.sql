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
