# Arquitectura de Rutiva

Rutiva es una plataforma de descubrimiento, exploración y planificación de viajes en Piura, Perú. Su propósito es ayudar a las personas a encontrar destinos, comparar experiencias, organizar rutas y compartir descubrimientos con otras personas.

## Vista general

```text
┌─────────────────────────────┐         HTTP/JSON        ┌─────────────────────────────┐
│           Frontend          │ ───────────────────────► │            Backend           │
│  Next.js 16 · React 19      │   /api/destinations      │  Express 4 · TypeScript      │
│  TypeScript · Tailwind CSS  │   /api/businesses        │  REST · CORS                │
│  App Router                 │   /api/content/*         │                             │
└─────────────────────────────┘                         └──────────────┬──────────────┘
                                                                        │
                                                          ┌─────────────▼──────────────┐
                                                          │        Base de datos       │
                                                          │  PostgreSQL / Supabase     │
                                                          │  (fase siguiente)          │
                                                          └────────────────────────────┘
```

**Estado actual:** el frontend funciona con datos locales en memoria. El backend es un esqueleto API que sirve los mismos datos mock. La conexión definitiva frontend ↔ backend y la base de datos reales son la siguiente fase.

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
│   └── tsconfig.json
├── docs/                     # Presentación y arquitectura técnica en PDF
├── frontend/                 # Aplicación Next.js
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── public/
│   ├── types/
│   ├── package.json
│   └── tsconfig.json
├── .github/workflows/ci.yml  # CI: typecheck, lint y build
├── ARCHITECTURE.md
├── DOCUMENTACION_TECNICA.md
├── README.md
└── vercel.json
```

## Frontend

- **Framework:** Next.js 16 con App Router.
- **UI:** React 19, TypeScript y Tailwind CSS 4.
- **Estilo:** paleta bosque, naranja, dorado, cielo, morado y crema; Playfair Display y Poppins.
- **Rutas:** inicio, explorar, mapa, planificador, exploradores, comunidad, álbum, estampitas, empresas, perfil, destinos y fichas de detalle.
- **Componentes:** UI reutilizable, tarjetas de destino, negocios y publicaciones, mapa SVG, planificador y álbum.
- **Datos:** `frontend/lib/rutivaData.ts` contiene los datos mock tipados. El frontend no depende todavía del backend.

El frontend se ejecuta en `http://localhost:3000` con `npm run dev`.

## Backend

- **Framework:** Express 4.
- **Lenguaje:** TypeScript.
- **Estilo:** rutas por recurso y respuestas JSON.
- **Endpoints actuales:** salud, destinos, detalle de destino, negocios, publicaciones, álbumes y estampitas.
- **Datos:** `backend/src/data/rutivaData.ts` es una copia de trabajo de los datos mock del frontend.

El backend se ejecuta en `http://localhost:4000` con `npm run dev`.

## Flujo de datos

1. El usuario interactúa con el frontend.
2. En la fase actual, el frontend lee los datos mock locales.
3. Cuando se conecte el backend, las pantallas consumirán `GET /api/...` y, para acciones de escritura, `POST`/`PATCH` con autenticación.
4. El backend conservará las reglas de negocio y, en la siguiente fase, leerá y escribirá en PostgreSQL/Supabase.

## Despliegue

- **Frontend:** Vercel (o cualquier host compatible con Next.js). El proyecto debe apuntar a `frontend/` como raíz del frontend.
- **Backend:** un servicio Node.js (Render, Railway, Fly.io, un VPS, etc.) con las variables `PORT` y `CORS_ORIGIN`.
- **Base de datos:** Supabase o PostgreSQL gestionado. Las credenciales van en variables de entorno, nunca en el repositorio.

## Decisiones de diseño

- **Monorepo:** separa frontend y backend para que cada uno tenga su propio `package.json`, su propio despliegue y su ciclo de cambios.
- **API REST:** simple, predecible y fácil de exponer a un frontend web o móvil.
- **Datos mock:** permiten desarrollar y demostrar la interfaz sin depender de una base de datos ni de credenciales externas.
- **Separación de responsabilidades:** el frontend muestra; el backend valida y orquesta; la base de datos persiste.

## Privacidad y seguridad

- La ubicación del usuario es opcional y requiere permiso.
- Rutiva debe distinguir datos verificados, aportados por usuarios y estimados.
- Para sitios privados, frágiles o sensibles, se prefieren referencias generales en lugar de coordenadas exactas.
- Las credenciales y claves de API no se guardan en el repositorio.

## Roadmap

1. Conectar el frontend con el backend y mantener los datos mock como fallback.
2. Migrar los datos mock a PostgreSQL/Supabase.
3. Añadir autenticación, perfiles y permisos.
4. Implementar rutas de escritura, fotos, comentarios y moderación.
5. Integrar mapas, pagos o reservas cuando el producto lo requiera.
6. Probar funcionalidad, seguridad y uso móvil.