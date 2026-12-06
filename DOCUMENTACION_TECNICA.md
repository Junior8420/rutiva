# Documentación técnica — Rutiva

## Stack y versiones

| Capa | Tecnología | Versión |
| --- | --- | --- |
| Frontend | Next.js | 16.5.0 |
| Frontend | React / React DOM | 19.3.1 |
| Frontend | TypeScript | ^5 |
| Frontend | Tailwind CSS | 4.3.3 |
| Backend | Node.js | 20+ |
| Backend | Express | 4.21.2 |
| Backend | TypeScript | ^5 |
| Backend | tsx (dev) | ^4.19.2 |
| Base de datos | PostgreSQL / Supabase | fase siguiente |

## Estructura

```text
.
├── backend/                 # API REST
│   ├── src/app.ts
│   ├── src/index.ts
│   ├── src/data/rutivaData.ts
│   ├── src/routes/
│   ├── package.json
│   └── tsconfig.json
├── docs/                    # PDFs de presentación y arquitectura
├── frontend/                # Aplicación Next.js
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── public/
│   ├── types/
│   ├── package.json
│   └── tsconfig.json
├── .github/workflows/ci.yml
├── ARCHITECTURE.md
├── DOCUMENTACION_TECNICA.md
├── README.md
└── vercel.json
```

## Instalación y ejecución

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

Build y verificación:

```bash
npm run typecheck
npm run build
npm start
```

## Variables de entorno

### Backend

- `PORT`: puerto del servidor. Por defecto `4000`.
- `CORS_ORIGIN`: origen permitido. Por defecto, sin restricción. En producción, usar el origen del frontend.

### Frontend

El scaffold actual no requiere variables de entorno. Para conectar el backend en el futuro, conviene definir `NEXT_PUBLIC_API_URL` y usarla en el cliente.

## API

Base local: `http://localhost:4000/api`.

| Método | Ruta | Descripción | Parámetros |
| --- | --- | --- | --- |
| GET | `/health` | Estado de la API. | — |
| GET | `/destinations` | Lista de destinos. | `categoria`, `q` |
| GET | `/destinations/:slug` | Destino y detalle. | `slug` |
| GET | `/businesses` | Lista de negocios. | — |
| GET | `/businesses/:slug` | Negocio. | `slug` |
| GET | `/content/posts` | Publicaciones. | — |
| GET | `/content/albums` | Álbumes. | — |
| GET | `/content/stickers` | Estampitas. | — |

Ejemplos:

```bash
curl http://localhost:4000/api/health
curl "http://localhost:4000/api/destinations?categoria=playas"
curl http://localhost:4000/api/destinations/plaza-armas
curl http://localhost:4000/api/businesses
curl http://localhost:4000/api/content/posts
```

## Modelo de datos

Los datos mock incluyen:

- **Destinos:** slug, nombre, categoría, subtítulo, ubicación, imagen, alt, rating, reseñas, duración, precio, descripción, etiquetas y flag `featured`.
- **Detalle de destino:** paradas ordenadas, galería y reseñas.
- **Negocios:** slug, nombre, tipo, categoría, imagen, rating, precio, dirección, horario, descripción, etiquetas y servicios.
- **Publicaciones:** autor, avatar, imagen opcional, texto, ubicación, tiempo, likes, comentarios, compartidos, etiquetas y tipo.
- **Álbumes:** título, viaje, fecha, portada y fotos.
- **Estampitas:** nombre, descripción, icono, estado desbloqueado y categoría.

Cuando se migre a PostgreSQL, las tablas propuestas son:

```text
profiles / roles
regions (departamentos, provincias, distritos)
categories
destinations / destination_photos
routes / route_stops
discoveries
albums / album_photos
stickers / user_stickers
businesses
posts / comments / reactions
favorites / reports
```

## Build y verificación

El CI ejecuta en cada push y pull request:

1. `npm --prefix frontend ci`
2. `npm --prefix frontend run typecheck`
3. `npm --prefix frontend run lint`
4. `npm --prefix frontend run build`
5. `npm --prefix backend ci`
6. `npm --prefix backend run typecheck`
7. `npm --prefix backend run build`

## Despliegue

- **Frontend:** Vercel. Configura el proyecto con el frontend como raíz o usa los comandos de `vercel.json`.
- **Backend:** servicio Node.js con variables de entorno. Expón `/api/health` para el health check.
- **CORS:** en producción define `CORS_ORIGIN` con el origen exacto del frontend.
- **Base de datos:** crea el esquema y ejecuta las migraciones antes de desplegar las rutas de escritura.

## Decisiones y límites

- El frontend y el backend tienen copias actuales de los datos mock. Es una solución temporal para desarrollo y demostración; la fuente de verdad será la base de datos.
- No hay autenticación, autorización ni escritura en esta fase.
- Las rutas de escritura deben validar permisos, limpiar entradas y registrar auditoría.
- Los precios y tiempos son estimaciones de ejemplo; no deben presentarse como tarifas oficiales.
- La ubicación es opcional y puede generalizarse para proteger sitios sensibles.

## Próximos pasos

1. Conectar el frontend al backend con un cliente API y fallback local.
2. Migrar los datos mock a Supabase/PostgreSQL.
3. Añadir autenticación y roles.
4. Implementar itinerarios, descubrimientos, fotos y moderación.
5. Integrar mapas y pruebas funcionales.