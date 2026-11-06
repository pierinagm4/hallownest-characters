# Referencia de experiencia de usuario: EventOr

Se revisaron los archivos del ZIP de eventos como referencia de diseño, sin ejecutar su código. Su creador tiene tres paneles, indicadores de paso activo/completado, campos que aparecen según opciones, validación por etapa, columnas centradas y estado de carga en el envío. Su i18n usa claves, interpolación y atributos accesibles.

Adaptación al RPG:

- Cinco etapas nombradas: identidad; cuerpo/origen; rasgos/habilidades; equipo/progresión; revisar/guardar. Evita concentrar once campos largos en un solo paso.
- Indicador de progreso con número, texto, estado completado y `aria-current`.
- Contenido principal y resumen lateral que se apilan en pantallas pequeñas.
- Captura de valores antes de Atrás y cambio de idioma; borrador en sessionStorage, sin publicarlo hasta guardar el personaje.
- Plantilla en el paso de cuerpo con explicación de que cambiarla reinicia atributos/recursos.
- Acciones de salida, atrás y continuar/guardar diferenciadas; foco en el título de la nueva etapa.

No se copian datos de eventos, autenticación de invitados, Maps, CSS completo ni credenciales al proyecto. Las reglas y permisos del RPG siguen siendo los acordados para personajes. Pendientes: catálogos con opciones condicionales, errores inline, loading visible en todas las operaciones y prueba visual de breakpoints.
