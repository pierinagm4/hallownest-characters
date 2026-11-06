export const UNOFFICIAL='unofficial-hkrpg';
export const HEROES='heroes-hollownest';
export const systemOf=character=>character?.system||UNOFFICIAL;
export const isHeroes=character=>systemOf(character)===HEROES;
export const systemName=character=>isHeroes(character)?'Héroes de Hollownest':systemOf(character)===UNOFFICIAL?'The Unofficial Hollow Knight RPG':systemOf(character);
