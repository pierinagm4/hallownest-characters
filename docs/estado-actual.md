# Estado de implementación

El creador incluye navegación por pasos, selección de rasgos base y subrasgos dependientes, sendas, competencias, inventario, amuletos, técnicas e hitos. Los siete espacios de rasgos base y el máximo de Hunger se comprueban al añadir, repetir o cambiar costes. Los subrasgos no consumen espacios base. Hay ayudas para principiantes y presupuesto restante.

Los catálogos contienen nombres y descripciones ES/EN con página del manual; el idioma seleccionado controla ambos. Las traducciones necesitan revisión editorial; el original inglés puede consultarse. La guía ofrece el PDF original inglés descargable, reconstruido durante el build a partir de dos fragmentos con verificación SHA256.

La página 125 del manual enlaza el suplemento de equipo inicial: https://docs.google.com/document/d/17jlhvsV43FmRmO5IxjNSSgqJtmZ3ZNB9Lb9sMO_r0Y8/edit . Propone campañas de baja (100 Geo), media (200) y alta potencia (1000); el GM puede adaptarlas. El creador permite elegir el paquete y sus objetos, registra modificadores Worn/Piecemeal y concede el Geo una sola vez. Destitute/Pampered ajustan el dinero inicial según páginas 17–18. Los amuletos se añaden sin sintonizar. Las compras adicionales y descuentos del saldo se registran manualmente; no hay tienda automática. No se elige un objeto específico sin la decisión del jugador. No se aplican las variantes opcionales de compra de amuletos por defecto.

La hoja permite consultar descripciones y preparar tiradas desde atributos, habilidades y ataques explícitos. Los efectos condicionales de combate, decisiones del GM, opciones especiales de rasgos y aprendizaje requieren consulta y ajustes manuales. No es un motor completo de combate. Las notas de modificadores están disponibles desde el detalle del objeto; los ataques de armas desgastadas parten de Quality 0 y la armadura de piezas resta 1 Bulk.

Se verificaron lectura, creación, actualización, persistencia tras recarga y deshacer en Supabase desde el sitio desplegado original. No se verificó la eliminación administrativa por falta de sesión admin. El registro técnico “Prueba de conexión” se conserva para revisión por la administradora. No se usaron claves privilegiadas.

Validación local: 46 pruebas de dominio, catálogos, idiomas, dependencias, límites y equipo inicial; build Vite correcto. Persisten avisos de deprecaciones Sass de Bootstrap y tamaño del bloque JS. La revisión visual de la nueva versión está pendiente de una vista accesible: el navegador de esta sesión bloquea archivos locales y no alcanza el servidor local. Se entrega una vista HTML autónoma para revisión manual.

El subpaso de rasgos permite comparar tarjetas por categoría y filtrar por nombre o efecto, con subrasgos contextuales bajo cada padre. Los costes, atributos y requisitos clave se resaltan sin alterar el contenido. Las explicaciones de Cute/Spook incluyen usos, ejemplos, reparto del bonus y referencias p.8, p.10 y p.124.


La hoja abre un panel lateral de tirada (ventana inferior en móvil) desde cada atributo: número de d6, repetición automática por 0,5, ajustes opcionales, coste de Stamina, resultados, selección limitada de repeticiones y conservación del mejor resultado. El historial y el gasto solo se aplican al confirmar. Gastar Stamina en el campo de coste no añade dados automáticamente.

La administración valida el usuario y su rol app_metadata, ofrece búsqueda/paginación y confirmación por nombre. Una eliminación exige rol válido, versión revisada e ID devuelto por el servidor. La configuración real de la cuenta sigue pendiente: el conector rechazó tanto la consulta de políticas como la de avisos del proyecto Hallownest por falta de permisos. No se modificó EventOr ni se eliminó ningún personaje. Ver docs/administracion.md y supabase/admin-setup.sql.

La introducción ya no supone experiencia en RPG o D&D. Añade glosario contextual y un campo de origen, tribu o comunidad, exclusivamente narrativo. El PDF aportado no define un catálogo de razas/tribus con paquetes de capacidades; no se añadieron bonos por procedencia.


La hoja muestra todas las secciones de inventario y equipo incluso vacías, con un panel de gestión sin volver al creador. Permite añadir/quitar entradas, cambiar cantidades, marcar objetos transportados, sintonizar amuletos, preparar técnicas y registrar hitos. La edición es un borrador hasta guardar equipo; cancelar no escribe en Supabase.

Las notas se editan en la hoja con guardado explícito, contador y aviso de cambios. Un borrador por personaje se conserva en la pestaña al abrir otras herramientas; si cambia la nota guardada se conserva el borrador para compararlo antes de guardar. Notas y Geo se registran en el historial y pueden deshacerse. El Geo permite recibir, gastar y ajustar el saldo, rechazando negativos y fracciones. La restricción de servidor para Geo está preparada en supabase/geo-nonnegative.sql y pendiente de aplicar.

Hunger permanece calculado por tamaño y rasgos. Belly se registra por separado, admite negativos, informa los intervalos del manual p.8 y permite aplicar la pérdida por descanso (incluye el mínimo especial de Feral, p.17). Los efectos de comida, recuperación y penalizaciones se aplican manualmente con el GM. Las hojas antiguas sin Belly no se asumen llenas: muestran “sin registrar” hasta confirmar un valor.

Los cambios posteriores al PR #1 siguen locales y no están desplegados. La terminal no pudo conectar con GitHub (getaddrinfo thread failed to start). Se mantiene el script de publicación por comandos, sin usar el navegador para nuevos commits. El build funciona con los avisos ya documentados de Sass y tamaño del bloque JS. La revisión visual de esta última versión sigue pendiente; el HTML autónomo de revisión se regeneró con el build final.


## Ampliación multisistema · versión 0.2.0

Crear personaje abre la elección entre The Unofficial Hollow Knight RPG y Héroes de Hollownest. La biblioteca etiqueta y filtra por sistema; los personajes antiguos siguen en el primero. Los motores, catálogos y hojas no comparten reglas. La validación de Héroes cubre las 63 combinaciones de nueve razas y siete clases, con doce conjuros, nueve amuletos y catorce piezas de equipo inicial verificadas en el nuevo PDF.

La Guía contiene ambos PDF originales, reconstruidos con verificación SHA256. El original de Héroes tiene 43 páginas y 3,8 MB y no contiene una ficha en blanco. Su hoja digital se construyó con los campos del manual. Los ajustes autorizados se documentan en docs/heroes-reglas.md, se conservan separados del PDF y se muestran en ambos idiomas dentro de la plataforma.

Origen, tribu o comunidad ofrece opciones descritas y texto libre. Las procedencias de Héroes se sugieren por raza sin sustituir decisiones personales; el primer sistema usa ideas narrativas sin bonos ni tribus oficiales inventadas.

Validación final: 69 pruebas locales correctas; build de Vite correcto y ambos PDF verificados. Persisten los avisos conocidos de Sass/Bootstrap y tamaño del bloque JS. La última versión sigue pendiente de revisión visual en un navegador accesible y de prueba contra Supabase remoto. Git volvió a fallar al conectar con GitHub; no se hicieron nuevos commits desde el navegador. El script de publicación por comandos incluye todos los archivos nuevos.


Actualización de selección racial: selector único, panel contextual e imágenes originales transparentes para las nueve razas; referencia de página. Se conservan las tarjetas de clases. Validación de esta actualización: 72 pruebas correctas y build correcto. La vista HTML local está actualizada; todavía no se publicó en Netlify.


Las clases ahora usan un selector con un único panel de atributos, equipo inicial, conjuros y habilidades por nivel. Sus páginas no contienen ilustraciones propias, por lo que no se asignaron retratos ajenos. Se retiró de la creación el aviso de Geo inicial solicitado; el campo y la protección contra saldos negativos permanecen. Validación: 75 pruebas y build correctos.


### Actualización: totales y hoja de Héroes

Resumen dinámico con desglose de modificadores durante la creación y gestión de equipo, imágenes de los nueve amuletos, guía de primera sesión, ficha organizada según las imágenes aportadas, habilidades de exploración y progresión automática por EXP. Verificación: 82 pruebas pasan; compilación de producción revisada. Cambios locales pendientes de publicación; las credenciales administrativas de Supabase y su configuración remota siguen pendientes de ejecutar según la guía de administración.

Vida y Alma: se elimina el botón estrecho de guardar. El valor se guarda al confirmar o salir del campo, con estado de guardado y error visible; +1 y −1 mantienen su guardado inmediato.

Actualización de habilidades: contadores solo con límite/recarga, activación independiente del coste de Alma, ataque cuerpo a cuerpo permanente, navegación directa a habilidades, efectos propios temporales y bonos condicionales en tiradas. Imágenes de raza y amuletos en la hoja. Verificación actual: 89 pruebas pasan y compilación de producción correcta. Cambios locales pendientes de publicación.

Auditoría de ataques: Brazos Cortantes identificado como ataque natural con Fuerza una sola vez, sin inventar dado de daño; condiciones de Corte Preciso y Rayo Concentrado añadidas a las tiradas. Disciplina guerrera comprobada para daño básico y excluida de conjuros/habilidades. 93 pruebas pasan. Cambios locales pendientes de publicación.

Diseño de hoja: columnas independientes para evitar el hueco bajo estadísticas; equipo inmediatamente después en escritorio, orden de lectura adaptado a móvil. Campos de HP y Alma con ancho completo, etiqueta asociada y mensaje de guardado debajo. 93 pruebas pasan y compilación correcta.

Permisos actualizados: cualquiera puede eliminar desde Home y desde ambos sistemas, con nombre exacto y versión revisada; soporte local y remoto. Aplicar supabase/public-deletion.sql en el proyecto real: el conector rechaza el acceso. 96 pruebas pasan; compilación correcta. La publicación por consola sigue bloqueada por getaddrinfo() thread failed to start.

Bienvenida de Héroes antes del paso 1: siete temas para novatos, atributos y recursos, raza/clase, habilidades, equipo y acuerdos con el GM, bilingüe. Enlace de consulta desde identidad. Pasivas con etiqueta y tratamiento morado en selección racial y hoja, con colores específicos claro/oscuro. 100 pruebas pasan y compilación correcta.

Sugerencias de nombres compartidas por ambos creadores: género opcional, diez nombres por lista en orden alfabético, selección mediante botones y nombre libre. El cambio de género no sustituye un nombre existente. Campo persistido en borradores y ediciones. 103 pruebas pasan y compilación correcta.

Selección de género actualizada: obligatoria en identidad de ambos creadores, mediante dos tarjetas de radio sin opción preseleccionada. Foco visible, selección marcada, animación discreta de sugerencias y respeto a movimiento reducido. Se conserva el nombre al cambiar de género. 105 pruebas pasan y compilación correcta.

Selector de género compacto junto al nombre en escritorio; apilado en móvil. Mientras el nombre esté vacío se muestran ambas listas alfabéticas, incluso si el género ya está elegido. Elegir un nombre no infiere el género; sigue siendo obligatorio. Producción: https://hallownest-characters.netlify.app/ . 106 pruebas pasan y compilación correcta.

Botones primarios: variables de Bootstrap y estados hover/foco/activo/deshabilitado alineados con las paletas propias, para todos los Continuar. Dados: visualización 3D con Three.js 0.187.0 fijado, d2/d4/d6/d8/d10/d12/d20, sonido sintetizado opcional y preferencia persistente. Animación de giro/rebote, no simulación física que determine resultados. El motor de reglas genera los resultados antes de visualizar; repeticiones animan las caras nuevas y conservan la regla de mejor resultado. Se puede omitir la animación; movimiento reducido o falta de WebGL conserva el resultado normal. Geometrías y preferencias comprobadas; falta revisión visual y de audio en dispositivos reales. 110 pruebas pasan y compilación correcta.

Dados a pantalla completa: capa superior transparente sobre el formulario, recorrido desde un borde, giro y rebotes antes de mostrar el resultado. Alternativa de proyección 3D en Canvas cuando WebGL falla o pierde contexto; con movimiento reducido se muestran dados estáticos. Posiciones finales verificadas en tamaños de móvil/tablet/escritorio y prueba de dibujo del resultado d20 en la alternativa sin GPU. 112 pruebas pasan y compilación correcta; pendiente comprobación visual en navegador del usuario tras publicar.

Física de dados: cannon-es 0.20.0 con cuerpos convexos, suelo, cuatro paredes, fricción, restitución y colisiones entre dados. La trayectoria se calcula antes de dibujar y el valor solicitado se asigna a la cara superior de la orientación física final, conservando las parejas opuestas del d6. No se cambia el resultado del motor de reglas ni se fuerza un giro de asentamiento. Sonido sincronizado con impactos y cancelación al omitir. Comprobada detención de los siete tipos de dado y prueba con cuarenta d20. 114 pruebas pasan y compilación correcta. Pendiente revisión visual en dispositivos reales.

Duración de dados: reloj de reproducción iniciado en el primer fotograma y protegido frente a pausas del navegador. La reproducción sigue la duración de la simulación hasta el reposo; no hay cierre automático por segundos. El resultado queda visible y la animación deja de consumir fotogramas hasta que el jugador pulse Continuar. Movimiento reducido conserva el resultado estático hasta confirmación. 116 pruebas pasan y compilación correcta.

Dados: cerrar con clic/toque en cualquier punto de la capa; mantiene resultado en la hoja. Lanzamientos más enérgicos con ángulo, altura, fuerza, giro, fricción y restitución variables. Menor frenado inicial y paredes más elásticas para recorridos y rebotes múltiples; la animación sigue terminando al reposar el cuerpo. Añadidas pruebas de diferencias entre lanzamientos y varios contactos con paredes. 117 pruebas pasan y compilación correcta.

Ajuste solicitado: la trayectoria física completa se reproduce en 0,5 segundos; después la cara final queda visible hasta clic/toque, sin cierre automático. La opción explícita Dados 3D prevalece sobre movimiento reducido del sistema; este solo determina el valor inicial de la preferencia. Se evita el salto inmediato al fotograma final con la animación activada. Sonidos de impacto comprimidos y espaciados para evitar saturación. 119 pruebas pasan y compilación correcta.

Afinación del movimiento: menor fuerza, altura y velocidad angular, paredes menos elásticas y mayor fricción/amortiguación. Mantiene variación entre tiradas y reproducción de medio segundo, evitando recorridos de pinball. Prueba de rebotes y distancia recorrida actualizada al comportamiento contenido. 119 pruebas pasan y compilación correcta.

Actualización 2.6 en curso: catálogos ampliados, PDF de reglamento sustituido, compendio de armas y seres, ilustraciones de las fuentes y sección de monturas con doma, HP, notas, movimiento y caídas. Detalle y pendientes en `heroes-v26.md` y `monturas-v2.6.md`. No se ha desplegado ni eliminado personajes remotos durante esta etapa.

Corrección de Continuar: se eliminó la regla de posición `.wizard-actions .btn:first-child` que también afectaba a la acción principal dentro de contenedores anidados. El estilo discreto se aplica únicamente al botón de guardar borrador. Verificado contraste de Continuar en los pasos interiores y ambos temas en navegador local. Amuletos: sustituidos 24 recortes panorámicos por las ilustraciones individuales con canal alfa de la guía 2.6; extracción reproducible y manifiesto de xrefs/hash actualizado. En el creador, Descripción y reglas muestra solo texto y referencias, sin repetir la imagen de la tarjeta. Ninguna regla, atributo, coste ni descripción del catálogo se ha modificado.

Compendio de seres: 46 fichas con ataques y habilidades completos, comportamiento publicado y botín opcional, todo ES/EN. Pasivas moradas y resplandor conservado dentro del panel. Incluye fases, recargas, efectos al morir, recompensas y referencias; las diferencias de estados generales se resuelven según guía 2.6 con aclaraciones visibles. Faltantes y ambigüedades se señalan expresamente. Ver `compendio-seres.md`. Revisión local en español/oscuro e inglés/claro a 390 px sin desbordamiento horizontal; cierre con Escape. 144 pruebas pasan y build correcto. Cambios locales; sin despliegue en esta etapa.


## 9 de noviembre de 2026 · Guardado y combate

Pelor conservado en nivel 2 en Supabase y nombre recortado; fila de nivel 1 retirada con respaldo local, por petición del usuario. Duplicados de contenido detectados antes de guardar, nombres con trim, copias con sufijo, reintentos de creación con ID estable y mensajes de conexión amigables con plazo de 15 segundos. Índice único y trigger revisados en PostgreSQL local; el usuario informó haber ejecutado `supabase/character-deduplication.sql` en el proyecto remoto. Se verificó la función de normalización con un ejemplo sin datos de personajes; el rol público no permite inspeccionar directamente el índice único.

Home muestra nivel/hitos; nivel inicial 1–5 en Héroes con cálculos automáticos. Resumen móvil plegable, dados centrados en teléfono mostrando todos los resultados y Volver a tirar sin cerrar el panel. HP y Alma con −/cantidad/+; habilidades de pago con confirmación, penalización a 0 Alma y recuperación desde 1 por petición expresa. Defensa conserva desgaste hasta Reiniciar defensa. Guía de combate lateral y compendio ampliado con amuletos, clases y razas ES/EN. Detalles y límites de revisión visual en `personajes-y-combate.md`. No se afirma haber reproducido el error JSON original ni haber probado Safari físico.


## Revisión para publicación · 9 de noviembre de 2026

186 pruebas aprobadas, build de producción correcto y cambios sincronizados para commit/push. Incluye guardado robusto y duplicados, navegación y selección inicial de nivel, interfaz móvil y dados 3D activados por defecto, referencias del compendio y corrección de Uumuu, selector ilustrado de razas, categorías de conjuros restringidas por clase en todos los niveles, creación condicional de artes después de Clase, editores separados con estadísticas plegables, sustitución de artes, Resistir como puntos de reducción sin pérdida automática de HP, Parry y limpieza de textos repetidos. Los avisos de Sass/Bootstrap y tamaño de paquete siguen siendo conocidos. No se afirma una validación en un iPhone físico ni una comprobación del despliegue remoto.
