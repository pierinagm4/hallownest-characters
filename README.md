# Hallownest Characters · MVP 0.2

Aplicación web para **The Unofficial Hollow Knight RPG** y **Héroes de Hollownest**, con motores y hojas independientes. Vite + JavaScript ES modules sin framework, Bootstrap 5 con SCSS, adaptador Supabase y despliegue preparado para Netlify.

## Ejecutar

Requiere Node 22.12 o superior (verificado con 22.23.1) y npm.

```powershell
npm ci
npm run dev
```

Abrir la URL local que imprime Vite. Sin variables funciona en modo local: los personajes se guardan exclusivamente en este navegador. No representa una biblioteca pública hasta conectar Supabase.

```powershell
npm test
npm run build
npm run preview
```

El lockfile fija dependencias. Bootstrap 5 produce advertencias de deprecación de Sass; el build funciona. No actualizar a Sass 3 sin revisar Bootstrap.

## Conectar Supabase

1. Crear un proyecto de desarrollo independiente. Ejecutar `supabase/schema.sql` una vez en su SQL Editor. El script es de instalación, no una migración ya aplicada.
2. Copiar `.env.example` a `.env.local`. Completar URL y **publishable key** del proyecto. Reiniciar Vite. Las variables `VITE_` son públicas por diseño; jamás incluir secret/service_role.
3. Desactivar registro público en Supabase Auth. Crear la cuenta de administradora desde Dashboard. Asignar `app_metadata.role = admin` mediante administración confiable de Auth; nunca `user_metadata`. Refrescar sesión después de cambiar rol. No hay registro de jugadores ni anonymous sign-in.
4. Probar en proyecto de desarrollo: cualquiera puede leer, crear, editar y eliminar personajes, según el permiso público solicitado. La interfaz pide nombre exacto y versión revisada para borrar. Revisar policies y advisors; los cambios de una hoja usan control de versión para evitar sobrescribir a otro visitante.
5. El acceso Admin de la interfaz usa email/contraseña. No se usan claves privilegiadas en el navegador. La eliminación pública es independiente de ese acceso administrativo.

**Proyecto existente:** aplicar `supabase/character-deduplication.sql` una vez en el SQL Editor para activar trim e índice contra contenido idéntico entre peticiones simultáneas. No volver a ejecutar `schema.sql` sobre la tabla existente. Ver [guardado, creación y combate](docs/personajes-y-combate.md) para el alcance, pruebas y estado de aplicación remota.

## Netlify

Importar el repositorio con esta carpeta como base. `netlify.toml` declara `npm run build`, `dist` y Node 22.23.1. Añadir las dos variables públicas en Netlify antes del build. El repositorio GitHub y el sitio Netlify ya están conectados. Configurar URL del sitio y redirects autorizados en Supabase Auth si se añaden flujos de recuperación.

El PDF original se prepara automáticamente antes del build y del servidor de desarrollo; sus fragmentos en `manual-source` deben estar presentes.

## Documentación

- [Arquitectura de los dos sistemas](docs/multisistema.md)
- [Reglas y ajustes de Héroes de Hollownest](docs/heroes-reglas.md)
- [Guardado seguro, nivel inicial, móvil y combate](docs/personajes-y-combate.md)

- [Activar y usar la administración](docs/administracion.md)

- [Crear el repositorio GitHub](docs/repositorio.md)
- [Referencia UX de EventOr](docs/referencia-eventor.md)
- [Producto y alcance](docs/producto.md)
- [Arquitectura, datos y permisos](docs/arquitectura.md)
- [Reglas y fuentes verificadas](docs/reglas.md)
- [Etiquetas e imágenes](docs/contenido.md)
- [Validación y siguientes pasos](docs/validacion.md)

## Estado

Crear en cinco pasos, listar, editar, duplicar base/completo, ajustar recursos, tirar d6, seleccionar rerolls conservando el mejor, confirmar gasto y deshacer. Plantillas iniciales verificadas. Los catálogos ES/EN incluyen elecciones guiadas y dependientes, límites de rasgos/Hunger, rangos, inventario, equipo inicial y Geo. Los efectos condicionales de combate aún requieren ajustes manuales. Consulta [el estado detallado](docs/estado-actual.md). Historial máximo de 30 acciones; no constituye una auditoría inmutable.

Proyecto fan no oficial, sin afiliación con Team Cherry. El reglamento aportado v1.0.15 permite distribución gratuita y prohíbe distribución comercial (créditos, p2). Mantener atribución del proyecto original y Team Cherry.
