# Rutiva Frontend

Interfaz web de Rutiva, la plataforma de descubrimiento y planificación de viajes en Piura, Perú.

## Stack

- Next.js 16 con App Router.
- React 19 y TypeScript.
- Tailwind CSS 4.
- Íconos SVG inline.

## Requisitos

- Node.js 20 o superior.
- npm 10 o superior.

## Arranque

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Scripts

```bash
npm run dev         # servidor de desarrollo
npm run build       # build de producción
npm start           # sirve el build de producción
npm run typecheck   # TypeScript
npm run lint        # ESLint
```

## Estructura

```text
app/              # Rutas y layout
components/       # UI reutilizable y módulos
lib/              # Datos mock y utilidades
public/           # Imágenes y assets estáticos
types/            # Tipos de dominio
hooks/            # Hooks
services/         # Servicios de datos
```

## Datos

El frontend usa datos mock en `lib/rutivaData.ts` para funcionar sin base de datos. La siguiente fase es sustituir estas fuentes por llamadas al backend Express.

## Variables de entorno

El frontend actual no requiere variables de entorno. Para conectar el backend, conviene definir `NEXT_PUBLIC_API_URL` y usarla en un cliente API.