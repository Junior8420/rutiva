# Rutiva Backend

API REST de ejemplo para Rutiva, la plataforma de descubrimiento y planificación de viajes en Piura.

## Stack

- Node.js 20+
- Express 4
- TypeScript

## Estructura

```text
backend/
├── src/
│   ├── app.ts                 # Configuración de Express y rutas base
│   ├── index.ts               # Arranque del servidor
│   ├── data/
│   │   ├── rutivaData.ts      # Datos mock de destinos, negocios, publicaciones, álbumes y estampitas
│   │   ├── routes.ts          # Datos mock de rutas sugeridas
│   │   └── favorites.ts       # Tipos de favorito (sin datos demo)
│   ├── lib/
│   │   ├── auth.ts            # Verificación JWT de Supabase (JWKS) y middlewares
│   │   ├── db.ts
│   │   ├── errors.ts
│   │   ├── asyncHandler.ts
│   │   └── validate.ts
│   ├── repositories/
│   │   ├── businesses.repository.ts
│   │   ├── content.repository.ts
│   │   ├── destinations.repository.ts
│   │   ├── favorites.repository.ts
│   │   └── routes.repository.ts
│   └── routes/
│       ├── businesses.ts
│       ├── content.ts
│       ├── destinations.ts
│       ├── favorites.ts
│       └── routes.ts
├── package.json
├── tsconfig.json
└── .env.example
```

## Requisitos

- Node.js 20 o superior.
- npm 10 o superior.

## Arranque

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

El servidor queda en `http://localhost:4000`.

Variables de entorno:

- `PORT`: puerto del servidor (por defecto `4000`).
- `CORS_ORIGIN`: origen exacto del frontend permitido por CORS (por ejemplo
  `https://app.rutiva.example`). En producción es obligatoria; no se admite `*`.
- `SUPABASE_URL`: URL del proyecto Supabase (por defecto
  `https://vwxhdhjhkjlbflhxwubc.supabase.co`). Se usa para el JWKS y el issuer.
- `DATABASE_URL`: PostgreSQL de Supabase para favoritos y datos. Sin ella el
  API arranca en memoria (solo fuera de producción).

Autenticación (favoritos):

- Las rutas `/api/favorites` exigen `Authorization: Bearer <access_token>`
  emitido por Supabase Auth. El JWT se verifica contra el JWKS público
  (`/auth/v1/.well-known/jwks.json`) con `jose`; el usuario es siempre el `sub`
  del token, nunca una cabecera tipo `x-user-id`.
- Sin token, token inválido/expirado o JWKS no disponible → `401 UNAUTHORIZED`
  (o `503 AUTH_JWKS_UNAVAILABLE` si no se puede cargar el JWKS).
- No se requiere `SUPABASE_SERVICE_ROLE_KEY` para autenticar: la clave de
  servicio es solo para tareas de servidor/seed.

## Endpoints

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/health` | Comprueba que la API está viva. |
| GET | `/api/destinations` | Lista destinos. Acepta `categoria` y `q` como filtros opcionales. |
| GET | `/api/destinations/:slug` | Devuelve un destino y su detalle con paradas y galería. |
| GET | `/api/businesses` | Lista negocios turísticos. |
| GET | `/api/businesses/:slug` | Devuelve un negocio. |
| GET | `/api/content/posts` | Lista publicaciones de exploradores y comunidad. |
| GET | `/api/content/albums` | Lista álbumes. |
| GET | `/api/content/stickers` | Lista estampitas. |
| GET | `/api/routes` | Lista rutas sugeridas. |
| GET | `/api/routes/:slug` | Devuelve una ruta y su detalle con paradas, costos y notas. |
| GET | `/api/favorites` | Lista favoritos del usuario del token (`sub`). Requiere `Authorization: Bearer <token>`. |
| POST | `/api/favorites` | Crea un favorito para el usuario del token. Requiere `Authorization: Bearer <token>`. |
| DELETE | `/api/favorites/:id` | Elimina un favorito del usuario del token. Requiere `Authorization: Bearer <token>`. |

## Estado de los datos

Los datos son mock y están copiados en `src/data/rutivaData.ts` desde el frontend para que la API sea utilizable sin base de datos. No comparten estado con el frontend: si se actualizan los datos, hay que actualizar ambas copias.

Los favoritos sí son por usuario: con `DATABASE_URL` se guardan en PostgreSQL
(`favorites.user_id = sub del JWT`) y sin ella viven en memoria vacía al
arrancar. No hay usuarios demo ni favoritos precargados.

## Build y verificación

```bash
npm run typecheck
npm run build
npm start
```