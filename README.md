# login-admin-app

Aplicación web de gestión de activos inmobiliarios con inicio de sesión, permisos por rol y por sección, y un panel del administrador que registra todo lo que hace cada usuario. Es un proyecto de aprendizaje construido desde cero para una presentación técnica. Todos los datos son ficticios.

![Recorrido del proyecto: de la idea a la versión mínima, en 11 fases](docs/img/infografia-recorrido.webp)

## Qué hace

- **Inicio de sesión** con Supabase Auth: las contraseñas las gestiona el servicio y el código nunca las ve.
- **Tres roles** (administrador, editor y lector) y **permisos por sección** (Activos, Fondos y Suministros).
- **Pantalla de activos:** buscador (a partir de 3 letras y 600 ms de pausa), ficha y formularios para crear y editar.
- **Panel del administrador:** usuarios con su último inicio de sesión y su última actividad, y una línea de tiempo filtrable por usuario, acción y fechas, con el valor anterior y el nuevo de cada cambio.
- **Registro de actividad** de inicios de sesión, búsquedas, consultas, creaciones y modificaciones. Ningún usuario puede falsearlo ni borrarlo desde la aplicación, tampoco el administrador, cuyas consultas al registro también quedan apuntadas.

## Cómo está hecho

- **Ventanilla única.** Los disparadores registran los cambios, pero no las lecturas. Por eso nadie lee ni escribe las tablas directamente: todo pasa por 16 funciones de la base de datos (consultar, buscar, crear y modificar en cada tabla, más las del perfil y el panel), que comprueban el permiso, devuelven el dato y lo apuntan.
- **Defensa en profundidad:** las tablas no tienen permisos para los roles de la API, tienen Row Level Security activado, y las funciones son `SECURITY DEFINER` con `search_path = ''`. Un acceso directo a una tabla devuelve `permission denied` (`42501`).
- **La página solo esconde por comodidad; quien decide es la base de datos.**
- El login avisa de que la actividad queda registrada (RGPD, art. 13).

## Tecnologías

- Supabase: PostgreSQL, Auth y Row Level Security.
- HTML, CSS y JavaScript sin frameworks ni compilación; `supabase-js` 2.117.3 desde CDN.
- Git y GitHub, con un commit por pieza terminada.

## Estructura

| Ruta | Contenido |
|---|---|
| `login.html`, `login.js` | Inicio de sesión |
| `activos.html`, `activos.js` | Buscador, ficha y formularios de activos |
| `admin.html`, `admin.js` | Panel del administrador |
| `estilos-formal.css` | Sistema de diseño común |
| `config.ejemplo.js` | Plantilla de configuración (`config.js` no se sube al repositorio) |
| `img/` | Imágenes que usan las páginas |
| `supabase/migraciones/` | Las 40 migraciones SQL, de la `001` a la `040` |
| `docs/guion-presentacion.md` | Guion técnico en 37 secciones: cada pieza con sus decisiones, pruebas y preguntas previsibles |
| `docs/alternativas/` | Versión alternativa de los paneles del login |
| `docs/img/` | Imágenes de la documentación |
| `diagramas/` | Tres versiones del modelo de datos, solo para consulta |
| `login-cyberpunk.html`, `estilos-cyberpunk.css` | Variante de estilo inicial del login, sin mantener |

## Puesta en marcha

1. Crea un proyecto en [Supabase](https://supabase.com).
2. Ejecuta en el SQL Editor las migraciones de `supabase/migraciones/`, en orden, de la `001` a la `040`.
3. Crea los usuarios en *Authentication → Users*. Después, añade su fila en `perfiles` (nombre y rol: `ADMIN`, `EDITOR` o `LECTOR`) y sus secciones en `permisos_seccion`. No hay script de datos de prueba: usuarios y datos se crean a mano.
4. Copia `config.ejemplo.js` como `config.js` y rellena la URL del proyecto y la clave pública (*publishable*). Nunca la clave de servicio.
5. Abre `login.html` en el navegador.

## Estado

- **Versión mínima terminada** (noviembre de 2026): login, pantalla de activos, panel del administrador y revisión de seguridad. Etiqueta `v0.1-base-de-datos` para el bloque de base de datos.
- **Limitaciones conocidas:** las pantallas de Fondos y Suministros aún no existen (sus funciones sí); todavía no se registran `LOGOUT` ni `ACCESO_DENEGADO`; las pruebas son manuales y solo en navegadores basados en Chromium; el propietario del proyecto puede modificar datos y registro desde el SQL Editor de Supabase.
- **Siguientes pasos:** pantallas de Fondos y Suministros, estadísticas de actividad, exportación a CSV, gestión de usuarios desde el panel, alertas por actividad inusual, altas de usuarios con servidor (Edge Function) y pruebas automatizadas con pgTAP.

## Autoría

Álvaro Real, con Joi.
