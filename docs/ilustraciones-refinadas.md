# Refinado de ilustraciones del Compendio

Se utilizó la herramienta integrada de edición de imágenes (`image_gen`), sin CLI ni API con clave propia. Las versiones originales se conservaron. Los cambios afectan únicamente a las ilustraciones; no cambian reglas ni estadísticas.

## Maestro de las Almas

Origen: imagen aportada por la usuaria. Archivo activo: `public/assets/heroes/creatures/maestro-de-las-almas-v2.png`. PNG RGBA, 1448 × 1086, con transparencia real. Se retiraron fondo blanco y partículas naranjas sueltas, se limpiaron bordes y se equilibró el encuadre. Se conservan identidad, pose, colores y diseño del personaje.

Prompt utilizado:

> Use case: background-extraction. Edit target: the supplied Soul Master (Maestro de las Almas) illustration. Asset: isolated creature artwork for an existing Hollow Knight bestiary, whose other creatures are clean transparent cutouts of their original 2D illustrations. Remove the white background completely, including white gaps around the limbs. Preserve the exact character identity, pose, silhouette, proportions, expression, violet cloak, dark blue body, yellow eyes, line art and original flat painted shading. Keep the entire character uncropped, centered with balanced narrow transparent padding. Clean and sharpen the edges gently for a crisp catalog thumbnail without redesigning or adding detail. Remove the detached floating orange glow specks around and in front of the character for a clean creature cutout matching other bestiary illustrations; reconstruct only tiny covered areas faithfully to the existing drawing. Actual alpha transparency, no white or checkerboard baked background, no frame, no text, no new objects, no shadow or glow outside the silhouette. This is refinement of the supplied illustration, not a new rendition.

## Raíces del Vacío

Origen: ilustración de Seres de Hallownest 1.3, p.27. Archivo activo: `public/assets/heroes/creatures/raices-del-vacio-v2.png`. PNG RGBA, 1254 × 1254. Se conservaron la silueta negra, los apéndices y los huecos; se limpiaron los bordes y el encuadre.

El halo solicitado posteriormente se aplica en la interfaz, sin modificar el PNG: blanco suave en el tema oscuro y gris tenue en el claro. Se eliminó el fondo claro especial que usaba anteriormente. El halo también se aplica cuando la imagen aparece en los controles de monturas.

Prompt utilizado:

> Use case: background-extraction / precise-object-edit. Edit target: supplied Void Roots (Raíces del Vacío) creature illustration extracted from a Hollow Knight tabletop RPG PDF. Asset: clean transparent isolated bestiary illustration matching other 2D cutout creatures. Carefully refine the original black stylized root-like organic silhouette with curling tendrils, asymmetric horns and several oval holes. Preserve exactly the subject identity, overall silhouette, pose, root/tendril arrangement, hole arrangement and solid-black visual design; do not turn it into a realistic tree, add faces, eyes, colors, glow or new appendages. Remove edge raster noise and the tiny white/gray halo artifacts; render crisp smooth clean edges and transparent holes, with the original black body intact. Center the entire subject without cropping any appendages, using balanced narrow transparent padding. True alpha transparency with no white rectangle, no baked checkerboard, no backdrop, no frame, no floor shadow, no text or new objects. Keep the original simple 2D illustration style. The website supplies a light neutral background behind the silhouette for visibility; do not bake a background into the PNG.

## Comprobación

Se inspeccionaron ambas ilustraciones y sus canales alfa. Se comprobaron sus tarjetas y fichas laterales en el navegador local con tema oscuro, incluido el halo de Raíces sobre el fondo del Compendio. La procedencia de las imágenes refinadas se registra en `creatures.json` diferenciándolas de las extracciones originales sin editar.
