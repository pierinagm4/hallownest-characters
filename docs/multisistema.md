# Arquitectura de dos sistemas

La plataforma comparte navegación, temas, idiomas, biblioteca, Supabase, permisos administrativos, historial, notas, Geo y duplicación. Cada personaje conserva un identificador de sistema. No existe conversión automática entre juegos.

| Identificador | Motor | Datos propios |
|---|---|---|
| unofficial-hkrpg | src/creation.js, src/rules.js, src/roll-ui.js | choices; Heart/Soul/Stamina; rasgos; Hunger/Belly |
| heroes-hollownest | src/heroes/engine.js, src/heroes/ui.js | heroes; HP/RA; raza/clase; nivel/EXP; equipo; Corrupción |

`src/systems.js` interpreta los personajes antiguos sin `system` como `unofficial-hkrpg`. Crear personaje ofrece ambas opciones; abrir y editar seleccionan el motor por el sistema persistido. Las copias conservan el sistema. La biblioteca permite filtrar y muestra una etiqueta de juego en cada tarjeta. Los sistemas desconocidos se rechazan al guardar y no se abren con el motor equivocado.

## Persistencia y permisos

Se mantiene `public.characters` con `data` JSONB y versión optimista. El nuevo sistema se almacena dentro de `data.system`, `data.rulesVersion` y `data.heroes`; no requiere una tabla ni claves nuevas. La lectura/creación/edición/eliminación pública usan las políticas documentadas en public-deletion.sql. Los controles de acceso siguen en Postgres, no en el selector de juego.

El nuevo creador reutiliza la persistencia de borradores de pestaña incluyendo el sistema. Los catálogos son independientes: los IDs y las decisiones de un juego no pasan a los del otro. Los recursos de Héroes se validan en su motor; la validación de los personajes anteriores permanece disponible.

## PDFs y entorno

`npm ci`, `npm run dev`, `npm test` y `npm run build` siguen siendo los comandos de trabajo. El predev/prebuild reconstruye y verifica ambos originales con SHA256:

- manual-source/manifest.json → public/manual/the-unofficial-hollow-knight-rpg.pdf
- manual-source/heroes/manifest.json → public/manual/heroes-de-hollownest-v1.pdf

Los PDF generados no se versionan; sí sus fragmentos y manifiestos. Los archivos se descargan solo al pulsar el enlace; no se incrustan 39 MB de manuales en la página inicial. `public/assets/heroes/cover.png` es una representación de la portada del PDF aportado, con manifiesto de procedencia.

## Límites y verificación

El motor de Héroes automatiza estadísticas, recursos, límites de selección, equipo inicial, crecimiento, usos limitados explícitos, tiradas, coste de conjuros, daño al resistir, curación propia y Corrupción de conjuros. El GM sigue resolviendo blancos, alcance, estados, efectos temporales, daño a terceros, condiciones de terreno, usos ambiguos y transformaciones. No hay un simulador completo de combate ni una tienda automática. Las habilidades o conjuros propios de la mesa pueden registrarse como notas/objetos; no se inventaron nuevas opciones de catálogo como si fueran oficiales.

La ficha digital no replica una ficha impresa inexistente en este archivo. La prueba del borrado administrativo y la configuración de la cuenta real siguen pendientes por falta de permisos del conector en el proyecto Hallownest. Los nuevos cambios aún no se verificaron con Supabase remoto. La publicación por comandos sigue bloqueada por la conexión Git de esta sesión; no se usó el navegador para nuevos commits.


## Origen, tribu o comunidad

El campo ofrece un selector con ayuda contextual y “Otro origen” para escritura libre. Héroes utiliza diez procedencias extraídas de sus páginas raciales (incluye Sendero Verde y Cuenca Antigua por separado). Elegir una raza sugiere su origen solo si no se ha fijado otro. Cambiar de raza actualiza únicamente una sugerencia automática; nunca una elección personal. El sistema anterior ofrece cuatro ideas narrativas y texto libre, sin presentarlas como tribus oficiales ni asignar bonos.

Los orígenes guardan un identificador más el texto legible, para traducir nombres y ayudas ES/EN sin traducir ni alterar el contenido personalizado. Los personajes antiguos con origen escrito conservan ese texto bajo “Otro origen”.
