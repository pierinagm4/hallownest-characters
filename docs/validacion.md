# Validación y próximos pasos

Instalación npm realizada; lockfile generado y auditoría inicial sin vulnerabilidades. Pruebas unitarias y build se ejecutan con `npm test` y `npm run build`. Las advertencias de Sass vienen de Bootstrap 5; no bloquean la compilación.

Comprobación final: `npm ci` completado desde lockfile (35 paquetes, auditoría sin vulnerabilidades), 6 tests aprobados y build de producción exitoso. En Windows fue necesario detener Vite para liberar la biblioteca nativa de Rolldown antes de la instalación limpia. Los servidores de QA quedaron detenidos; arrancar con `npm run dev`.

Las pruebas cubren dados/éxitos, copias base/completa e independencia de objetos, validación, snapshots, templates, rerolls y paridad de traducciones. La validación remota de RLS requiere proyecto Supabase y no está realizada. No hay cuenta admin preconfigurada ni despliegue Netlify.

QA observado en Chrome local: creación con nombre/creador, selección Small, Heart6/Soul3/Stamina3 iniciales, guardado y relectura tras recargar, cambio Heart6→5, deshacer Heart5→6, copia con creador propio y versión1, cambio de etiquetas ES/EN. Captura del resultado en `../hallownest-preview.png` respecto a la raíz del proyecto. No se realizó todavía QA visual con tamaños de viewport móvil/tablet ni se ejercitó el flujo completo de tiradas en navegador; motor de dados y rerolls cubierto por tests unitarios.

Checklist remoto en proyecto de prueba:

1. Ejecutar esquema y comprobar tabla, policies, grants y advisors.
2. Como anon: insertar y leer personaje, editar versión N→N+1; intentar DELETE y confirmar denegación.
3. En dos sesiones: editar misma versión; la segunda debe fallar sin sobrescribir.
4. Anónimo y autenticado sin rol: DELETE permitido tras aplicar public-deletion.sql; comprobar únicamente sobre un registro desechable creado para la prueba.
5. Probar payload con nombre vacío/ausente o demasiado grande: denegado.
6. Confirmar que bundle solo tiene URL/publishable key; ninguna clave secret/service_role.

Siguientes cortes: completar catálogos desde PDF y pruebas de dependencias; estructurar todos los campos de las tres páginas de ficha; motor de acciones y temporales; milestones con elecciones y undo; paginación/búsqueda, validación de payload servidor y antiabuso; pruebas de RLS automatizadas; QA de 375/768/1440px, teclado, contraste y lectores de pantalla.

Actualización con referencia EventOr: wizard de cinco pasos, resumen lateral, borrador en pestaña, regreso sin perder valores y cambio de idioma durante edición. 8 tests aprobados antes de la última mejora de reanudación. La nueva disposición aún no se revisó visualmente en navegador; la QA de tres pasos anterior no valida este rediseño.


## Verificación de la versión 0.2.0

69 pruebas locales, incluidas separación de sistemas, las 63 combinaciones raza/clase, catálogos y traducciones, equipo inicial, límites de conjuros/ranuras, progresión, dados d20 y críticos, costes de fallo, Corrupción, estados de reserva, resistencia, duplicados y orígenes. Ambos PDF se reconstruyen y verifican en el prebuild. Esta comprobación no sustituye la revisión visual ni la prueba del nuevo flujo contra la base remota.
