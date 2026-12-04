# Rutiva

**Explora. Descubre. Comparte.**

Página web de turismo y exploración de los destinos del Perú. Su propósito es ayudar a las personas a descubrir atractivos, playas, paisajes naturales, sitios culturales, restaurantes y hospedajes, y a organizar viajes de forma sencilla según sus intereses, presupuesto, tiempo disponible y medio de transporte.

**Estado actual:** scaffold de Next.js implementado (estructura base y navegación). Los datos, autenticación, mapas y despliegue están pendientes.

## Qué propone la plataforma

- Explorar destinos populares y lugares poco conocidos recomendados por otros viajeros.
- Filtrar por departamento, provincia, distrito, categoría, intereses, presupuesto, tiempo y transporte.
- Modos de desplazamiento: **Motero, Auto, Caminante y Turismo**, con transporte público como alternativa.
- Rutas sugeridas con paradas ordenadas y desglose de costos. Los precios se marcan como confirmados o estimados; nunca se presenta una estimación como tarifa oficial.
- **Exploradores:** publicaciones de descubrimientos con fotografías, referencias de ubicación y consejos, sujetas a revisión antes de publicarse.
- **Mi Álbum:** recuerdos y fotografías organizados por viaje o destino.
- **Estampitas:** insignias y colección de logros.
- **Comunidad:** publicaciones, comentarios, reacciones y reportes; además de favoritos.
- Visibilidad para negocios turísticos: restaurantes, alojamientos, guías, agencias y artesanos.
- Se distinguen los datos **verificados**, los **aportados por usuarios** y los **estimados**.

## Alcance inicial

- Piloto en **Piura**.
- La información territorial se organiza desde el inicio por departamento, provincia y distrito, para permitir la expansión nacional sin crear sitios web separados por región.

## Módulos de interfaz

- Inicio: buscador, categorías, destinos recomendados, mapa y accesos rápidos.
- Explorar: búsqueda y filtros.
- Detalle de destino: descripción, imágenes, ubicación, servicios, recomendaciones y datos de acceso.
- Mapa: marcadores de destinos, negocios y descubrimientos.
- Planificador: origen, duración, transporte, presupuesto e intereses; muestra un itinerario sugerido.
- Exploradores: publicaciones de descubrimientos.
- Mi Álbum y Estampitas.
- Comunidad: publicaciones, comentarios, reacciones y reportes.
- Perfil y negocios: datos personales y perfiles de prestadores turísticos.

## Arquitectura propuesta

| Capa | Tecnología propuesta |
| --- | --- |
| Frontend | Next.js + React + TypeScript + Tailwind CSS, responsive (móviles, tabletas y computadoras) |
| Backend / API | Next.js Route Handlers, API REST con JSON |
| Base de datos | PostgreSQL (Supabase) |
| Autenticación | Supabase Auth |
| Almacenamiento | Supabase Storage para fotografías; la base de datos guarda rutas y metadatos |
| Mapas | Proveedor por seleccionar (marcadores y enlaces a aplicaciones de mapas) |
| Despliegue | Servicio compatible con Next.js (por definir) |

Si el proyecto crece y requiere procesos más complejos, el backend puede separarse en un servicio independiente.

## Scaffold implementado

- Next.js 16 con App Router, React 19, TypeScript y Tailwind CSS.
- Rutas base: `/` (inicio), `/destinos` y `/destinos/[slug]`, `/explorar`, `/mapa`, `/planificador`, `/exploradores`, `/album`, `/estampitas`, `/comunidad` y `/perfil`.
- Estructura por capas: `app/`, `components/`, `lib/`, `types/` y `public/`; `services/` y `hooks/` están creados como marcadores para la próxima fase.
- Tipos principales de dominio en `types/index.ts` (destinos, rutas, descubrimientos y roles).
- Los módulos muestran una vista base; no consumen datos ni servicios externos todavía.

## Cómo ejecutar

```bash
npm install
npm run dev
```

Build de producción:

```bash
npm run build
npm run start
```

Typecheck y lint:

```bash
npm run typecheck
npm run lint
```

El scaffold no requiere variables de entorno. `.env.example` documenta las variables de Supabase para la siguiente fase.

## Modelo de datos (tablas propuestas)

- `profiles` / roles
- `regions` (departamentos, provincias y distritos)
- `categories`
- `destinations` y `destination_photos`
- `routes` / `route_stops`
- `discoveries`
- `albums` / `album_photos`
- `stickers` / `user_stickers`
- `businesses`
- `posts` / `comments` / `reactions`
- `favorites` / `reports`

Relaciones principales: un usuario crea varios descubrimientos, álbumes, fotografías y favoritos; un destino pertenece a una ubicación territorial y puede tener varias fotografías; una ruta contiene paradas ordenadas que pueden referirse a destinos; un descubrimiento pertenece a su autor y puede estar pendiente, publicado, observado o rechazado.

## Roles previstos

- **Visitante:** consulta información pública.
- **Usuario:** administra perfil, favoritos y álbum.
- **Explorador:** publica y administra sus descubrimientos.
- **Negocio:** administra su perfil comercial.
- **Moderador:** revisa aportes y reportes.
- **Administrador:** gestiona usuarios, catálogos y configuración.

La ubicación del usuario es opcional y requiere permiso. Para proteger sitios privados, frágiles o sensibles, Rutiva puede mostrar referencias generales en lugar de coordenadas exactas.

## API (ejemplos de diseño inicial)

- `GET /api/destinations` — consultar destinos y filtros.
- `GET /api/destinations/{id}` — ver el detalle de un destino.
- `POST /api/itineraries` — crear o solicitar un itinerario.
- `POST /api/discoveries` — publicar un descubrimiento.
- `PATCH /api/discoveries/{id}` — editar un aporte propio o moderar según permisos.
- `POST /api/photos` — registrar una fotografía cargada.
- `GET /api/businesses` — consultar negocios turísticos.
- `POST /api/reports` — enviar un reporte.

Los endpoints son propuesta inicial y se definirán formalmente durante la implementación.

## Etapas previstas

1. Configurar el proyecto, el repositorio y la navegación general.
2. Construir Inicio, Explorar y fichas de destinos de Piura; crear las tablas territoriales, destinos y categorías.
3. Implementar autenticación, perfiles y permisos; la API de destinos, rutas y planificador básico; integrar mapa y enlaces de navegación.
4. Desarrollar Exploradores, moderación y fotografías; añadir álbum, estampitas, comunidad y perfiles de negocios.
5. Realizar pruebas funcionales, de seguridad y de uso móvil; lanzar el piloto en Piura y ampliar progresivamente a otras regiones.

## Criterios de crecimiento

- Mantener una sola plataforma nacional con filtros geográficos, no una web separada por departamento.
- Separar interfaz, reglas del sistema y almacenamiento para facilitar cambios.
- Implementar por etapas y priorizar primero las funciones esenciales.
- Proteger desde el inicio los datos personales, las fotografías y las ubicaciones.
- Documentar endpoints, tablas y permisos para facilitar la integración y el mantenimiento.

## Documentación

- `docs/01-presentacion.pdf` — concepto general de la página web.
- `docs/02-arquitectura-tecnica.pdf` — propuesta de arquitectura frontend, backend y base de datos (4 páginas).

> Esta es una propuesta para orientar el desarrollo de Rutiva. Las tecnologías, servicios y endpoints se confirmarán durante la implementación. Las funciones descritas son objetivos del proyecto y no significan que ya estén desarrolladas.

## Próximos pasos

- Conectar Supabase (base de datos, autenticación y almacenamiento) y definir el esquema inicial.
- Elegir e integrar el proveedor de mapas y el servicio de despliegue.
- Migrar los módulos de la vista base a datos reales y primeras pantallas de Piura.