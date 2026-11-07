# Revisión de aventuras para el Compendio de Héroes de Hollownest

## Criterio obligatorio de fuentes

**La guía de juego 2.6 siempre tiene prioridad.** Estas aventuras son material complementario; no sustituyen las reglas, atributos, costes, límites ni efectos de la guía. No se completan silenciosamente valores ausentes o ilegibles de la 2.6 con cifras de una aventura. Si hay una discrepancia, se conserva la 2.6 y se registra la referencia complementaria por separado.

También se evita duplicar entradas existentes del Forjador olvidado 1.1 y Seres de Hallownest 1.3. Cuando una aventura contradiga esos catálogos y la guía no resuelva la diferencia, no se sobrescribe automáticamente la entrada ya revisada.

Esta revisión identifica candidatos; **no incorpora todavía entradas de las aventuras al catálogo público ni cambia personajes**. Los números de página corresponden al PDF y coinciden con la numeración visible en las páginas comprobadas.

## Fuentes revisadas

| Documento | Páginas | SHA-256 |
|---|---:|---|
| Cenizas de Cuenca Antigua | 31 | `e31cc84f682f2f36d1b44440c1dd31aea5b6983ec97c30cad19daba77c4fb8c2` |
| Eco de las Lágrimas 1.0 | 19 | `3fe40b0fa134d0b0a51b0c69f7fd45a90f3fe954b7b2092f16edc34afb6d3861` |
| El hambre del abismo 1.2 | 23 | `1e1a32e1028a88a55443dea112252bc3a4a2d73f4297443836ca2672f61e78da` |

Se extrajo el texto de las 73 páginas y se revisaron visualmente las fichas de amuletos con texto incrustado en imágenes. La extracción de texto por sí sola no recoge sus efectos ni sus ranuras.

## Contenido nuevo que sí aporta al Compendio

### Armas: cuatro entradas nuevas, no ocho duplicadas

| Entrada | Datos publicados útiles | Fuente | Antes de automatizar |
|---|---|---|---|
| Espada Espinosa | Ligera; daño `1d6 + DES`; +1 daño contra criaturas pequeñas; ataque adicional si quedan más de 2 casillas de movimiento, una vez por combate | Hambre p.7; Cenizas p.14 | Registrar el ataque adicional una vez por combate; comprobar objetivo pequeño y movimiento como condiciones. No inventar precio. |
| Hacha de Raíz Ácida | Pesada, dos manos; `1d8 + FUE`; +`1d4` contra DEF base ≥5; crítico reduce DEF del objetivo en 1 hasta el final de su próximo turno | Hambre p.7; Cenizas p.14 | El bono depende de la DEF **base** del objetivo. El cambio de DEF corresponde al objetivo, no al portador. |
| Arco de Zarzas | `1d6 + DES`; alcance normal 4 y largo 8 casillas; crítico añade `1d4`; disparo opcional a un área 2×2 con salvación FUE o DES CD 10 para evitar `1d4` | Hambre p.8; Cenizas p.15 | Guardar ambos alcances. No inventar penalización a larga distancia si las reglas aplicables no la indican. Mantener el ataque en área separado del disparo normal. |
| Daga de la Niebla | Ligera; alcance 1; `1d4 + DES`; primer impacto desde cobertura o sin ser detectado añade `1d6`; +1 DES mientras se usa en combate; permite ataques con arma secundaria | Hambre p.8; Cenizas p.15 | El +1 DES es de combate, no una mejora permanente. El texto no limita con precisión los ataques secundarios: aplicar las acciones/límites de la 2.6, sin conceder ataques ilimitados. |

Las cuatro aparecen en ambas aventuras con fichas equivalentes: una sola entrada por arma y varias referencias de origen.

### Armaduras y amuletos nuevos

| Entrada | Datos útiles | Fuente | Estado |
|---|---|---|---|
| Caparazón de Hoja | Armadura ligera, +1 DEF; sin penalización a movimiento o sigilo; +1 a Esquiva contra ataques a distancia o de área; sin requisito racial/de clase | Hambre p.10 | Ficha detallada suficiente. El resumen de p.5 es menos preciso; usar la ficha completa, subordinada a la 2.6. |
| Coraza Reforzada | Armadura pesada, +2 DEF, −1 movimiento; reduce daño cuerpo a cuerpo en 1; requiere FUE ≥2 | Hambre p.10 | Ficha detallada suficiente. La reducción de daño no se transforma en otro +1 DEF. |
| Melodía Despreocupada | +1 FVO; reduce el daño recibido de cualquier fuente en 1, mínimo 1; la ficha muestra una ranura | Hambre p.13, ficha visual superior | Candidato complementario nuevo respecto al catálogo actual. No modifica las reglas generales de daño ni las restricciones que establezca la 2.6. |
| Marca de Resiliencia | +1 DEF al combatir contra enjambres | Hambre p.5 | Solo resumen. No se especifican ranuras ni una definición mecánica de enjambre: consulta/objeto de mesa, no sintonización automática gratuita. |
| Amuleto Vigoroso | +2 HP máximos mientras esté equipado | Hambre p.5 | Falta coste de ranuras y ficha detallada. No confundir con otros amuletos de HP. |
| Túnica de Niebla | Protección frente a estados como veneno y aturdimiento | Hambre p.5 | No define si es inmunidad, ventaja, bono a salvación o duración. No automatizar uno de esos efectos por suposición. |

### Consumibles, herramientas y materiales

| Entrada | Efecto publicado | Fuente | Información pendiente |
|---|---|---|---|
| Elixir de Resistencia del Alma | Recupera 5 HP y 1 punto de Alma | Eco p.13 | Cantidad de usos, acción de consumo y precio no especificados. Recupera **Alma actual**; no aumenta permanentemente el atributo RA. |
| Frasco de Ácido Neutralizado | Permite cruzar pequeños charcos de ácido sin daño | Hambre p.5 | No define duración, superficie máxima ni número de aplicaciones. No concede inmunidad general al ácido. |
| Bengala de Niebla | Iluminación/desorientación; +2 a Percepción en entornos oscuros | Hambre p.5 | Falta duración y detalle mecánico de la desorientación. El +2 es situacional. |
| Flechas Venenosas | `1d4` por turno durante 3 turnos | Hambre p.5 | No se especifican salvación, acumulación, cantidad de munición ni precio. No fusionar con Dardos Envenenados del Forjador. |
| Flor de Raíz Ácida | Recurso para antídotos o venta | Hambre pp.4 y 23 | No hay receta, rendimiento, coste de fabricación ni precio de venta. Puede existir como material; no como receta ya definida. |

## Contenido ya existente: reutilizar, no duplicar ni sustituir

- **Lanza Corta Cristalina y Cuchillas Gemelas:** Cenizas p.12; ya están en el Forjador.
- **Aguijón Esquirlado y Hoz de la Mantis:** Cenizas p.13 y Eco p.7; ya están en el Forjador.
- **Amuletos de Cenizas pp.9–11:** Coraza de Baldur, Corte Rápido, Útero Brillante, Vampirismo de Savia Sangre, Sangrecolmena, Hongo con Esporas, Coraza Robusta, Atrapa Almas y Piedra de Chamán. Ya existen en el catálogo de la guía 2.6.
- **Amuletos de Eco p.6:** Canción de Larvas y Blasón del Defensor ya existen. La ficha denominada «Corazón de Saviavida» comparte imagen y efecto con Corazón de Savia; tratarla como referencia/alias tras revisión, no como un segundo efecto acumulable.
- **Amuletos de Hambre pp.12–13:** Maestro de las Embestidas, Maestro de los Sprints, Devora Almas, Furia de los Caídos y Espinas de Agonía ya existen. Melodía Despreocupada es la entrada nueva identificada.
- **Seres de Eco:** Hwurmp (p.4), Error y Folly (p.11), Tuercealmas (p.14) y Maestro de las Almas (p.16) ya existen en Seres de Hallownest. Sus habilidades completas son útiles para enriquecer la ficha lateral tras comparar versiones, sin crear otro ser por cada aparición.
- **Seres de Hambre:** Maskfly (p.15), Tremarcría (p.16), Flukemon y Flukcg (p.18), reina, raíces y fase 2 (pp.20–21) ya tienen referencias en el bestiario. Las condiciones particulares del encuentro van en la aventura, no en el perfil genérico de la especie.

## Discrepancias que deben quedar registradas

| Caso | Diferencia encontrada | Decisión |
|---|---|---|
| Coraza de Baldur | La aventura Cenizas p.9 muestra dos ranuras; la entrada revisada de la guía 2.6 usa una | Conservar guía 2.6. |
| Útero Brillante | Cenizas p.9 muestra cuatro ranuras; guía 2.6 usa tres | Conservar guía 2.6. |
| Corte Rápido | Cenizas p.9 permite leer dos ranuras, pero la ficha 2.6 no permite confirmar el coste | Guardar la observación, sin rellenar automáticamente el coste de la 2.6 ni alterar sus otros bonos. Mantener la decisión del GM hasta aclarar la propia fuente principal. |
| Aguijón Esquirlado | Las aventuras lo llaman ligero; el Forjador lo clasifica medio | No sobrescribir el tipo actual automáticamente. Registrar variante por fuente si se necesita. |
| Hoz de la Mantis | Las aventuras la llaman pesada; el Forjador la clasifica media | No sobrescribir el tipo actual automáticamente. |
| Cuchillas Gemelas | Cenizas p.12 indica `1d4` por ficha y un ataque adicional; Forjador indica daño base `2d4` | No sumar ambos daños ni duplicar ataques. Conservar la entrada existente hasta resolver la variante dentro de las reglas principales. |
| Lanza Corta Cristalina | Cenizas p.12 añade dos manos y la posibilidad de usar 2 Alma obtenidos al atacar para daño o probabilidad del ataque siguiente | No añadir ese efecto a la entrada genérica sin registrar su origen. No convertir la recuperación de Alma en un aumento de RA permanente. |
| Devora Almas | El resumen de Hambre p.5 habla de 1 Alma adicional; su ficha de p.12 indica 2 Alma por enemigo con límite de 3 veces por combate | La guía 2.6 manda; no usar el resumen para modificar su ficha. |
| Matrona del Vacío | Cenizas p.24: cabecera y recompensa discrepan en Alma (10/15) y EXP (10/100 repartidos) | Mantener conflicto explícito para el GM. No automatizar una recompensa elegida por suposición. |
| Reina: fase 2 | Hambre p.20 vincula la fase tanto a destruir raíces como a caer por debajo del 50% de HP | Registrar como condición de encuentro ambigua, no imponerla a todos los ejemplares. |
| Recompensas permanentes | «Cristal Verde» da +1 RA permanente; otros objetos recuperan Alma | Distinguir aumento de atributo, aumento de reserva máxima y recuperación de recurso. No aplicar el mismo cálculo a todos. |

## Sección para GM: bestiario y recompensas de aventura

**Esta sección contiene nombres de jefes y botín.** Conviene mantenerla fuera del listado abierto a jugadores o, como mínimo, dentro de una sección de aventura claramente advertida. Ocultar una tarjeta en el navegador no es un control de acceso real; si se necesita secreto efectivo, el contenido debe entregarse solo a usuarios GM autorizados desde el servidor.

### Nuevas referencias de seres

| Ser | Fuente | Datos publicados | Incorporación propuesta |
|---|---|---|---|
| Husk Guard | Cenizas p.16 | HP 18, movimiento 4, DEF 3, FUE 4; maza `1d8 + FUE`; embestida `1d6 + FUE` cada 3 turnos; reducción física de 1; −1 a Esquiva; Alma 6, EXP 25, Geo `8d4` | Perfil de ser nuevo con ataques y condiciones. Imagen extraíble del PDF. No deducir otros atributos. |
| Seguidor del Vacío | Cenizas p.19 | HP 16, movimiento 5, DEF 3; daño base `1d6`; esfera `1d8 + FVO`; invocación/restricción cada 3 turnos; explosión de muerte `2d6`; Alma 7, EXP 10, Geo `7d4` | Perfil nuevo. Falta valor de FVO pese a usarse en el daño: dejarlo pendiente para el GM, no inventarlo. |
| Matrona del Vacío | Cenizas p.24 | HP 85, movimiento 4, DEF 4; varias acciones, fase 2, recargas y efectos críticos | Jefe nuevo de aventura. Separar las fases y los conflictos de recompensas; no mostrar secretos de su encuentro en una especie genérica. |
| Espectros del Vacío | Cenizas p.24 | Invocados: HP 12, FUE 3, DES 4, RA 3 | Perfil parcial dependiente de la invocación. Faltan DEF, movimiento y ataques completos; no presentarlo como enemigo completamente automatizado. |

Guerrero Descompuesto y Cangrejo del Canal se mencionan en Eco pp.9 y 19 sin bloque completo de estadísticas localizado. Heraldo del Vacío, Guerreros Espectrales y Criatura Parásita se mencionan en Cenizas p.28 sin ficha completa. Tampoco deben inventarse atributos para esas menciones.

### Botín y reliquias de aventura

| Entrada | Fuente | Datos útiles y límites |
|---|---|---|
| Núcleo del Maestro | Eco p.16 | Permite Explosión de Alma como acción adicional una vez por descanso largo. Hay varias acciones con ese nombre: el vínculo al efecto del jefe debe conservar su fuente, sin asumir un hechizo de jugador distinto. |
| Garra del Guardián | Eco p.17 | Se nombra como arma, pero no trae dado de daño, atributo ni alcance en esa página. Solo entrada narrativa hasta contar con ficha. |
| Fragmento del Guardián | Eco p.19 | +1 DEF y +1 RA durante 2 combates. Falta coste de ranuras. Registrar duración en combates, sin hacerlo permanente. |
| Amuleto del Santuario | Eco p.19 | Reduce en 1 el coste de una habilidad mágica durante un combate. Faltan coste mínimo, ranuras y detalle de uso. |
| Corazón del Vacío | Cenizas p.24 | +3 RA y pérdida de 1 HP por turno. Es un objeto legendario de aventura; no asumir equivalencia con otro amuleto del mismo nombre del videojuego. |
| Garra Fragmentada de la Matrona | Cenizas p.24 | Material para forjar un arma o vender por 50 Geo. La receta y el arma resultante no están definidas. |
| Escama Ácida | Hambre p.21 | Material de fabricación. No hay receta ni precio precisos. |
| Ira de las Crías | Hambre p.21 | Aumenta daño de invocaciones o explosiones, sin cifra ni ranuras. No automatizar un bono inventado. |
| Cristal Verde | Hambre p.21 | +1 RA permanente al personaje que lo recoja. Recompensa concedida por el GM, no bonificación genérica por poseer cualquier cristal. |
| Amuleto Luminoso y gema con bendición de Unn | Cenizas p.28 | Protección/debilitamiento de trama sin cifras completas. Objetos de misión o notas del GM; no equipo de creación por defecto. |

### Material para una sección de Aventuras, no para las fichas públicas

- Mapas de escenarios, salas y rutas: permiten una galería de aventura para el GM. Cenizas añade mapas extra en pp.29–31; conservar créditos visibles de los ilustradores al reutilizarlos.
- PNJ, comerciantes y diálogos: Yhoru y Syrma en Cenizas, Testigo Quebrado en Eco, Ziza, Lurien y Filla en Hambre. Útiles para fichas narrativas, sin inventarles estadísticas de combate.
- Tablas de encuentros/sucesos: Eco p.19, Hambre p.23 y Cenizas p.28. Pueden ofrecer tirada `1d20` al GM, pero las pistas, soluciones y recompensas permanecen ligadas a su aventura.
- Peligros ambientales: ácido, cristales explosivos, derrumbes, oscuridad y efectos del templo. No se convierten en reglas globales de todos los combates; registrar su ámbito y duración.
- No hay una autorización general para domesticar los seres de estas aventuras: sigue aplicándose la selección de candidatos por el GM de la guía 2.6.

## Incorporación recomendada

1. Añadir primero las cuatro armas nuevas, las dos armaduras detalladas y las herramientas/consumibles con campos ausentes claramente señalados; mantener filtros por origen.
2. Agregar Melodía Despreocupada como contenido complementario y referencias de aventura en las entradas existentes, sin duplicar bonos ni reemplazar fichas 2.6.
3. Ampliar el Compendio con categorías **Armas, Armaduras, Amuletos, Objetos y Seres**. Todo sigue siendo exclusivo de Héroes de Hollownest.
4. Mantener jefes, tablas, recompensas específicas y mapas en **Aventuras / GM**. No vincular botín secreto a una tarjeta pública de enemigo por defecto.
5. Al incorporar contenido, traducir sus descripciones ES/EN y guardar fuente + página + alcance de sus efectos. Añadir un objeto no equivale a equiparlo, activarlo ni conceder una recompensa permanente.
