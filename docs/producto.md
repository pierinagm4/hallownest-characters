> Ampliación: la plataforma incorpora ahora Héroes de Hollownest como un segundo sistema independiente. Consulta [multisistema](multisistema.md) y [sus reglas y ajustes](heroes-reglas.md). Este documento conserva la especificación del primer sistema.

# Producto

Objetivo: preparar personajes y llevar una hoja compartida a la mesa sin cuentas de jugadores. Usuario principal: jugador en laptop/tablet/móvil; administradora con acceso autenticado al panel.

## Comportamiento acordado

Home: botón Crear personaje encima del listado real; tarjetas con nombre, creador, Abrir hoja y Duplicar. Nombre de personaje y creador obligatorios. Ningún nombre implica identidad verificada o propiedad.

Creador objetivo: identidad, template, atributos, traits y subtraits con dependencias, paths, proficiencies, charms, equipo, revisión y guardado. MVP: cinco pasos con templates verificados y campos manuales para los catálogos pendientes.

Hoja objetivo basada en las tres páginas de `HKRPG char sheet v5.0 (print).pdf`:

1. Nombre, jugador, avance, tamaño, retrato y descripción. Might, Insight, Shell, Grace y temporales; Heart/Soul/Stamina y custom pools con máximo/actual/temporal; Cute/Spook/Speed/Footwork/Belly; traits, paths, notches y charms.
2. Equipo y Bulk; Weapons & Shields con daño, alcance, calidad; Armor con DR/durabilidad; moneda, carga/cinturón; Arts/Arcana/Recipes y slots; proficiencies con cuatro habilidades y rangos.
3. Notas extensas.

La versión web conserva esa jerarquía; dos columnas en laptop, apilado en móvil. Tipografía serif y líneas evocan la ficha; tarjetas y controles accesibles facilitan su uso. No se implementa todavía impresión fiel ni todos los campos estructurados.

Todos pueden crear, ver, editar, duplicar y usar recursos/tiradas. Todos pueden eliminar tras confirmar el nombre exacto. Copia base conserva construcción, equipo y progresión, restaura recursos a máximos y vacía notas. Copia completa conserva recursos/notas. Ambas generan ID propio y referencia al original, sin historial.

Tirada: configurar pool/coste/rerolls, lanzar, elegir dados para repetir, conservar mejor resultado, revisar y confirmar; solo confirmar persiste el gasto. Cancelar no gasta. Deshacer restaura último snapshot usando la versión actual; conflicto exige recargar.

## Criterios del primer corte

Crear y reabrir desde listado; campos obligatorios; editar y persistir; copias independientes; recursos dentro de límites; resultados 1–6 y éxitos 5–6; gasto validado; historial/deshacer; etiquetas ES/EN centralizadas, tema persistente; backend sustituible sin cambiar reglas.

## Pendiente

Catálogo completo validado por páginas, editor estructurado, mejoras de movilidad/teclado, retrato, reglas de temporales/Glory/Lifeblood/Belly negativo, simulación de combate, formularios sin pérdida de borradores al navegar, listado paginado, búsqueda, auditoría inmutable y protección contra abuso. No se inventarán efectos para completar catálogos.
