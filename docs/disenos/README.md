# Diseños Rutiva — Stitch

Carpeta de diseños para las nuevas secciones de Rutiva. Los diseños se generaron con **Stitch** en el proyecto `17988550829546362783` (Rutiva Piura Travel App UI) usando el sistema **Rutiva Editorial** (`assets/64ff6db6c95044dbbc6dc308e053830c`).

## Diseños

| Sección | Página | Stitch | Screen ID | Dimensiones | Registro |
| --- | --- | --- | --- | --- | --- |
| Rutas / Itinerarios | `/rutas` | Rutas sugeridas - Rutiva | `ecf11d6c326c48adaa4e5ea525bebf86` | 2560 × 3040 | `rutas.md` / `stitch/rutas.json` |
| Favoritos | `/favoritos` | Mis favoritos — Rutiva | `9956917f2b1b488ca1e147ad2a861817` | 2560 × 4022 | `favoritos.md` / `stitch/favoritos.json` |
| Cómo moverte | `/como-moverte` | Cómo moverte — Rutiva | `1c9a7538c94c4742b0825646fb522cfd` | 2560 × 6364 | `como-moverte.md` / `stitch/como-moverte.json` |
| Para negocios | `/para-negocios` | Para negocios — Rutiva | `e0cf2b1f6a1a452b8671b0cd98f87f63` | 2560 × 5940 | `para-negocios.md` / `stitch/para-negocios.json` |
| Ayuda / FAQ / Contacto | `/ayuda` | Ayuda y contacto — Rutiva | `9c86a88883fd4b9990cbb1fc12144eed` | 2560 × 4840 | `ayuda.md` / `stitch/ayuda.json` |
| Auth / Onboarding | `/auth` y `/onboarding` | Auth y onboarding — Rutiva | `57bd5a50b9144c98bdc2b2d2e8951084` | 2560 × 2236 | `auth-onboarding.md` / `stitch/auth-onboarding.json` |

## Archivos

- `DESIGN.md` — breve del sistema visual (colores, tipografía, layout, componentes y reglas).
- `stitch/rutiva-editorial-design-system.md` — directrices visuales completas del sistema **Rutiva Editorial**.
- `stitch/*.json` — registros crudos de cada generación: prompt, pantalla, tema y referencias del diseño.
- `*.md` — ficha por sección con el prompt usado y la correspondencia con la implementación.

## Nota sobre export

La API de Stitch devuelve los diseños como especificación/tema; en este entorno no expone el PNG o el HTML para descarga. Los diseños viven en el proyecto Stitch y sus registros JSON están aquí para preservar el prompt y los tokens. Para una exportación visual, abre el proyecto en Stitch con la cuenta del propietario y usa Export en cada pantalla.

## Implementación

Cada diseño fue convertido en una página en `frontend/app/`, con datos mock en `frontend/lib/rutivaData.ts` y navegación en `AppSidebar`, `MobileMenu`, `MobileTabBar` y el menú de usuario del topbar. Los precios, horarios y estados son ejemplo; no deben interpretarse como información oficial.