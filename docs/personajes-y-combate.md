# Guardado, creación y combate

## Guardado y copias

El nombre y el creador se recortan con `trim` en ambos creadores y antes de guardar. Una comparación estable detecta fichas idénticas aunque cambie el orden de claves o haya espacios alrededor de esos nombres. Se excluyen únicamente identificadores de almacenamiento, versión, historial, procedencia y fechas externas; se conservan todos los datos del personaje, incluidos notas, recursos, equipo y orden de listas. Compartir solo el nombre no bloquea dos personajes diferentes.

Duplicar propone `Nombre (Copia)` o `Nombre (Copia 2)`, etc., con sufijo localizado y respetando los 100 caracteres. Se conserva el nombre editable. Los guardados del mismo objeto en curso se agrupan. Una creación conserva un UUID entre reintentos: si la base guardó la hoja pero se perdió la respuesta, el reintento recupera esa fila y no vuelve a insertarla. Las actualizaciones usan ID y versión; nunca se convierten en una inserción cuando falta la fila o hay un conflicto.

Una creación confirmada actualiza la biblioteca en memoria y el borrador pasa a tener ID inmediatamente, sin depender de una segunda lectura de la base. No se sustituye un fallo por una biblioteca vacía ni por un supuesto guardado local. Las peticiones de lectura/guardado se cancelan tras 15 segundos sin respuesta. Los errores de red/respuestas mal formadas muestran: «En este momento no puedes realizar esta acción. Por favor, trata después de unos minutos.» Los conflictos y duplicados tienen mensajes distintos, ES/EN.

### Protección adicional de Supabase

En un proyecto existente ejecutar **solo** `supabase/character-deduplication.sql` desde el editor SQL del proyecto Hallownest. No ejecutar `schema.sql` sobre la tabla existente: es el bootstrap para proyectos nuevos.

El script define normalización de nombres, huella SHA-256 de contenido normalizado, índice único y trigger de trim. El índice impide duplicados incluso entre solicitudes simultáneas de distintos navegadores. No cambia RLS, no usa `SECURITY DEFINER`, no expone claves y no elimina personajes. Las funciones son invocadoras y deterministas; el trim reproduce los caracteres que elimina JavaScript. Si existen duplicados exactos anteriores, el índice falla y revierte toda la instalación: revisar las filas y decidir cuál conservar antes de reintentar. No se fusionan ni borran automáticamente.

**Estado:** script y bootstrap comprobados en PostgreSQL local mediante PGlite 0.5.15, incluidas inserción/actualización duplicada, trim, rol `anon`, RLS y reinstalación. Falta aplicarlo en Supabase remoto: el conector disponible no tiene acceso administrativo al proyecto Hallownest. La validación previa del cliente funciona sin esa instalación, pero la garantía entre solicitudes concurrentes depende del índice remoto.

### Incidente de Pelor

El 9 de noviembre de 2026 se leyeron dos filas públicas: `Pelor` en nivel 1 y `Pelor ` en nivel 2. Ambas pasaron validación y progresión sobre copias locales; el error JSON original no pudo reproducirse y no se afirma que hubiera una caída de la base. Por petición del usuario, se conservó el ID del nivel 2, se recortó su nombre y se retiró la fila de nivel 1, comprobando ID/versión antes de ambas operaciones y verificando el resultado después. Se guardaron respaldos locales en `work/pelor-before-repair.json` y `work/pelor-after-repair.json`; no se incluyen datos de jugadores ni esos respaldos en Git.

## Nivel y creación

Home muestra el nivel de Héroes de Hollownest y los hitos de The Unofficial Hollow Knight RPG; no inventa niveles para este último. En identidad de un nuevo Héroe se elige nivel 1–5. Sus HP, reserva de Alma, ranuras, presupuesto de hechizos y habilidades desbloqueadas siguen el nivel elegido. Las selecciones de raza y clase conservan ese nivel. Los recursos empiezan llenos, con 0 EXP. Las elecciones de hechizos y Artes siguen siendo del jugador. Al bajar el nivel del borrador se eliminan elecciones que ya no estén disponibles y se desactivan los últimos amuletos si exceden ranuras; no se elimina equipo poseído. El editor de una hoja guardada no permite saltarse la progresión mediante ese selector.

## Teléfono y dados

El resumen del creador y del editor de equipo es una cabecera compacta plegable en móvil/tablet: HP, Alma y nivel quedan a mano; el detalle solo se expande por petición. El estado se conserva durante la sesión del creador. El detalle expandido tiene altura y desplazamiento limitados. En escritorio se mantiene la referencia lateral completa.

En teléfono los dados giran sobre su eje en un panel centrado durante 1,2 segundos, luego conservan la cara del resultado hasta clic/toque. El resultado sigue procediendo del motor de reglas. Se utiliza proyección poliédrica en Canvas para evitar depender de WebGL móvil. Se muestran todos los dados, incluidos los dos d20 de ventaja/desventaja; las tiradas grandes usan cuadrícula. Escritorio conserva la trayectoria física de medio segundo. Se mantienen las preferencias de animación/sonido y la opción de activar 3D expresamente si el sistema recomienda reducir movimiento.

Se comprobó visualmente la animación de dos dados y el resultado persistente a 393×852, y el uso de los controles de HP con cantidades 1, 3 y 4. La cobertura automática incluye orientación horizontal, varios tipos de dado y hasta 40 dados, resultado en la cara correcta, tamaño/foco de controles y plegado accesible. Queda comprobar en Safari de un iPhone 15 físico; la emulación de tamaño no equivale a una prueba en ese dispositivo. La revisión visual adicional quedó interrumpida por la autorización de la herramienta de Windows.

## Recursos, tiradas y combate

Vida y reserva de Alma usan `− [cantidad] +`. Vacío equivale a 1; el valor escrito es una cantidad a sumar/restar, no el total actual. No se guarda al salir del input: solo al pulsar un botón. Se respetan 0/máximo y las restricciones de curación de amuletos. El guardado es inmediato y los controles tienen etiquetas accesibles y tamaño táctil.

Volver a tirar reemplaza el resultado no confirmado, mantiene ventaja, modificadores y elecciones de features, y no cobra recursos/usos/desgaste. No cambia las reglas de repeticiones parciales de d6, que conservan sus límites y el mejor resultado. Solo confirmar aplica el uso y lo guarda. Los hechizos cobran en Lanzar/confirmar; las tiradas de daño/curación no cobran otra vez. Una tirada de lanzamiento de curación no cura por error con su d20: la curación se resuelve con su fórmula propia. Las habilidades con coste tienen confirmación explícita, comprobación de límites/recargas, descuento de Alma y corrupción opcional.

El botón ¿Qué hacer en combate? abre una guía lateral ES/EN con nueve secciones, acciones del turno, ataques/daño, Esquivar, Resistir, Parry, recuperación de Defensa, oportunidades y Alma; enlaza las páginas 12–18 de la guía 2.6. Conserva el resplandor dentro del panel.

### Decisiones explícitas del usuario sobre la guía 2.6

- **Alma:** a 0 se aplican −2 DES y −2 FVO a tiradas y habilidades dependientes. Se muestra aviso. Recuperar **1 o más** quita las penalizaciones; sustituye para esta plataforma el umbral de 3 del PDF.
- **Defensa:** cada resistencia confirmada añade desgaste para la siguiente defensa (1, o 2 con Bendición de Joni). El valor se conserva entre turnos, combates y descansos hasta pulsar **Reiniciar defensa**; sustituye la recuperación automática anterior. Daño mínimo al resistir: 1. Cancelar/repetir una vista previa no añade desgaste.

Se conserva el ajuste previamente acordado de costes de hechizos fallidos, documentado en Ajustes de la plataforma; esta actualización no cambia ese acuerdo.

## Verificación final

163 pruebas pasan y el build de producción termina correctamente. Permanecen los avisos conocidos de Sass/Bootstrap y tamaño del paquete. Se validó el SQL en PostgreSQL local con rol público y nombres con tabulador/espacio no separable. La verificación remota final se limitó a los dos IDs revisados de Pelor: quedó una única fila conservada, con nombre `Pelor` y nivel 2. No se realizó una lectura general de otros personajes. Cambios de aplicación sincronizados con el checkout de Git, sin commit/push ni despliegue en esta etapa.
