-- Run once in the Hallownest project after reviewing existing balances.
-- Missing Geo is allowed for legacy sheets; present balances must be nonnegative integers.
begin;
alter table public.characters drop constraint if exists characters_geo_nonnegative;
alter table public.characters add constraint characters_geo_nonnegative check (case when not (data ? 'geo') then true when jsonb_typeof(data->'geo') <> 'number' then false else (data->>'geo')::numeric between 0 and 1000000000 and trunc((data->>'geo')::numeric)=(data->>'geo')::numeric end);
commit;
