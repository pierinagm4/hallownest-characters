# Administración de Hallownest

Cuenta prevista: **pierinamgm@hotmail.com**. Los jugadores siguen creando y editando sin iniciar sesión. Por decisión actual del producto, cualquiera puede eliminar personajes sin iniciar sesión. El panel administrativo conserva su acceso autenticado.

## Activar la cuenta

1. Abre tu proyecto **mbhzadewlodtcsmgddmn** en Supabase. No uses EventOr: es otro proyecto.
2. En Authentication → Users crea el usuario con el correo indicado. Introduce la contraseña directamente allí y guárdala de forma privada. Si ya existe, utiliza esa cuenta; no crees duplicados. No envíes la contraseña por chat.
3. En Authentication → Sign In / Providers desactiva el registro público de usuarios. El panel de la aplicación no ofrece registro.
4. Abre SQL Editor del mismo proyecto. Revisa y ejecuta `supabase/admin-setup.sql`. El script exige que exista exactamente esa cuenta, conserva los otros metadatos de la aplicación y configura el rol de administración y conserva la eliminación pública con RLS. No necesita una clave privilegiada en la web.
5. En la plataforma, entra por Administración en el pie de página. Usa el correo y la contraseña. Si la sesión ya estaba abierta antes de asignar el rol, cierra sesión y vuelve a entrar para renovar el token.

## Qué ofrece el panel

La cuenta sin rol recibe una explicación de acceso denegado, sin botones de borrado. La administradora puede buscar por nombre, recorrer páginas de veinte personajes, abrir/editar hojas y solicitar la eliminación. Para borrar escribe el nombre exacto en la confirmación. Se comprueba de nuevo la sesión y se exige la versión de la hoja que se revisó: una edición concurrente impide eliminar una versión no revisada. La respuesta debe devolver el ID eliminado; cero filas no se anuncia como éxito. La eliminación es permanente y no se realiza automáticamente en las pruebas.

## Verificación pendiente en tu proyecto

La conexión Supabase de esta sesión solo expone EventOr. Estos archivos están preparados; no se ejecutaron en la base de Hallownest ni se creó la cuenta. Las pruebas locales usan respuestas controladas de Auth y Database; no demuestran la configuración remota.

Después del setup, comprueba: sesión anónima con borrado; cuenta autenticada sin rol con borrado público; cuenta admin con acceso al panel. Para probar la eliminación usa un personaje desechable creado expresamente para ello y confirma su nombre. No borres personajes reales durante la comprobación. No se ha realizado ninguna eliminación desde esta sesión.

El rol se guarda en metadatos administrados, nunca `user_metadata`, que puede editar el usuario. La política del servidor sigue siendo la autoridad aunque alguien modifique los botones del navegador.

Fuentes: https://supabase.com/docs/reference/javascript/auth-getuser y https://supabase.com/docs/guides/database/postgres/row-level-security .

## Geo no negativo en la base de datos

Ejecuta también `supabase/geo-nonnegative.sql` en el mismo proyecto. Añade una restricción para que el servidor rechace saldos negativos, fracciones y tipos incorrectos; admite hojas antiguas sin el campo Geo. Si hay datos anteriores inválidos, el script falla sin cambiar saldos: revísalos con la administradora antes de volver a ejecutarlo. Esta restricción se incluye en la instalación nueva y todavía no se aplicó al proyecto remoto desde esta sesión.

## Cambio a eliminación pública

En proyectos existentes ejecuta `supabase/public-deletion.sql` en SQL Editor del proyecto mbhzadewlodtcsmgddmn. Elimina las políticas antiguas `admin_delete` y `admin_delete_guard`, concede DELETE a anon/authenticated y mantiene RLS habilitado. No borra personajes. La interfaz exige el nombre exacto y la versión revisada; también funciona en modo local. La confirmación evita errores de interfaz, pero la autorización de eliminación es pública por decisión expresa del producto. No se ha aplicado este archivo remotamente: el acceso conectado no permite operar ese proyecto.
