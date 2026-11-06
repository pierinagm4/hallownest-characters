# Labels dinámicos e imágenes

`src/locales/es.json` y `en.json` usan las mismas claves estables; `translate(locale,key,params)` ofrece fallback inglés y parámetros `{name}`. Añadir una etiqueta exige ambos diccionarios; los tests comprueban paridad. Persistencia del idioma y tema en localStorage. Nombres/contenido escrito por usuarios no se traduce. Términos oficiales pueden conservarse en inglés para evitar confusiones con el PDF. Falta traducir algunos mensajes técnicos del repositorio.

`public/assets/rules/manifest.json` registra fuente, página PDF/impresa, xref y hash de imágenes extraídas directamente. Incluye imágenes de fondo que no deben mostrarse sin revisión. La ilustración utilizada `templates-small.png` es un render/crop de la página PDF11, rectángulo [215,90,550,320], escala 2; no es arte generado. Atribución: HKRPG Team y artistas acreditados en el original; Hollow Knight © Team Cherry. La página de créditos permite distribución gratuita y prohíbe comercialización.

Para futuros assets: extraer imagen incrustada y máscara alpha cuando exista; o renderizar/cortar el área exacta para preservar composición. Verificar PNG visualmente, guardar procedencia y texto alternativo por clave i18n. No convertir imágenes de fichas completas en fondos de formularios: los campos web deben seguir accesibles y adaptables. No se distribuyen aquí los PDF completos.

Extracción reproducible opcional: instalar `scripts/requirements-assets.txt` en un entorno virtual de Python y ejecutar `python scripts/extract-template-art.py "ruta/al/reglamento.pdf"`. El frontend no requiere Python. Menú y footer usan iconos SVG locales decorativos junto a texto; los controles táctiles miden al menos 44px de alto y las columnas se apilan con los breakpoints de Bootstrap.
