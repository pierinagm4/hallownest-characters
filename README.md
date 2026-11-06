# Hallownest Characters · MVP 0.1

Aplicación web para The Unofficial Hollow Knight RPG. Vite + JavaScript ES modules sin framework, Bootstrap 5 con SCSS, adaptador Supabase y despliegue preparado para Netlify.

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
4. Probar en proyecto de desarrollo: anon puede seleccionar/crear/editar, no borrar; autenticado sin rol no puede borrar; admin puede borrar. Revisar policies y advisors. No se dispone de credenciales en esta entrega: **SQL/RLS y login remoto no ejecutados ni verificados**.
5. El acceso Admin de la interfaz usa email/contraseña; la decisión de borrar se valida por RLS en Postgres con el JWT, sin claves privilegiadas en navegador.

## Netlify

Importar el repositorio con esta carpeta como base. `netlify.toml` declara `npm run build`, `dist` y Node 22.23.1. Añadir las dos variables públicas en Netlify antes del build. No se ha publicado ni conectado un proyecto remoto. Configurar URL del sitio y redirects autorizados en Supabase Auth si se añaden flujos de recuperación.

## Documentación

- [Crear el repositorio GitHub](docs/repositorio.md)
- [Referencia UX de EventOr](docs/referencia-eventor.md)
- [Producto y alcance](docs/producto.md)
- [Arquitectura, datos y permisos](docs/arquitectura.md)
- [Reglas y fuentes verificadas](docs/reglas.md)
- [Etiquetas e imágenes](docs/contenido.md)
- [Validación y siguientes pasos](docs/validacion.md)

## Estado

Crear en cinco pasos, listar, editar, duplicar base/completo, ajustar recursos, tirar d6, seleccionar rerolls conservando el mejor, confirmar gasto y deshacer. Plantillas iniciales verificadas. El resto del catálogo es registro manual provisional, **no un creador con validación completa de reglas**. Historial máximo de 30 acciones; no constituye una auditoría inmutable.

Proyecto fan no oficial, sin afiliación con Team Cherry. El reglamento aportado v1.0.15 permite distribución gratuita y prohíbe distribución comercial (créditos, p2). Mantener atribución del proyecto original y Team Cherry.
