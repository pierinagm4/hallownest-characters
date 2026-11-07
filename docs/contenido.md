# Labels dinámicos e imágenes

`src/locales/es.json` y `en.json` usan las mismas claves estables; `translate(locale,key,params)` ofrece fallback inglés y parámetros `{name}`. Añadir una etiqueta exige ambos diccionarios; los tests comprueban paridad. Persistencia del idioma y tema en localStorage. Nombres/contenido escrito por usuarios no se traduce. Términos oficiales pueden conservarse en inglés para evitar confusiones con el PDF. Falta traducir algunos mensajes técnicos del repositorio.

`public/assets/rules/manifest.json` registra fuente, página PDF/impresa, xref y hash de imágenes extraídas directamente. Incluye imágenes de fondo que no deben mostrarse sin revisión. La ilustración utilizada `templates-small.png` es un render/crop de la página PDF11, rectángulo [215,90,550,320], escala 2; no es arte generado. Atribución: HKRPG Team y artistas acreditados en el original; Hollow Knight © Team Cherry. La página de créditos permite distribución gratuita y prohíbe comercialización.

Para futuros assets: extraer imagen incrustada y máscara alpha cuando exista; o renderizar/cortar el área exacta para preservar composición. Verificar PNG visualmente, guardar procedencia y texto alternativo por clave i18n. No convertir imágenes de fichas completas en fondos de formularios: los campos web deben seguir accesibles y adaptables. No se distribuyen aquí los PDF completos.

Extracción reproducible opcional: instalar `scripts/requirements-assets.txt` en un entorno virtual de Python y ejecutar `python scripts/extract-template-art.py "ruta/al/reglamento.pdf"`. El frontend no requiere Python. Menú y footer usan iconos SVG locales decorativos junto a texto; los controles táctiles miden al menos 44px de alto y las columnas se apilan con los breakpoints de Bootstrap.


## Ilustraciones de las razas de Héroes

Las nueve imágenes del selector de raza se extraen directamente de los objetos de imagen de las páginas 27–35 del PDF original, conservando su máscara de transparencia. Están en `public/assets/heroes/races/`; `public/assets/heroes/manifest.json` registra página, xref, máscara, dimensiones y SHA256. No son imágenes generadas ni referencias descargadas de terceros.

`python scripts/extract-heroes-race-art.py` reproduce la extracción desde el PDF preparado por el prebuild. Requiere PyMuPDF 1.26.7 como herramienta opcional; no añade un requisito Python al despliegue de Netlify. El script comprueba primero el hash del PDF para evitar aplicar las referencias de imagen a otra edición.

El selector muestra una sola raza con su ilustración, valores iniciales, crecimiento, bonos y habilidades; las clases también usan un selector contextual, sin imágenes inventadas porque sus páginas carecen de ilustraciones propias. Las mismas imágenes aparecen al consultar una raza desde la hoja. Los textos alternativos, pies y descripciones siguen el idioma seleccionado.

La ilustración de Polillas del Sueño se conserva tal como aparece en la página 35, con el pie de procedencia común a las demás razas y sin aviso adicional.

## Prioridad de la guía de Héroes de Hollownest 2.6

Instrucción de la usuaria: **siempre conservar lo indicado en la guía 2.6**. Las aventuras se consideran suplementos y no reemplazan sus reglas, costes, límites, atributos o efectos. No completar automáticamente datos ausentes/ilegibles de la 2.6 con valores de aventuras. Reutilizar entradas existentes; registrar discrepancias por fuente sin sumar variantes. Revisión de aventuras: `aventuras-revision.md`.
