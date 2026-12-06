# Rutas — diseño Stitch

- **Sección:** Rutas / Itinerarios
- **Página:** `frontend/app/rutas/page.tsx`
- **Datos mock:** `frontend/lib/rutivaData.ts` (`ROUTES`, `ROUTE_DETAIL`)
- **Navegación:** Sidebar, menú móvil y barra inferior: “Rutas” → `/rutas`
- **Stitch:** Rutas sugeridas - Rutiva
- **Screen ID:** `ecf11d6c326c48adaa4e5ea525bebf86`
- **Dimensiones:** 2560 × 3040
- **Diseño:** Rutiva Editorial (`assets/64ff6db6c95044dbbc6dc308e053830c`)
- **Registro JSON:** `stitch/rutas.json`

## Qué incluye

Descubrimiento de rutas con filtros por transporte, duración, presupuesto e intereses; rejilla de rutas y panel destacado con paradas, costos estimados y acción para guardar en el planificador.

- Hero con acciones “Guardar en planificador” y “Crear ruta”.
- Filtros por transporte, duración, presupuesto e intereses.
- Seis rutas de ejemplo de Piura con imagen, categoría, meta y rating.
- Panel destacado de la ruta cultural de Catacaos con línea de tiempo y resumen de costo.
- Notas de que los precios y tiempos son estimaciones.

## Implementación

La página nueva se construye con los componentes y clases del proyecto (`PageHeader`, `SectionHeader`, `Button`, `Badge`, `Rating`, `StatCard`, `Icon`) y usa los datos mock de `lib/rutivaData.ts`. La navegación se actualiza en `AppSidebar`, `MobileMenu` y `MobileTabBar`; el menú de usuario del topbar también incluye el acceso.

## Prompt usado

<details>
<summary>Ver prompt completo</summary>

Pantalla de alta fidelidad «Rutas sugeridas» para Rutiva, web de turismo y exploración en Piura, Perú. Tono cálido, editorial, aventurero, confiable y cercano.

SHELL VISUAL Y LAYOUT:
- Sidebar oscuro verde profundo (#031D1A) fijo a la izquierda de 240 px con marca «Rutiva» y navegación: Inicio, Explorar, Mapa, Rutas (estado activo), Exploradores, Mi Álbum, Stickers, Comunidad, Empresas y Perfil.
- Topbar de 56 px con selector de ubicación «Piura», icono de notificaciones y avatar de perfil.
- Contenido principal sobre fondo crema (#FBF9F2), ancho máximo 1200 px, márgenes de 24 px.
- Tipografía: Playfair Display 700 para títulos; Poppins 400/500/600/700 para interfaz.
- Tarjetas blancas (#FFFFFF) con radio de 24 px, borde de 1 px (#C1C8C7) y sombras suaves. Iconos SVG lineales con trazo 1.75.
- Paleta: forest-deep #031D1A, forest-base #062726, primary-container #173534, amber-vivid #F28C18, amber-gold #F5A623, sky #2B9EE0, purple #7C3AED, emerald #1B7A5E, cream #FBF9F2, white #FFFFFF, ink #1B1C18, muted #414847, border #C1C8C7.

HEADER DE PANTALLA:
- Eyebrow: «Planifica»
- Título grande en Playfair Display 700: «Rutas sugeridas»
- Descripción: «Recorre rutas curadas por tiempo, transporte y presupuesto.»
- Acciones a la derecha: botón primario «Guardar en planificador» y botón secundario «Crear ruta».

BARRA DE FILTROS:
- Buscador con placeholder «Busca una ruta o un lugar» y botón de filtros para móvil.
- Chips/selectores organizados por:
  - Transporte: Todos (seleccionado), Motero, Auto, Caminante, Turismo, Público
  - Duración: 1–2 h, Medio día, Día completo
  - Presupuesto: Gratis, S/ 1–50, S/ 51–150, S/ 150+
  - Intereses: Naturaleza, Cultura, Gastronomía, Playas, Fotografía

CONTENIDO PRINCIPAL EN DOS COLUMNAS (~70/30):
1. Columna izquierda (~70%): rejilla de 3 columnas con 6 tarjetas de ruta de ejemplo (datos mock de Piura, Perú):
   - Tarjeta 1: «Aventura Cultural en Catacaos» | Chip: Cultura | Meta: 4 paradas, 6 h, S/ 67 aprox., ★ 4.8 | Transporte: Motero
   - Tarjeta 2: «Catarata Escondida de Morropón» | Chip: Naturaleza | Meta: 3 paradas, 5 h, S/ 95 aprox., ★ 4.9 | Transporte: Auto
   - Tarjeta 3: «Ruta del Chabé» | Chip: Naturaleza | Meta: 3 paradas, 3 h, Gratis, ★ 4.7 | Transporte: Caminante
   - Tarjeta 4: «Playas de Verloren al atardecer» | Chip: Playas | Meta: 3 paradas, 4 h, S/ 45 aprox., ★ 4.8 | Transporte: Turismo
   - Tarjeta 5: «Cerámica y Café en Catacaos» | Chip: Gastronomía | Meta: 4 paradas, 4 h, S/ 55 aprox., ★ 4.8 | Transporte: Auto
   - Tarjeta 6: «Ruta del Motor por la costa» | Chip: Motero | Meta: 5 paradas, Día completo, S/ 180 aprox., ★ 4.9 | Transporte: Motero
   Cada tarjeta incluye: imagen superior auténtica de paisajes/cultura de Piura, chip de categoría, botón corazón para guardar, título, descripción de dos líneas, fila meta con iconos (paradas, duración, precio aproximado, rating) y botón/enlace «Ver ruta».

2. Columna derecha (panel destacado de 320 px):
   - Foto superior de Catacaos, Piura.
   - Etiqueta «Ruta destacada».
   - Título: «Aventura Cultural en Catacaos» y descripción breve.
   - Línea de tiempo estilizada con 4 paradas y horarios (ej. 09:00 Plaza de Armas de Catacaos, 10:30 Taller de Filigrana, 12:30 Almuerzo típico en picantería, 14:30 Complejo Arqueológico Narihualá).
   - Resumen de costo: Transporte S/ 25, Guía S/ 30, Almuerzo S/ 12 — Total S/ 67 aprox.
   - Badges: «Estimado» y «Verificado».
   - Botón primario «Guardar en planificador» y enlace «Ver itinerario completo».

RESPONSIVIDAD Y ACCESIBILIDAD:
- En móvil (390 px), sidebar y panel derecho se colapsan; filtros con scroll horizontal; tarjetas a una columna; bottom tab bar de 5 pestañas.
- Estados interactivos claros (hover, foco visible, seleccionado, deshabilitado) y áreas táctiles mínimas de 44 px.

</details>

## Nota de export

El diseño está generado en el proyecto Stitch `17988550829546362783`. La API devuelve la especificación y el tema del diseño; en este entorno no expone el PNG/HTML para descarga. El registro JSON guardado incluye el prompt, el tema y las referencias del diseño para que se pueda reconstruir o exportar desde Stitch.
