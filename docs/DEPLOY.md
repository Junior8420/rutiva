# Despliegue — Rutiva

Estado: **producción activa en Vercel** (dos proyectos desde este mismo repo).

## Proyectos y dominios

| Proyecto Vercel | Root directory | Dominio de producción |
|---|---|---|
| `rutiva` | `frontend/` | https://rutiva-ten.vercel.app |
| `rutiva-backend` | `backend/` | https://rutiva-backend.vercel.app |

HTTPS automático de Vercel. Ambos se despliegan con cada push a `main`.

## Variables de entorno (Settings → Environment Variables)

### `rutiva` (frontend Next.js)
- `API_INTERNAL_URL` = `https://rutiva-backend.vercel.app/api` — SSR obligatoria (fail-fast).
- `BACKEND_INTERNAL_URL` = `https://rutiva-backend.vercel.app` — reescritura del proxy `/api` (sin `/api` final).
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Auth cliente (publishable, nunca la secret).

### `rutiva-backend` (Express en Fluid)
- `DATABASE_URL` — pooler de Supabase puerto 6543 (transaction mode; no usar 5432).
- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.
- `CORS_ORIGIN` = `https://rutiva-ten.vercel.app` — obligatoria en producción (fail-fast).

`NODE_ENV=production` lo fija Vercel automáticamente.

## Flujo de deploy

1. Push a `main` → Vercel construye ambos proyectos.
2. Gates previos al push: `cd backend && npm test` (22 tests), `npx tsc --noEmit`,
   `cd frontend && npm run lint && npx tsc --noEmit && npx next build`.
3. Verificación post-deploy: `/api/health` del backend, home y `/explorar` del
   frontend, login y favoritos con una cuenta real.
