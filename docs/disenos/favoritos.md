# Favoritos — diseño Stitch

- **Sección:** Favoritos
- **Página:** `frontend/app/favoritos/page.tsx`
- **Datos mock:** `frontend/lib/rutivaData.ts` (`FAVORITES`)
- **Navegación:** Sidebar, menú móvil y barra inferior: “Favoritos” → `/favoritos`
- **Stitch:** Mis favoritos — Rutiva
- **Screen ID:** `9956917f2b1b488ca1e147ad2a861817`
- **Dimensiones:** 2560 × 4022
- **Diseño:** Rutiva Editorial (`assets/64ff6db6c95044dbbc6dc308e053830c`)
- **Registro JSON:** `stitch/favoritos.json`

## Qué incluye

Lista privada de destinos, rutas, negocios y álbumes guardados, con filtros por tipo, búsqueda, orden, acciones de quitar/compartir y estado vacío.

- Tres estadísticas de la lista.
- Pestañas Todos, Destinos, Rutas, Negocios y Álbumes.
- Ocho tarjetas de favorito con imagen, tipo, ubicación, meta y acciones.
- Panel de recomendación y recordatorio de privacidad.
- Estado vacío simulado con acción para explorar destinos.

## Implementación

La página nueva se construye con los componentes y clases del proyecto (`PageHeader`, `SectionHeader`, `Button`, `Badge`, `Rating`, `StatCard`, `Icon`) y usa los datos mock de `lib/rutivaData.ts`. La navegación se actualiza en `AppSidebar`, `MobileMenu` y `MobileTabBar`; el menú de usuario del topbar también incluye el acceso.

## Prompt usado

<details>
<summary>Ver prompt completo</summary>

Diseña una pantalla de alta fidelidad para Rutiva, una web de turismo y exploración en Piura, Perú. Pantalla: "Mis favoritos". Tono cálido, editorial, aventurero, confiable y cercano.

Estructura y Shell:
- Usa el mismo shell visual de Rutiva: Sidebar oscuro verde profundo (#031D1A / #062726) a la izquierda (240 px) con marca Rutiva (Piura, Perú) y navegación: Inicio, Explorar, Mapa, Rutas, Exploradores, Mi Álbum, Stickers, Comunidad, Empresas y Perfil.
- Topbar de 56 px con ubicación "Piura", notificaciones y avatar de perfil.
- Contenido sobre fondo crema #FBF9F2, ancho máximo 1200 px, márgenes de 24 px.
- Tarjetas de 24 px de radio, bordes de 1 px #C1C8C7 y sombras suaves. Iconos SVG lineales con trazo 1.75. Tipografía Playfair Display 700 para títulos y Poppins para interfaz.

Contenido principal:
1. Header:
   - Eyebrow: "Guardados"
   - Título: "Mis favoritos" en Playfair Display 700
   - Descripción: "Destinos, rutas, negocios y álbumes que elegiste para tu próxima aventura."
   - Acciones: botón secundario "Compartir lista" y botón primario "Explorar más" (amber-vivid #F28C18).

2. Fila de tres estadísticas:
   - "8 guardados" (con icono de corazón y nota corta)
   - "4 categorías" (con icono de etiquetas y nota corta)
   - "3 vías para organizar" (con icono de carpetas/rutas y nota corta)

3. Barra de filtros:
   - Pestañas: Todos (activo), Destinos, Rutas, Negocios, Álbumes
   - Buscador: "Busca en tus favoritos"
   - Selector de orden: Recientes, Nombre, Valoración
   - Botón de filtros visible en móvil.

4. Rejilla principal de tarjetas de favorito (8 elementos mock coherentes con Piura, Perú):
   - "Catarata Escondida de Morropón" (Destino)
   - "Aventura Cultural en Catacaos" (Ruta)
   - "Tarapacá Centro" (Negocio)
   - "Costa y ciudad" (Álbum)
   - "Playas de Verloren" (Destino)
   - "Turismo Chacal" (Negocio)
   - "Sierra de Morropón" (Álbum)
   - "Cerámica y Café en Catacaos" (Ruta)
   Cada tarjeta incluye: imagen o portada de Piura, icono de tipo, nombre, ubicación o detalle, meta referencial (rating, duración o precio aproximado), etiqueta de estado, y acciones: quitar (corazón marcado), compartir y abrir.

5. Panel de recursos / tarjeta destacada:
   - Título: "Tu lista tiene 8 guardados. Qué hacer ahora"
   - Acciones: "Añadir una ruta" y "Explorar destinos"
   - Recordatorio de privacidad: "Tus favoritos son privados por defecto."

6. Estado vacío simulado (en un bloque o estado alternable):
   - Icono de corazón, texto "Tus favoritos aparecerán aquí" y botón "Explorar destinos".

7. Responsive móvil (390 px):
   - Sidebar y panel de recursos colapsan, filtros con scroll horizontal, rejilla de una columna, bottom tab bar de cinco pestañas (Inicio, Explorar, Mapa, Rutas, Perfil). Áreas táctiles de 44 px y estados hover, foco, seleccionado y quitar.

Nota: Todos los datos son de ejemplo referenciales para planificación en Piura, Perú.

</details>

## Nota de export

El diseño está generado en el proyecto Stitch `17988550829546362783`. La API devuelve la especificación y el tema del diseño; en este entorno no expone el PNG/HTML para descarga. El registro JSON guardado incluye el prompt, el tema y las referencias del diseño para que se pueda reconstruir o exportar desde Stitch.
