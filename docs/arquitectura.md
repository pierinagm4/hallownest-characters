> Ampliación: la plataforma incorpora ahora Héroes de Hollownest como un segundo sistema independiente. Consulta [multisistema](multisistema.md) y [sus reglas y ajustes](heroes-reglas.md). Este documento conserva la especificación del primer sistema.

# Arquitectura y permisos

`main.js` coordina vistas y formularios; `domain.js` maneja validación, copias, historial y dados; `rules.js` contiene reglas verificadas y fuentes; `i18n.js` resuelve diccionarios; `repository.js` intercambia localStorage/Supabase. Estilos en SCSS; build estático en `dist`. Netlify sirve assets; Postgres/Supabase Auth controlan datos y administración.

Registro: UUID, JSON de personaje, versión y fecha. JSON contiene construcción, atributos de template, recursos, notas, historial y `source_id` de copia. Identificadores de catálogo son independientes del idioma. Historial guarda snapshots sin historial anidado, máximo 30. Las tiradas son entradas del historial, no eventos auditables independientes.

Lecturas remotas limitadas a los últimos 200 registros en este corte. Actualización compara ID + versión y un trigger exige incremento de uno; SELECT es necesario para UPDATE. Un fallo de concurrencia no fuerza sobrescritura: exige recargar. LocalStorage usa revisión previa, pero no garantiza atomicidad entre pestañas como Postgres.

| Acción | anon | autenticado sin rol | admin |
|---|---|---|---|
| SELECT / INSERT | Sí | Sí | Sí |
| UPDATE data/version | Sí | Sí | Sí |
| DELETE | Sí | Sí | Sí |

RLS activada, grants explícitos, sin SECURITY DEFINER. Admin se identifica exclusivamente por `app_metadata.role` emitido en JWT por Auth. El panel administrativo exige ese rol; la eliminación de personajes es pública por decisión del producto, con RLS y grants explícitos para anon/authenticated. Claves publishable visibles son normales; privilegiadas nunca se usan. Los cambios de rol requieren refresh del token; revocar rol no invalida tokens existentes instantáneamente.

Los datos son deliberadamente públicos y editables; avisarlo en Home. No almacenar datos sensibles. Validación del JSON completo se realiza actualmente en cliente; SQL limita tamaño y exige nombres. Antes de exposición amplia: validar esquema completo en servidor, antiabuso/rate limiting en una pasarela para escrituras, paginación y auditoría protegida. RLS por sí sola no evita vandalismo en un modelo con edición pública. El historial dentro del JSON también es editable por visitantes.

No se ha creado infraestructura remota ni aplicado esquema. Para cambios posteriores, usar CLI compatible, consultar `--help`, generar migraciones desde esquema validado y ejecutar advisors. El changelog actual advierte cambios de CLI v3; no se incluyen comandos remotos supuestos.

Referencias: https://supabase.com/docs/guides/database/postgres/row-level-security ; https://supabase.com/docs/reference/javascript/initializing ; https://supabase.com/changelog ; https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/
