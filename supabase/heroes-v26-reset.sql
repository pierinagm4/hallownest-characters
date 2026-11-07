-- Autorizado por la usuaria: eliminar personajes de Héroes de Hollownest anteriores a 2.6.
-- Ejecutar en el proyecto Hallownest mbhzadewlodtcsmgddmn, NO en EventOr.
-- Esta consulta no elimina personajes de The Unofficial Hollow Knight RPG.
begin;
delete from public.characters
where data->>'system' = 'heroes-hollownest'
  and coalesce(data->>'rulesVersion', '') not like '2.6%'
returning id, data->>'name' as name;
commit;
