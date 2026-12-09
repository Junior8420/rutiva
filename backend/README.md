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
│   │   └── favorites.ts       # Datos mock de favoritos de ejemplo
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
- `CORS_ORIGIN`: origen permitido por CORS (por defecto, sin restricción). En producción, pon el origen del frontend, por ejemplo `http://localhost:3000`.
- `x-user-id`: cabecera opcional para identificar al usuario en favoritos. Si no se envía, se usa `anonymous`.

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
| GET | `/api/favorites` | Lista favoritos del usuario indicado en `x-user-id`. |
| POST | `/api/favorites` | Crea un favorito para el usuario de `x-user-id`. |
| DELETE | `/api/favorites/:id` | Elimina un favorito del usuario de `x-user-id`. |

## Estado de los datos

Los datos son mock y están copiados en `src/data/rutivaData.ts` desde el frontend para que la API sea utilizable sin base de datos. No comparten estado con el frontend: si se actualizan los datos, hay que actualizar ambas copias.

El siguiente paso es reemplazar estas copias por PostgreSQL/Supabase y añadir las rutas de escritura (itinerarios, descubrimientos, fotos, informes) con autenticación y permisos.

## Build y verificación

```bash
npm run typecheck
npm run build
npm start
```