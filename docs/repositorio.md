# Crear el repositorio nuevo en GitHub

Nombre sugerido: `hallownest-characters`. El repositorio de código y el proyecto de Supabase son recursos distintos. Crear uno no crea el otro.

1. Entrar en https://github.com/new e iniciar sesión en tu cuenta.
2. Elegir tu cuenta como Owner, nombre `hallownest-characters` y visibilidad Private inicialmente.
3. No marcar README, .gitignore ni licencia en GitHub: ya hay archivos locales para importar. Pulsar Create repository.
4. Copiar la URL HTTPS que aparece en Quick setup.
5. Abrir una terminal dentro de la carpeta `outputs/hallownest` del proyecto entregado. Ejecutar los comandos de abajo sustituyendo TU_USUARIO por tu cuenta. Estos comandos se documentan; no se han ejecutado ni se ha creado un repo remoto.

```powershell
git init -b main
git add .
git status --short
git commit -m "Initial character creator MVP"
git remote add origin https://github.com/TU_USUARIO/hallownest-characters.git
git push -u origin main
```

Antes de `git commit`, revisar `git status`: no deben aparecer `node_modules`, `dist`, `.env.local` ni el ZIP de EventOr. El .gitignore ya excluye dependencias, build y .env. `package-lock.json` sí se sube. Si Git solicita nombre/correo, configurar tu identidad habitual o el correo privado de GitHub antes del commit. GitHub puede abrir su flujo de autenticación al hacer push.

Para Netlify: importar este repositorio, base directory vacío si se sube el contenido de hallownest como raíz, build `npm run build`, publish `dist`. Variables según `.env.example`. Configuración adicional en README.

## Supabase y referencia EventOr

Se inspeccionó estáticamente `js/config.js` del ZIP proporcionado: contiene URL Supabase y clave pública heredada con rol `anon`. No se ejecutaron los scripts del ZIP ni se hicieron consultas a su base. No se detectó clave `service_role` en ese archivo. Esto no es una auditoría de todo el ZIP.

Referencia de nombres: `supabaseUrl` equivale a `VITE_SUPABASE_URL`; `supabaseAnonKey` es una clave pública legacy, mientras que el proyecto nuevo pide `VITE_SUPABASE_PUBLISHABLE_KEY`. El SDK puede trabajar con legacy anon, pero se prefiere publishable para instalaciones nuevas. No copiar la clave de Google Maps: el RPG no la necesita.

Se mantiene el RPG sin conexión a EventOr. Lo recomendado es crear otro proyecto Supabase dentro de la misma cuenta para aislar tablas, permisos y Auth. Si se decide compartir el proyecto existente, revisar antes tablas, policies, registro Auth y roles; no ejecutar el esquema a ciegas sobre EventOr. El esquema actual exige una tabla `characters` que todavía no está verificada en el servicio remoto.

Fuentes oficiales: https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository y https://supabase.com/docs/guides/getting-started/api-keys
