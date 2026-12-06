# Rutiva

**Explora. Descubre. Comparte.**

Página web de turismo y exploración de los destinos del Perú. Su propósito es ayudar a las personas a descubrir atractivos, playas, paisajes naturales, sitios culturales, restaurantes y hospedajes, y a organizar viajes de forma sencilla según sus intereses, presupuesto, tiempo disponible y medio de transporte.

**Estado actual:** monorepo con frontend Next.js y backend Express. El frontend está implementado con datos mock; el backend es un esqueleto API que sirve los mismos datos. Build, typecheck y lint del frontend pasan; el backend pasa typecheck y build.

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

## Estructura del repositorio

```text
.
├── backend/                  # API REST (Express + TypeScript)
│   ├── src/
│   │   ├── app.ts
│   │   ├── index.ts
│   │   ├── data/rutivaData.ts
│   │   └── routes/
│   ├── package.json
│   └── README.md
├── docs/                     # Presentación y arquitectura técnica en PDF
├── frontend/                 # Aplicación Next.js
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── public/
│   ├── types/
│   ├── package.json
│   └── README.md
├── ARCHITECTURE.md
├── DOCUMENTACION_TECNICA.md
├── README.md
└── vercel.json
```

## Stack

| Capa | Tecnología |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Backend | Node.js 20+, Express 4, TypeScript |
| Base de datos | PostgreSQL / Supabase (fase siguiente) |
| Despliegue | Vercel para el frontend; servicio Node para el backend |

## Cómo ejecutar

### Requisitos

- Node.js 20 o superior.
- npm 10 o superior.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:3000`.

Build y verificación:

```bash
npm run typecheck
npm run lint
npm run build
```

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Abre `http://localhost:4000/api/health`.

Variables de entorno: `PORT` y `CORS_ORIGIN` (ver `backend/.env.example`).

Build y verificación:

```bash
npm run typecheck
npm run build
npm start
```

## API

Base local: `http://localhost:4000/api`.

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/health` | Estado de la API. |
| GET | `/destinations` | Lista de destinos (`categoria`, `q`). |
| GET | `/destinations/:slug` | Destino y detalle. |
| GET | `/businesses` | Lista de negocios. |
| GET | `/businesses/:slug` | Negocio. |
| GET | `/content/posts` | Publicaciones. |
| GET | `/content/albums` | Álbumes. |
| GET | `/content/stickers` | Estampitas. |

Los detalles y los ejemplos `curl` están en `backend/README.md` y `DOCUMENTACION_TECNICA.md`.

## Documentación

- `README.md` — este archivo.
- `ARCHITECTURE.md` — vista general, decisiones y roadmap.
- `DOCUMENTACION_TECNICA.md` — stack, entorno, API, datos y despliegue.
- `docs/01-presentacion.pdf` — concepto general.
- `docs/02-arquitectura-tecnica.pdf` — propuesta de arquitectura.

## Modelo de datos

Las tablas propuestas para la fase de base de datos son:

```text
profiles / roles
regions (departamentos, provincias y distritos)
categories
destinations y destination_photos
routes / route_stops
discoveries
albums / album_photos
stickers / user_stickers
businesses
posts / comments / reactions
favorites / reports
```

Relaciones principales: un usuario crea varios descubrimientos, álbumes, fotografías y favoritos; un destino pertenece a una ubicación territorial y puede tener varias fotografías; una ruta contiene paradas ordenadas que pueden referirse a destinos; un descubrimiento pertenece a su autor y puede estar pendiente, publicado, observado o rechazado.

## Roles previstos

- **Visitante:** consulta información pública.
- **Usuario:** administra perfil, favoritos y álbum.
- **Explorador:** publica y administra sus descubrimientos.
- **Negocio:** administra su perfil comercial.
- **Moderador:** revisa aportes y reportes.
- **Administrador:** gestiona usuarios, catálogos y configuración.

La ubicación del usuario es opcional y requiere permiso. Para proteger sitios privados, frágiles o sensibles, Rutiva puede mostrar referencias generales en lugar de coordenadas exactas.

## Próximos pasos

1. Conectar el frontend con el backend y mantener los datos mock como fallback.
2. Migrar los datos mock a PostgreSQL/Supabase.
3. Añadir autenticación, perfiles y permisos.
4. Implementar rutas de escritura, fotos, comentarios y moderación.
5. Integrar mapas y pruebas funcionales.

## CI

El workflow `.github/workflows/ci.yml` está preparado localmente. GitHub no lo pudo recibir en el push porque el token actual no tiene el scope `workflow`; al agregarlo, ejecutará typecheck, lint y build de frontend y backend.